/* =============================================================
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

const PRIVATE_BLOB = {
  "v": 2,
  "alg": "AES-GCM",
  "kdf": "PBKDF2-SHA256",
  "iter": 310000,
  "salt": "FrkOQy4gg3r+vhY+TD0aaw==",
  "blob": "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"
};
