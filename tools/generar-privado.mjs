#!/usr/bin/env node
/* =============================================================
   generar-privado.mjs
   -------------------------------------------------------------
   Cifra con el PIN de huésped:
     1. Los datos privados de la casa (dirección exacta, wifi,
        teléfonos e instrucciones de acceso)  ->  js/privado.js
     2. Las fotos sensibles (la puerta con el número, dónde están
        las llaves…)                          ->  media/privado/*.bin

   El texto y las fotos en claro NUNCA se suben al repositorio:
   viven solo en tools/privado.json y tools/privado-media/, que
   están en .gitignore.

   Uso:
     node tools/generar-privado.mjs                 (pide el PIN)
     node tools/generar-privado.mjs --pin 1234      (PIN directo)

   Cifrado: PBKDF2-SHA256 (310.000 iteraciones) + AES-256-GCM.
   El navegador descifra con el PIN que introduce el huésped; si el
   PIN es incorrecto, el descifrado falla y no se muestra nada.
   ============================================================= */

import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, extname } from 'node:path';

const ITERATIONS = 310000;
const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const MEDIA_SRC = join(here, 'privado-media');
const MEDIA_OUT = join(root, 'media', 'privado');

const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

function parseArgs () {
  const args = process.argv.slice(2);
  const i = args.indexOf('--pin');
  return { pin: i !== -1 ? args[i + 1] : null };
}

async function askPin () {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const pin = await rl.question('PIN de huésped: ');
  rl.close();
  return pin.trim();
}

const b64 = u8 => Buffer.from(u8).toString('base64');

async function main () {
  let { pin } = parseArgs();
  if (!pin) pin = await askPin();
  if (!pin) {
    console.error('Error: hace falta un PIN.');
    process.exit(1);
  }
  if (pin.length < 6) {
    console.warn('\n  AVISO: un PIN de menos de 6 caracteres se puede probar por');
    console.warn('  fuerza bruta en poco tiempo. Se recomienda algo más largo,');
    console.warn('  por ejemplo dos palabras y un número: "palmera-azul-74".\n');
  }

  const sourcePath = join(here, 'privado.json');
  let source;
  try {
    source = await readFile(sourcePath, 'utf8');
  } catch {
    console.error('Error: no existe tools/privado.json.');
    console.error('Copia tools/privado.ejemplo.json a tools/privado.json y rellénalo.');
    process.exit(1);
  }
  const data = JSON.parse(source);   // valida que el JSON es correcto

  /* ---------- Clave derivada del PIN ---------- */

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const baseKey = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']
  );
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt']
  );

  const seal = async bytes => {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes));
    const out = new Uint8Array(iv.length + ct.length);   // el IV va delante
    out.set(iv, 0);
    out.set(ct, iv.length);
    return out;
  };

  /* ---------- Fotos sensibles ---------- */

  await rm(MEDIA_OUT, { recursive: true, force: true });
  let files = [];
  try {
    files = (await readdir(MEDIA_SRC)).filter(f => MIME[extname(f).toLowerCase()]).sort();
  } catch { /* no hay carpeta de fotos privadas: se omite */ }

  const manifest = [];
  if (files.length) {
    await mkdir(MEDIA_OUT, { recursive: true });
    const captionsPath = join(MEDIA_SRC, 'pies.json');
    let captions = {};
    try { captions = JSON.parse(await readFile(captionsPath, 'utf8')); } catch { /* opcional */ }

    for (const f of files) {
      const bytes = new Uint8Array(await readFile(join(MEDIA_SRC, f)));
      const sealed = await seal(bytes);
      const name = f.replace(extname(f), '') + '.bin';
      await writeFile(join(MEDIA_OUT, name), Buffer.from(sealed));
      const cap = captions[f] || {};
      manifest.push({
        f: name,
        type: MIME[extname(f).toLowerCase()],
        es: cap.es || '',
        en: cap.en || ''
      });
      console.log(`  media/privado/${name}  (${Math.round(sealed.length / 1024)} KB cifrados)`);
    }
  }

  /* ---------- Datos de texto + manifiesto de fotos ---------- */

  const payload = { ...data, media: manifest };
  const sealedText = await seal(new TextEncoder().encode(JSON.stringify(payload)));

  const blob = {
    v: 2,
    alg: 'AES-GCM',
    kdf: 'PBKDF2-SHA256',
    iter: ITERATIONS,
    salt: b64(salt),
    blob: b64(sealedText)      // IV incluido al principio
  };

  const out = `/* =============================================================
   privado.js — Datos privados de la casa, CIFRADOS
   -------------------------------------------------------------
   Generado por tools/generar-privado.mjs. No editar a mano.
   Solo contiene texto cifrado: la dirección exacta, el wifi, los
   teléfonos y las fotos de acceso no aparecen en claro en ningún
   archivo publicado. Las fotos van en media/privado/*.bin, también
   cifradas con la misma clave.
   Para cambiar el PIN, los datos o las fotos, edita
   tools/privado.json y tools/privado-media/, y vuelve a ejecutar:
       node tools/generar-privado.mjs
   ============================================================= */

const PRIVATE_BLOB = ${JSON.stringify(blob, null, 2)};
`;

  await writeFile(join(root, 'js', 'privado.js'), out, 'utf8');
  console.log(`\nEscrito js/privado.js y ${manifest.length} foto(s) cifrada(s).`);
  console.log('Recuerda: comparte el PIN solo con los huéspedes confirmados.');
}

main().catch(err => { console.error(err); process.exit(1); });
