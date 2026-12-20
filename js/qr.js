/* =============================================================
   qr.js — Generador de códigos QR en JavaScript puro
   -------------------------------------------------------------
   Sin librerías externas ni CDN. Modo byte (UTF-8), versiones 1–10.
   Uso:  const m = QR.encode('texto', 'M');  // matriz booleana
         QR.draw(canvas, m, { scale: 8, quiet: 4 });

   Implementa la norma ISO/IEC 18004: codificación en modo byte,
   corrección de errores Reed-Solomon, intercalado de bloques,
   patrones de función, 8 máscaras con puntuación de penalización
   e información de formato/versión con BCH.
   ============================================================= */

const QR = (function () {
  'use strict';

  /* ---------- Tablas de la norma (versiones 1–10) ---------- */

  // Códigos totales (datos + corrección) por versión
  const TOTAL_CODEWORDS = [26, 44, 70, 100, 134, 172, 196, 242, 292, 346];

  // Códigos de corrección por bloque, por nivel y versión
  const ECC_PER_BLOCK = {
    L: [7, 10, 15, 20, 26, 18, 20, 24, 30, 18],
    M: [10, 16, 26, 18, 24, 16, 18, 22, 22, 26],
    Q: [13, 22, 18, 26, 18, 24, 18, 22, 20, 24],
    H: [17, 28, 22, 16, 22, 28, 26, 26, 24, 28]
  };

  // Número de bloques, por nivel y versión
  const NUM_BLOCKS = {
    L: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4],
    M: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5],
    Q: [1, 1, 2, 2, 4, 4, 6, 6, 8, 8],
    H: [1, 1, 2, 4, 4, 4, 5, 6, 8, 8]
  };

  // Centros de los patrones de alineación por versión
  const ALIGN_POS = [
    [], [6, 18], [6, 22], [6, 26], [6, 30],
    [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]
  ];

  // Bits del nivel de corrección en la información de formato
  const ECC_BITS = { L: 1, M: 0, Q: 3, H: 2 };

  /* ---------- Aritmética en GF(256) ---------- */

  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  (function initGF () {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d; // polinomio primitivo
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();

  function gfMul (a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  // Polinomio generador de grado `degree`
  function rsGenerator (degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  // Códigos de corrección para un bloque de datos
  function rsEncode (data, eccLen) {
    const gen = rsGenerator(eccLen);
    const res = new Array(eccLen).fill(0);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ res[0];
      res.shift();
      res.push(0);
      for (let j = 0; j < eccLen; j++) {
        res[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return res;
  }

  /* ---------- Estructura de bloques ---------- */

  function blockPlan (version, level) {
    const i = version - 1;
    const total = TOTAL_CODEWORDS[i];
    const eccPer = ECC_PER_BLOCK[level][i];
    const blocks = NUM_BLOCKS[level][i];
    const dataTotal = total - eccPer * blocks;
    const shortLen = Math.floor(dataTotal / blocks);
    const numLong = dataTotal % blocks;
    return {
      total, eccPer, blocks, dataTotal,
      shortLen,
      numShort: blocks - numLong,
      numLong
    };
  }

  function byteCapacity (version, level) {
    const p = blockPlan(version, level);
    const ccBits = version <= 9 ? 8 : 16;
    return Math.floor((p.dataTotal * 8 - 4 - ccBits) / 8);
  }

  /* ---------- Codificación de los datos ---------- */

  function toBytes (text) {
    return Array.from(new TextEncoder().encode(text));
  }

  function buildCodewords (bytes, version, level) {
    const plan = blockPlan(version, level);
    const ccBits = version <= 9 ? 8 : 16;
    const bits = [];
    const push = (value, len) => {
      for (let k = len - 1; k >= 0; k--) bits.push((value >> k) & 1);
    };

    push(0b0100, 4);          // modo byte
    push(bytes.length, ccBits);
    bytes.forEach(b => push(b, 8));

    // Terminador (hasta 4 bits) y relleno hasta byte completo
    const capacityBits = plan.dataTotal * 8;
    for (let k = 0; k < 4 && bits.length < capacityBits; k++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const data = [];
    for (let k = 0; k < bits.length; k += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[k + j];
      data.push(byte);
    }
    // Bytes de relleno alternos
    const PAD = [0xec, 0x11];
    let p = 0;
    while (data.length < plan.dataTotal) data.push(PAD[p++ % 2]);

    // Reparto en bloques
    const dataBlocks = [];
    const eccBlocks = [];
    let offset = 0;
    for (let b = 0; b < plan.blocks; b++) {
      const len = b < plan.numShort ? plan.shortLen : plan.shortLen + 1;
      const block = data.slice(offset, offset + len);
      offset += len;
      dataBlocks.push(block);
      eccBlocks.push(rsEncode(block, plan.eccPer));
    }

    // Intercalado
    const out = [];
    const maxData = plan.shortLen + (plan.numLong > 0 ? 1 : 0);
    for (let i = 0; i < maxData; i++) {
      for (let b = 0; b < dataBlocks.length; b++) {
        if (i < dataBlocks[b].length) out.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < plan.eccPer; i++) {
      for (let b = 0; b < eccBlocks.length; b++) out.push(eccBlocks[b][i]);
    }
    return out;
  }

  /* ---------- Patrones de función ---------- */

  function newGrid (size, value) {
    const g = [];
    for (let i = 0; i < size; i++) g.push(new Array(size).fill(value));
    return g;
  }

  function placeFunctionPatterns (m, reserved, version) {
    const size = m.length;

    const setFinder = (row, col) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const y = row + r, x = col + c;
          if (y < 0 || y >= size || x < 0 || x >= size) continue;
          const inRing = (r >= 0 && r <= 6 && (c === 0 || c === 6)) ||
                         (c >= 0 && c <= 6 && (r === 0 || r === 6));
          const inCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          m[y][x] = inRing || inCore;
          reserved[y][x] = true;
        }
      }
    };
    setFinder(0, 0);
    setFinder(0, size - 7);
    setFinder(size - 7, 0);

    // Patrones de sincronización
    for (let i = 8; i < size - 8; i++) {
      const on = i % 2 === 0;
      m[6][i] = on; reserved[6][i] = true;
      m[i][6] = on; reserved[i][6] = true;
    }

    // Patrones de alineación
    const pos = ALIGN_POS[version - 1];
    for (const r of pos) {
      for (const c of pos) {
        // No se dibujan sobre los patrones localizadores
        if ((r === 6 && c === 6) ||
            (r === 6 && c === size - 7) ||
            (r === size - 7 && c === 6)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const y = r + dr, x = c + dc;
            const ring = Math.max(Math.abs(dr), Math.abs(dc));
            m[y][x] = ring !== 1;
            reserved[y][x] = true;
          }
        }
      }
    }

    // Módulo oscuro fijo
    m[size - 8][8] = true;
    reserved[size - 8][8] = true;

    // Zonas reservadas para la información de formato
    for (let i = 0; i <= 8; i++) {
      if (!reserved[8][i]) { reserved[8][i] = true; m[8][i] = false; }
      if (!reserved[i][8]) { reserved[i][8] = true; m[i][8] = false; }
    }
    for (let i = 0; i < 8; i++) {
      if (!reserved[8][size - 1 - i]) { reserved[8][size - 1 - i] = true; m[8][size - 1 - i] = false; }
      if (!reserved[size - 1 - i][8]) { reserved[size - 1 - i][8] = true; m[size - 1 - i][8] = false; }
    }

    // Zonas reservadas para la información de versión (versión >= 7)
    if (version >= 7) {
      for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 3; j++) {
          reserved[i][size - 11 + j] = true; m[i][size - 11 + j] = false;
          reserved[size - 11 + j][i] = true; m[size - 11 + j][i] = false;
        }
      }
    }
  }

  /* ---------- Información de formato y versión (BCH) ---------- */

  function formatBits (level, mask) {
    let data = (ECC_BITS[level] << 3) | mask;
    let rem = data;
    for (let i = 0; i < 10; i++) {
      rem = (rem << 1) ^ ((rem >> 9) * 0x537);
    }
    return ((data << 10) | (rem & 0x3ff)) ^ 0x5412;
  }

  function versionBits (version) {
    let rem = version;
    for (let i = 0; i < 12; i++) {
      rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
    }
    return (version << 12) | (rem & 0xfff);
  }

  function placeFormat (m, level, mask) {
    const size = m.length;
    const bits = formatBits(level, mask);
    const bit = i => ((bits >> i) & 1) === 1;

    // Copia 1, alrededor del localizador superior izquierdo:
    // bits 0-5 bajando por la columna 8, luego el codo, y bits 9-14
    // avanzando hacia la izquierda por la fila 8.
    for (let i = 0; i <= 5; i++) m[i][8] = bit(i);
    m[7][8] = bit(6);
    m[8][8] = bit(7);
    m[8][7] = bit(8);
    for (let i = 9; i <= 14; i++) m[8][14 - i] = bit(i);

    // Copia 2, repartida entre los otros dos localizadores:
    // bits 0-7 por la fila 8 desde la derecha, y bits 8-14 por la
    // columna 8 hacia abajo (el módulo oscuro fijo queda fuera).
    for (let i = 0; i <= 7; i++) m[8][size - 1 - i] = bit(i);
    for (let i = 8; i <= 14; i++) m[size - 15 + i][8] = bit(i);
  }

  function placeVersion (m, version) {
    if (version < 7) return;
    const size = m.length;
    const bits = versionBits(version);
    for (let i = 0; i < 18; i++) {
      const on = ((bits >> i) & 1) === 1;
      const a = Math.floor(i / 3);
      const b = i % 3;
      m[a][size - 11 + b] = on;
      m[size - 11 + b][a] = on;
    }
  }

  /* ---------- Colocación de datos y máscaras ---------- */

  function placeData (m, reserved, codewords) {
    const size = m.length;
    const bits = [];
    codewords.forEach(cw => {
      for (let k = 7; k >= 0; k--) bits.push(((cw >> k) & 1) === 1);
    });

    let idx = 0;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5; // la columna 6 es de sincronización
      for (let vert = 0; vert < size; vert++) {
        for (let j = 0; j < 2; j++) {
          const x = right - j;
          const y = upward ? size - 1 - vert : vert;
          if (reserved[y][x]) continue;
          m[y][x] = idx < bits.length ? bits[idx++] : false;
        }
      }
      upward = !upward;
    }
  }

  const MASKS = [
    (i, j) => (i + j) % 2 === 0,
    (i, j) => i % 2 === 0,
    (i, j) => j % 3 === 0,
    (i, j) => (i + j) % 3 === 0,
    (i, j) => (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0,
    (i, j) => ((i * j) % 2) + ((i * j) % 3) === 0,
    (i, j) => (((i * j) % 2) + ((i * j) % 3)) % 2 === 0,
    (i, j) => (((i + j) % 2) + ((i * j) % 3)) % 2 === 0
  ];

  function applyMask (m, reserved, maskIdx) {
    const fn = MASKS[maskIdx];
    const size = m.length;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (!reserved[y][x] && fn(y, x)) m[y][x] = !m[y][x];
      }
    }
  }

  function penalty (m) {
    const size = m.length;
    let score = 0;

    // Regla 1: series de 5 o más módulos del mismo color
    const runScore = line => {
      let s = 0, run = 1;
      for (let i = 1; i < size; i++) {
        if (line[i] === line[i - 1]) {
          run++;
          if (run === 5) s += 3;
          else if (run > 5) s += 1;
        } else run = 1;
      }
      return s;
    };
    for (let i = 0; i < size; i++) {
      score += runScore(m[i]);
      score += runScore(m.map(r => r[i]));
    }

    // Regla 2: bloques de 2x2 del mismo color
    for (let y = 0; y < size - 1; y++) {
      for (let x = 0; x < size - 1; x++) {
        const v = m[y][x];
        if (v === m[y][x + 1] && v === m[y + 1][x] && v === m[y + 1][x + 1]) score += 3;
      }
    }

    // Regla 3: patrón 1:1:3:1:1 con cuatro módulos claros a un lado.
    // Se añaden cuatro módulos claros a cada extremo porque, según la
    // norma, el exterior del símbolo cuenta como zona clara: así también
    // se penalizan los patrones pegados al borde.
    const P1 = [true, false, true, true, true, false, true, false, false, false, false];
    const P2 = [false, false, false, false, true, false, true, true, true, false, true];
    const PAD = [false, false, false, false];
    const matches = (line, start, pat) => {
      for (let k = 0; k < pat.length; k++) if (line[start + k] !== pat[k]) return false;
      return true;
    };
    const lineScore = line => {
      const ext = PAD.concat(line, PAD);
      let s = 0;
      for (let j = 0; j + 11 <= ext.length; j++) {
        if (matches(ext, j, P1)) s += 40;
        if (matches(ext, j, P2)) s += 40;
      }
      return s;
    };
    for (let i = 0; i < size; i++) {
      score += lineScore(m[i]);
      score += lineScore(m.map(r => r[i]));
    }

    // Regla 4: desequilibrio entre módulos claros y oscuros
    let dark = 0;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (m[y][x]) dark++;
    const pct = (dark * 100) / (size * size);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;

    return score;
  }

  /* ---------- API pública ---------- */

  function encode (text, level) {
    level = level || 'M';
    if (!ECC_PER_BLOCK[level]) throw new Error('Nivel de corrección no válido: ' + level);

    const bytes = toBytes(text);
    let version = 0;
    for (let v = 1; v <= 10; v++) {
      if (bytes.length <= byteCapacity(v, level)) { version = v; break; }
    }
    if (!version) throw new Error('Texto demasiado largo para un QR de versión 1–10');

    const codewords = buildCodewords(bytes, version, level);
    const size = 17 + 4 * version;

    const base = newGrid(size, false);
    const reserved = newGrid(size, false);
    placeFunctionPatterns(base, reserved, version);
    placeVersion(base, version);
    placeData(base, reserved, codewords);

    // Se prueban las 8 máscaras y se elige la de menor penalización
    let best = null, bestScore = Infinity;
    for (let mask = 0; mask < 8; mask++) {
      const m = base.map(r => r.slice());
      applyMask(m, reserved, mask);
      placeFormat(m, level, mask);
      const s = penalty(m);
      if (s < bestScore) { bestScore = s; best = m; }
    }
    return best;
  }

  function draw (canvas, matrix, opts) {
    opts = opts || {};
    const quiet = opts.quiet != null ? opts.quiet : 4;
    const scale = opts.scale || 6;
    const dark = opts.dark || '#0B3C49';
    const light = opts.light || '#FFFFFF';
    const n = matrix.length;
    const px = (n + quiet * 2) * scale;
    const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;

    canvas.width = px * dpr;
    canvas.height = px * dpr;
    canvas.style.width = px + 'px';
    canvas.style.height = px + 'px';

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, px, px);
    ctx.fillStyle = dark;
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (matrix[y][x]) {
          ctx.fillRect((x + quiet) * scale, (y + quiet) * scale, scale, scale);
        }
      }
    }
  }

  // Cadena estándar para conectarse a una red WiFi
  function wifiPayload (ssid, password, type) {
    const esc = s => String(s).replace(/([\\;,:"])/g, '\\$1');
    return 'WIFI:T:' + (type || 'WPA') + ';S:' + esc(ssid) + ';P:' + esc(password) + ';;';
  }

  return { encode, draw, wifiPayload, byteCapacity };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = QR;
