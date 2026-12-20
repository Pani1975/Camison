#!/usr/bin/env node
/* =============================================================
   generar-privado.mjs
   -------------------------------------------------------------
   Cifra los datos privados de la casa (dirección exacta, wifi y
   teléfonos) con el PIN de huésped y escribe js/privado.js, que es
   lo único que se publica. El texto en claro NUNCA se sube al
   repositorio: vive solo en tools/privado.json, que está en
   .gitignore.

   Uso:
     node tools/generar-privado.mjs                 (pide el PIN)
     node tools/generar-privado.mjs --pin 1234      (PIN directo)

   Cifrado: PBKDF2-SHA256 (310.000 iteraciones) + AES-256-GCM.
   El navegador descifra con el PIN que introduce el huésped; si el
   PIN es incorrecto, el descifrado falla y no se muestra nada.
   ============================================================= */

import { readFile, writeFile } from 'node:fs/promises';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ITERATIONS = 310000;
const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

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

  const data = JSON.parse(source);          // valida que el JSON es correcto
  const plaintext = new TextEncoder().encode(JSON.stringify(data));

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));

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
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plaintext));

  const b64 = u8 => Buffer.from(u8).toString('base64');
  const blob = {
    v: 1,
    alg: 'AES-GCM',
    kdf: 'PBKDF2-SHA256',
    iter: ITERATIONS,
    salt: b64(salt),
    iv: b64(iv),
    ct: b64(ct)
  };

  const out = `/* =============================================================
   privado.js — Datos privados de la casa, CIFRADOS
   -------------------------------------------------------------
   Generado por tools/generar-privado.mjs. No editar a mano.
   Solo contiene texto cifrado: la dirección exacta, el wifi y los
   teléfonos no aparecen en claro en ningún archivo publicado.
   Para cambiar el PIN o los datos, edita tools/privado.json y
   vuelve a ejecutar:  node tools/generar-privado.mjs
   ============================================================= */

const PRIVATE_BLOB = ${JSON.stringify(blob, null, 2)};
`;

  const outPath = join(root, 'js', 'privado.js');
  await writeFile(outPath, out, 'utf8');
  console.log('Escrito js/privado.js (' + blob.ct.length + ' caracteres de texto cifrado).');
  console.log('Recuerda: comparte el PIN solo con los huéspedes confirmados.');
}

main().catch(err => { console.error(err); process.exit(1); });
