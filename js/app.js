/* =============================================================
   app.js — Lógica de la guía
   -------------------------------------------------------------
   Idioma, navegación, render del contenido, buscador, bloque con
   PIN (descifrado AES-GCM), copiar la contraseña del wifi y QR.
   Todo el texto vive en js/content.js; aquí no hay contenido.
   ============================================================= */

(function () {
  'use strict';

  /* ---------------- Estado ---------------- */

  const LANG_KEY = 'camison.lang';
  const PRIV_KEY = 'camison.priv';

  let lang = 'es';
  let t = null;        // atajo a CONTENT[lang]
  let privateData = null;
  let privateKey = null;      // clave AES derivada del PIN, solo en memoria
  let activeSection = 'inicio';
  const mediaCache = new Map(); // nombre de archivo -> blob URL ya descifrado

  /* ---------------- Utilidades ---------------- */

  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  function el (tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else if (k === 'html') node.innerHTML = v;
        else node.setAttribute(k, v);
      }
    }
    (children || []).forEach(c => { if (c) node.appendChild(c); });
    return node;
  }

  // Convierte saltos de línea en párrafos
  function paragraphs (text, className) {
    return String(text).split('\n').filter(s => s.trim()).map(
      line => el('p', { class: className || null, text: line })
    );
  }

  function mapsUrl (query) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  }

  function normalize (s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  /* ---------------- Iconos (SVG en línea) ---------------- */

  const ICONS = {
    wifi: 'M1.3 8.3a15 15 0 0 1 21.4 0M5 11.9a10 10 0 0 1 14 0M8.6 15.5a5 5 0 0 1 6.8 0M12 19.5h.01',
    phone: 'M6.6 2.5 9 2.9l1.2 3.4-1.9 1.2a12 12 0 0 0 5.2 5.2l1.2-1.9 3.4 1.2.4 2.4a2 2 0 0 1-2 2.3A16 16 0 0 1 4.3 4.5a2 2 0 0 1 2.3-2Z',
    pin: 'M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z M12 10.5h.01',
    rules: 'M6 3h9l4 4v14H6Z M14 3v5h5 M9 13h7 M9 17h7'
  };

  function icon (name) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', ICONS[name] || ICONS.pin);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.8');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    return svg;
  }

  /* ---------------- Render de tarjetas ---------------- */

  function placeCard (place, number) {
    const searchText = normalize([place.n, place.loc, place.d].filter(Boolean).join(' '));

    const head = [];
    if (number != null) head.push(el('span', { class: 'card-num', text: String(number), 'aria-hidden': 'true' }));
    head.push(el('h4', { class: 'card-title', text: place.n }));

    const body = [el('div', { class: 'card-head' }, head)];
    if (place.loc) {
      body.push(el('p', { class: 'card-loc' }, [
        el('span', { class: 'card-loc-mark', text: '📍', 'aria-hidden': 'true' }),
        el('span', { text: place.loc })
      ]));
    }
    if (place.d) paragraphs(place.d, 'card-desc').forEach(p => body.push(p));

    const actions = [];
    if (place.q) {
      actions.push(el('a', {
        class: 'btn btn-map',
        href: mapsUrl(place.q),
        target: '_blank',
        rel: 'noopener noreferrer',
        'aria-label': t.ui.directionsAria(place.n),
        text: t.ui.directions
      }));
    }
    (place.links || []).forEach(l => {
      actions.push(el('a', {
        class: 'btn btn-link',
        href: l.u,
        target: '_blank',
        rel: 'noopener noreferrer',
        text: l.t
      }));
    });
    if (actions.length) body.push(el('div', { class: 'card-actions' }, actions));

    return el('article', { class: 'card', 'data-search': searchText }, body);
  }

  /* ---------------- Bloque privado (PIN) ---------------- */

  function privateBlock () {
    const wrap = el('section', { class: 'private', id: 'casa-privado' }, [
      el('h3', { class: 'group-title', text: t.ui.privateTitle })
    ]);
    const inner = el('div', { class: 'private-body', id: 'private-body' });
    wrap.appendChild(inner);
    renderPrivateBody(inner);
    return wrap;
  }

  function renderPrivateBody (container) {
    container.textContent = '';

    if (!privateData) {
      container.appendChild(el('p', { class: 'private-area' }, [
        el('span', { class: 'card-loc-mark', text: '📍', 'aria-hidden': 'true' }),
        el('span', { text: t.ui.privatePublicArea })
      ]));
      container.appendChild(el('p', { class: 'private-notice', text: t.ui.privateNotice }));

      const input = el('input', {
        class: 'pin-input',
        type: 'text',
        inputmode: 'numeric',
        autocomplete: 'off',
        id: 'pin-input',
        placeholder: t.ui.pinPlaceholder,
        'aria-label': t.ui.pinPrompt
      });
      const button = el('button', { class: 'btn btn-primary', type: 'submit', text: t.ui.pinSubmit });
      const msg = el('p', { class: 'pin-msg', role: 'status', 'aria-live': 'polite' });

      const form = el('form', { class: 'pin-form', novalidate: 'novalidate' }, [
        el('label', { class: 'pin-label', for: 'pin-input', text: t.ui.pinPrompt }),
        el('div', { class: 'pin-row' }, [input, button]),
        msg
      ]);

      form.addEventListener('submit', async ev => {
        ev.preventDefault();
        const pin = input.value.trim();
        if (!pin) return;
        button.disabled = true;
        msg.className = 'pin-msg';
        msg.textContent = t.ui.pinWorking;
        try {
          privateData = await decryptPrivate(pin);
          // Se guarda el PIN, no los datos: al recargar se vuelve a derivar
          // la clave, que hace falta también para las fotos cifradas.
          try { sessionStorage.setItem(PRIV_KEY, pin); } catch (e) { /* modo privado */ }
          renderPrivateBody(container);
          container.querySelector('.private-data').focus({ preventScroll: true });
        } catch (err) {
          msg.className = 'pin-msg is-error';
          msg.textContent = t.ui.pinWrong;
          button.disabled = false;
          input.select();
        }
      });

      container.appendChild(form);
      return;
    }

    /* --- Datos desbloqueados --- */
    const d = privateData;
    const box = el('div', { class: 'private-data', tabindex: '-1' });

    box.appendChild(el('p', { class: 'private-ok' }, [
      el('span', { text: '🔓 ', 'aria-hidden': 'true' }),
      el('span', { text: t.ui.pinUnlocked })
    ]));

    // Acciones rápidas
    const quick = el('div', { class: 'quick-actions' });
    (d.contacts || []).forEach(c => {
      quick.appendChild(el('a', {
        class: 'btn btn-action',
        href: 'tel:' + c.tel,
        'aria-label': t.ui.actionCall + ' ' + c.name,
        text: t.ui.actionCall + ' ' + c.name
      }));
    });
    (d.contacts || []).forEach(c => {
      if (!c.whatsapp) return;
      quick.appendChild(el('a', {
        class: 'btn btn-action',
        href: 'https://wa.me/' + c.whatsapp,
        target: '_blank',
        rel: 'noopener noreferrer',
        'aria-label': 'WhatsApp ' + c.name,
        text: 'WhatsApp ' + c.name
      }));
    });
    if (d.wifi) {
      const copyBtn = el('button', { class: 'btn btn-action', type: 'button', text: t.ui.actionCopyWifi });
      copyBtn.addEventListener('click', () => copyWifi(copyBtn));
      quick.appendChild(copyBtn);

      const qrBtn = el('button', { class: 'btn btn-action', type: 'button', text: t.ui.actionQr });
      qrBtn.addEventListener('click', openQr);
      quick.appendChild(qrBtn);
    }
    box.appendChild(quick);

    // Datos en texto
    const dl = el('dl', { class: 'data-list' });
    if (d.address) {
      dl.appendChild(el('dt', { text: t.ui.labelAddress }));
      dl.appendChild(el('dd', {}, [
        el('span', { text: d.address }),
        el('a', {
          class: 'btn btn-map btn-inline',
          href: mapsUrl(d.address),
          target: '_blank',
          rel: 'noopener noreferrer',
          text: t.ui.directions
        })
      ]));
    }
    if (d.wifi) {
      dl.appendChild(el('dt', { text: t.ui.labelWifi }));
      dl.appendChild(el('dd', {}, [
        el('div', { text: t.ui.labelNetwork + ': ' }, [el('code', { text: d.wifi.ssid })]),
        el('div', { text: t.ui.labelPassword + ': ' }, [el('code', { id: 'wifi-pass', text: d.wifi.password })])
      ]));
    }
    (d.contacts || []).forEach(c => {
      dl.appendChild(el('dt', { text: t.ui.labelContact + ' · ' + c.name }));
      dl.appendChild(el('dd', {}, [el('a', { href: 'tel:' + c.tel, text: c.display })]));
    });
    box.appendChild(dl);

    const access = accessBlock(d);
    if (access) box.appendChild(access);
    const photos = privatePhotos(d);
    if (photos) box.appendChild(photos);

    const lock = el('button', { class: 'btn btn-quiet', type: 'button', text: t.ui.pinLock });
    lock.addEventListener('click', () => {
      privateData = null;
      privateKey = null;
      mediaCache.forEach(url => URL.revokeObjectURL(url));
      mediaCache.clear();
      try { sessionStorage.removeItem(PRIV_KEY); } catch (e) { /* ignorado */ }
      renderPrivateBody(container);
    });
    box.appendChild(lock);

    container.appendChild(box);
  }

  /* ---------- Instrucciones y fotos de acceso (tras el PIN) ---------- */

  function accessBlock (d) {
    if (!d.access || !d.access.length) return null;
    const box = el('div', { class: 'access-block' }, [
      el('h4', { class: 'access-title', text: t.ui.accessTitle })
    ]);
    const ul = el('ul', { class: 'access-list' });
    d.access.forEach(item => {
      const text = item[lang] || item.es || item.en || '';
      if (text) ul.appendChild(el('li', { text }));
    });
    box.appendChild(ul);
    return box;
  }

  function privatePhotos (d) {
    if (!d.media || !d.media.length) return null;
    const box = el('div', { class: 'access-block' }, [
      el('h4', { class: 'access-title', text: t.ui.privatePhotosTitle }),
      el('p', { class: 'photos-status', role: 'status', 'aria-live': 'polite', text: t.ui.privatePhotosLoading })
    ]);
    const grid = el('div', { class: 'gallery' });
    box.appendChild(grid);

    Promise.all(d.media.map(async entry => {
      const url = await loadPrivatePhoto(entry);
      const caption = entry[lang] || entry.es || entry.en || '';
      return el('figure', { class: 'shot' }, [
        el('img', { src: url, alt: caption || t.ui.privatePhotosTitle, loading: 'lazy', decoding: 'async' }),
        caption ? el('figcaption', { text: caption }) : null
      ]);
    })).then(figs => {
      figs.forEach(f => grid.appendChild(f));
      const status = box.querySelector('.photos-status');
      if (status) status.remove();
    }).catch(() => {
      const status = box.querySelector('.photos-status');
      if (status) {
        status.textContent = t.ui.privatePhotosError;
        status.classList.add('is-error');
      }
    });

    return box;
  }

  const b64ToBytes = s => Uint8Array.from(atob(s), ch => ch.charCodeAt(0));

  // Los archivos cifrados llevan el IV (12 bytes) delante del texto cifrado
  async function openSealed (key, bytes) {
    const iv = bytes.slice(0, 12);
    const body = bytes.slice(12);
    return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, body));
  }

  async function decryptPrivate (pin) {
    if (!window.crypto || !crypto.subtle) {
      throw new Error('WebCrypto no disponible (hace falta https)');
    }
    const b = PRIVATE_BLOB;
    const baseKey = await crypto.subtle.importKey(
      'raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']
    );
    const key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: b64ToBytes(b.salt), iterations: b.iter, hash: 'SHA-256' },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['decrypt']
    );
    const plain = await openSealed(key, b64ToBytes(b.blob));
    const data = JSON.parse(new TextDecoder().decode(plain));
    privateKey = key;              // se guarda para descifrar también las fotos
    return data;
  }

  // Descarga una foto cifrada y devuelve una URL de blob utilizable en <img>
  async function loadPrivatePhoto (entry) {
    if (mediaCache.has(entry.f)) return mediaCache.get(entry.f);
    if (!privateKey) throw new Error('sin clave');
    const res = await fetch('media/privado/' + entry.f, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const bytes = new Uint8Array(await res.arrayBuffer());
    const plain = await openSealed(privateKey, bytes);
    const url = URL.createObjectURL(new Blob([plain], { type: entry.type || 'image/jpeg' }));
    mediaCache.set(entry.f, url);
    return url;
  }

  async function copyWifi (button) {
    const pass = privateData && privateData.wifi && privateData.wifi.password;
    if (!pass) return;
    const original = t.ui.actionCopyWifi;
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(pass);
        ok = true;
      } else {
        // Alternativa para navegadores sin API de portapapeles
        const ta = el('textarea', { class: 'visually-hidden' });
        ta.value = pass;
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch (err) { ok = false; }
    button.textContent = ok ? t.ui.actionCopied : t.ui.actionCopyFail;
    button.classList.toggle('is-ok', ok);
    setTimeout(() => { button.textContent = original; button.classList.remove('is-ok'); }, 2200);
  }

  /* ---------------- Modal del QR ---------------- */

  let lastFocused = null;

  function openQr () {
    const w = privateData && privateData.wifi;
    if (!w) return;
    lastFocused = document.activeElement;
    const modal = $('#qr-modal');
    $('#qr-title').textContent = t.ui.qrTitle;
    $('#qr-help').textContent = t.ui.qrHelp;
    $('#qr-close').textContent = t.ui.close;
    $('#qr-close').setAttribute('aria-label', t.ui.close);

    const canvas = $('#qr-canvas');
    try {
      const payload = QR.wifiPayload(w.ssid, w.password, w.security || 'WPA');
      // Nivel Q: tolera suciedad en la pantalla y sigue siendo pequeño
      const matrix = QR.encode(payload, 'Q');
      const scale = Math.max(4, Math.min(8, Math.floor(260 / (matrix.length + 8))));
      QR.draw(canvas, matrix, { scale, quiet: 4, dark: '#0B3C49', light: '#FFFFFF' });
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', t.ui.qrTitle);
    } catch (err) {
      $('#qr-help').textContent = String(err && err.message ? err.message : err);
    }

    modal.hidden = false;
    document.body.classList.add('no-scroll');
    $('#qr-close').focus();
  }

  function closeQr () {
    const modal = $('#qr-modal');
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  /* ---------------- Galerías ---------------- */

  function galleryNode (photos) {
    const grid = el('div', { class: 'gallery' });
    (photos || []).forEach(p => {
      grid.appendChild(el('figure', { class: 'shot' }, [
        // width/height reservan el hueco antes de que cargue la foto:
        // sin eso, las imágenes en diferido empujan el contenido y
        // los enlaces a un apartado concreto se quedan cortos
        el('img', {
          src: p.f,
          alt: p.c || '',
          width: p.w || null,
          height: p.h || null,
          loading: 'lazy',
          decoding: 'async'
        }),
        p.c ? el('figcaption', { text: p.c }) : null
      ]));
    });
    return grid;
  }

  /* ---------------- Render general ---------------- */

  function renderGroup (group) {
    switch (group.kind) {
      case 'quick': {
        const grid = el('div', { class: 'quick-grid' });
        (group.items || []).forEach(item => {
          grid.appendChild(el('a', { class: 'quick-card', href: item.href }, [
            el('span', { class: 'quick-icon' }, [icon(item.icon)]),
            el('span', { class: 'quick-text' }, [
              el('strong', { text: item.t }),
              el('span', { text: item.d })
            ])
          ]));
        });
        return el('div', { class: 'group group-quick' }, [grid]);
      }

      case 'private':
        return privateBlock();

      case 'video': {
        const box = el('div', { class: 'group group-video' });
        if (group.t) box.appendChild(el('h3', { class: 'group-title', text: group.t }));
        if (group.d) box.appendChild(el('p', { class: 'group-intro', text: group.d }));
        const video = el('video', {
          class: 'video',
          controls: 'controls',
          preload: 'none',
          playsinline: 'playsinline',
          poster: group.poster || null
        }, [
          el('source', { src: group.src, type: 'video/mp4' })
        ]);
        video.appendChild(document.createTextNode(t.ui.videoFallback));
        box.appendChild(video);
        return box;
      }

      case 'gallery': {
        const box = el('div', { class: 'group group-gallery' });
        if (group.t) box.appendChild(el('h3', { class: 'group-title', text: group.t }));
        box.appendChild(galleryNode(group.photos));
        return box;
      }

      case 'info': {
        const box = el('div', { class: 'group group-info' }, [
          el('h3', { class: 'group-title', text: group.t })
        ]);
        (group.items || []).forEach((item, i) => {
          const details = el('details', { class: 'acc', id: item.id, open: i === 0 ? 'open' : null });
          details.appendChild(el('summary', { class: 'acc-summary' }, [
            el('span', { text: item.t })
          ]));
          const body = el('div', { class: 'acc-body' });
          paragraphs(item.d).forEach(p => body.appendChild(p));
          // Cada apartado puede llevar sus propias fotos
          if (item.photos && item.photos.length) body.appendChild(galleryNode(item.photos));
          details.appendChild(body);
          box.appendChild(details);
        });
        return box;
      }

      case 'places':
      case 'list': {
        const numbered = group.kind === 'list';
        const box = el('div', { class: 'group' + (numbered ? ' group-list' : '') });
        if (group.id) box.id = group.id;
        if (group.t) box.appendChild(el('h3', { class: 'group-title', text: group.t }));
        if (group.intro) box.appendChild(el('p', { class: 'group-intro', text: group.intro }));
        const grid = el('div', { class: 'cards' });
        (group.places || []).forEach((p, i) => grid.appendChild(placeCard(p, numbered ? i + 1 : null)));
        box.appendChild(grid);
        return box;
      }

      case 'alert':
      case 'note': {
        const box = el('div', { class: 'callout callout-' + group.kind });
        box.appendChild(el('h3', { class: 'callout-title' }, [
          el('span', { class: 'callout-mark', text: group.kind === 'alert' ? '⚠️' : '🌿', 'aria-hidden': 'true' }),
          el('span', { text: group.t })
        ]));
        paragraphs(group.d).forEach(p => box.appendChild(p));
        return box;
      }

      case 'text': {
        const box = el('div', { class: 'group group-text' });
        if (group.t) box.appendChild(el('h3', { class: 'group-title', text: group.t }));
        paragraphs(group.d).forEach(p => box.appendChild(p));
        return box;
      }

      default:
        return null;
    }
  }

  function renderContent () {
    const main = $('#content');
    main.textContent = '';
    t.sections.forEach(section => {
      const sec = el('section', { class: 'section', id: section.id, 'aria-labelledby': section.id + '-h' }, [
        el('h2', { class: 'section-title', id: section.id + '-h', text: section.title })
      ]);
      if (section.intro) paragraphs(section.intro, 'section-intro').forEach(p => sec.appendChild(p));
      (section.groups || []).forEach(g => {
        const node = renderGroup(g);
        if (node) sec.appendChild(node);
      });
      main.appendChild(sec);
    });
  }

  function navItems () {
    const items = t.sections.map(s => ({ id: s.id, nav: s.nav }));
    // Enlace extra a los atardeceres, que viven dentro de «Pueblos»
    (t.navExtra || []).forEach(extra => {
      const idx = items.findIndex(i => i.id === 'pueblos');
      items.splice(idx >= 0 ? idx + 1 : items.length, 0, extra);
    });
    return items;
  }

  function renderNav () {
    const items = navItems();

    ['#nav-desktop', '#nav-drawer-links'].forEach(sel => {
      const nav = $(sel);
      nav.textContent = '';
      items.forEach(item => {
        nav.appendChild(el('a', {
          class: 'nav-link',
          href: '#' + item.id,
          'data-target': item.id,
          text: item.nav
        }));
      });
    });

    renderTabbar();
  }

  /* ---------------- Pestañas ---------------- */

  // Las cuatro secciones que más se consultan ocupan la barra inferior;
  // el resto vive detrás del botón «Más», que abre el menú completo.
  const TAB_IDS = ['inicio', 'casa', 'comer', 'playas'];

  function renderTabbar () {
    const bar = $('#tabbar');
    bar.textContent = '';
    TAB_IDS.forEach(id => {
      const section = t.sections.find(s => s.id === id);
      if (!section) return;
      bar.appendChild(el('a', {
        class: 'tab',
        href: '#' + id,
        'data-target': id,
        text: section.nav
      }));
    });
    const more = el('button', {
      class: 'tab tab-more',
      type: 'button',
      'aria-controls': 'drawer',
      'aria-expanded': 'false',
      text: t.ui.tabMore
    });
    more.addEventListener('click', openDrawer);
    bar.appendChild(more);
  }

  // Muestra una sección y oculta las demás
  function showSection (id, scroll) {
    const sections = $$('.section');
    if (!sections.length) return;
    let target = sections.find(s => s.id === id) || sections[0];
    activeSection = target.id;

    sections.forEach(s => s.classList.toggle('is-active', s === target));
    $('#hero').classList.toggle('is-hidden', activeSection !== 'inicio');

    // Estado activo en las tres navegaciones
    $$('.nav-link').forEach(l => {
      const on = l.dataset.target === activeSection;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'page');
      else l.removeAttribute('aria-current');
    });
    const inBar = TAB_IDS.indexOf(activeSection) !== -1;
    $$('.tab').forEach(b => {
      const on = b.classList.contains('tab-more')
        ? !inBar
        : b.dataset.target === activeSection;
      b.classList.toggle('is-active', on);
      if (on && !b.classList.contains('tab-more')) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });

    if (scroll !== false) window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Lleva a un ancla cualquiera: abre la pestaña que la contiene y baja a ella
  function goTo (id, fromHash) {
    if (!id) { showSection(TAB_IDS[0]); return; }
    const node = document.getElementById(id);
    if (!node) { showSection(id); return; }
    const section = node.closest('.section');
    if (!section) { showSection(activeSection, false); return; }

    const isSectionItself = node === section;
    showSection(section.id, isSectionItself);
    if (!isSectionItself) {
      // el acordeón de destino se abre solo, para no dejar al huésped
      // mirando un título cerrado
      if (node.tagName === 'DETAILS') node.open = true;
      // 'instant': cambiar de pestaña y animar 9.000 px seria una espera
      // de varios segundos; el salto tiene que ser inmediato
      requestAnimationFrame(() => node.scrollIntoView({ block: 'start', behavior: 'instant' }));
    }
  }

  function handleHash () {
    const id = decodeURIComponent((location.hash || '').replace(/^#/, ''));
    goTo(id, true);
  }

  function renderChrome () {
    document.documentElement.lang = t.htmlLang;
    document.title = t.meta.title;
    $('#meta-description').setAttribute('content', t.meta.description);
    $('#brand').textContent = t.ui.brand;
    $('#hero-title').textContent = t.ui.heroTitle;
    $('#hero-subtitle').textContent = t.ui.heroSubtitle;
    $('#print-note').textContent = t.ui.printNote;

    const search = $('#search');
    search.placeholder = t.ui.searchPlaceholder;
    search.setAttribute('aria-label', t.ui.searchLabel);
    $('#search-label').textContent = t.ui.searchLabel;
    $('#search-clear').setAttribute('aria-label', t.ui.searchClear);

    $('#menu-toggle').setAttribute('aria-label', t.ui.menu);
    $('#drawer-close').setAttribute('aria-label', t.ui.closeMenu);
    $('#lang-group').setAttribute('aria-label', t.ui.langLabel);
    $('#print-btn').textContent = t.ui.print;
    $('#top-btn').setAttribute('aria-label', t.ui.backToTop);

    $$('.lang-btn').forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /* ---------------- Buscador ---------------- */

  function runSearch () {
    const raw = $('#search').value.trim();
    const query = normalize(raw);
    const status = $('#search-status');
    $('#search-clear').hidden = raw.length === 0;

    if (!query) {
      $$('.card').forEach(c => { c.hidden = false; });
      $$('.section, .group, .callout, .private').forEach(n => { n.hidden = false; });
      status.textContent = '';
      document.body.classList.remove('is-searching');
      return;
    }

    document.body.classList.add('is-searching');
    let hits = 0;
    $$('.card').forEach(card => {
      const match = card.dataset.search.indexOf(query) !== -1;
      card.hidden = !match;
      if (match) hits++;
    });

    // Se ocultan los bloques sin resultados y las secciones vacías
    $$('.group, .callout, .private').forEach(group => {
      const cards = group.querySelectorAll('.card');
      group.hidden = cards.length > 0
        ? Array.from(cards).every(c => c.hidden)
        : true;
    });
    $$('.section').forEach(section => {
      const visible = section.querySelectorAll('.group:not([hidden]), .callout:not([hidden]), .private:not([hidden])');
      section.hidden = visible.length === 0;
    });

    status.textContent = hits ? t.ui.searchResults(hits) : t.ui.searchNone;
  }

  /* ---------------- Cajón de navegación ---------------- */

  let drawerOpener = null;

  function openDrawer (ev) {
    drawerOpener = (ev && ev.currentTarget) || $('#menu-toggle');
    $('#drawer').hidden = false;
    document.body.classList.add('no-scroll');
    $('#menu-toggle').setAttribute('aria-expanded', 'true');
    const more = $('.tab-more');
    if (more) more.setAttribute('aria-expanded', 'true');
    $('#drawer-close').focus();
  }

  function closeDrawer () {
    $('#drawer').hidden = true;
    document.body.classList.remove('no-scroll');
    $('#menu-toggle').setAttribute('aria-expanded', 'false');
    const more = $('.tab-more');
    if (more) more.setAttribute('aria-expanded', 'false');
    const back = drawerOpener && document.contains(drawerOpener) ? drawerOpener : $('#menu-toggle');
    if (back && back.offsetParent !== null) back.focus();
  }

  /* ---------------- Idioma ---------------- */

  function detectLang () {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && CONTENT[saved]) return saved;
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'es';
    return /^es/i.test(nav) ? 'es' : 'en';
  }

  function setLang (next, remember) {
    if (!CONTENT[next]) return;
    lang = next;
    t = CONTENT[lang];
    if (remember) localStorage.setItem(LANG_KEY, lang);
    renderChrome();
    renderNav();
    renderContent();
    showSection(activeSection, false);
    runSearch();
  }

  /* ---------------- Arranque ---------------- */

  // Si el huésped ya introdujo el PIN en esta pestaña, se vuelve a derivar
  // la clave a partir de él (hace falta también para las fotos cifradas).
  async function restoreSession () {
    let pin = null;
    try { pin = sessionStorage.getItem(PRIV_KEY); } catch (err) { return; }
    if (!pin) return;
    try {
      privateData = await decryptPrivate(pin);
      const body = $('#private-body');
      if (body) renderPrivateBody(body);
    } catch (err) {
      privateData = null;
      try { sessionStorage.removeItem(PRIV_KEY); } catch (e) { /* ignorado */ }
    }
  }

  function init () {
    setLang(detectLang(), false);
    restoreSession();

    $$('.lang-btn').forEach(b => {
      b.addEventListener('click', () => setLang(b.dataset.lang, true));
    });

    $('#search').addEventListener('input', runSearch);
    $('#search-clear').addEventListener('click', () => {
      $('#search').value = '';
      runSearch();
      $('#search').focus();
    });

    $('#menu-toggle').addEventListener('click', openDrawer);
    $('#drawer-close').addEventListener('click', closeDrawer);
    $('#drawer').addEventListener('click', ev => {
      if (ev.target.id === 'drawer' || ev.target.classList.contains('nav-link')) closeDrawer();
    });

    $('#print-btn').addEventListener('click', () => window.print());
    $('#top-btn').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    $('#qr-close').addEventListener('click', closeQr);
    $('#qr-modal').addEventListener('click', ev => {
      if (ev.target.id === 'qr-modal') closeQr();
    });

    document.addEventListener('keydown', ev => {
      if (ev.key !== 'Escape') return;
      if (!$('#qr-modal').hidden) closeQr();
      else if (!$('#drawer').hidden) closeDrawer();
    });

    window.addEventListener('scroll', () => {
      $('#top-btn').classList.toggle('is-visible', window.scrollY > 600);
    }, { passive: true });

    // Las pestañas van por el hash, así que los enlaces compartidos
    // («…/#comer») abren directamente su sección, y atrás/adelante funcionan
    window.addEventListener('hashchange', handleHash);
    if (location.hash) handleHash();

    // Si la foto principal no existe, se queda el degradado de fondo
    const hero = $('#hero');
    const probe = new Image();
    probe.onload = () => hero.classList.add('has-photo');
    probe.src = 'images/hero.jpg';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
