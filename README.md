# Guía de la casa El Camisón

Guía bilingüe (español / inglés) para los huéspedes de la casa de
HomeExchange en Playa de las Américas, Tenerife: la casa, los servicios
cercanos, playas, restaurantes, senderos, miradores y atardeceres.

Es una web estática: HTML, CSS y JavaScript sin frameworks ni compilación.
GitHub Pages la sirve tal cual.

**Dirección pública:** https://pani1975.github.io/Camison/

---

## Lo que hay que saber en un minuto

| Quiero… | Toco este archivo |
|---|---|
| Cambiar cualquier texto de la guía | `js/content.js` |
| Cambiar el PIN, el wifi o los teléfonos | `tools/privado.json` + un comando |
| Cambiar las fotos protegidas con el PIN | `tools/privado-media/` + el mismo comando |
| Añadir fotos a la galería pública | subir a `images/` y añadirlas en `js/content.js` |
| Poner la foto de la piscina | subir `images/hero.jpg` |
| Cambiar colores o tipografías | `css/styles.css` (las variables de arriba del todo) |

Cada cambio que se sube a la rama `main` se publica solo en uno o dos minutos.

---

## 1. Editar los textos

**Todo** el contenido está en `js/content.js`, en un único objeto con dos
claves: `es` y `en`. Las dos tienen exactamente la misma estructura, así que
cuando cambies algo en español, cambia también lo equivalente en inglés.

Una tarjeta de un sitio tiene esta pinta:

```js
{
  n: 'Mesón Castellano',                       // nombre (no se traduce)
  loc: 'Av. Antonio Domínguez, Residencial…',  // línea de ubicación
  d: 'Restaurante de toda la vida…',           // descripción
  q: 'Meson Castellano Residencial El Camison Playa de las Americas Tenerife'
}
```

- `q` es lo que se busca en Google Maps al pulsar «Cómo llegar». Conviene
  que lleve el nombre, la zona y `Tenerife`, y mejor sin acentos.
- Para añadir un enlace externo a una tarjeta, añade
  `links: [{ t: 'Texto del botón', u: 'https://…' }]`.
- Un salto de línea (`\n`) dentro de `d:` se convierte en un párrafo nuevo.

Para añadir un sitio nuevo, copia una tarjeta entera, pégala en el bloque
que corresponda **y haz lo mismo en el otro idioma**. Si una tarjeta existe
solo en uno de los dos, la web seguirá funcionando pero perderás la paridad.

Las secciones, el menú y los títulos también salen de ese archivo
(`sections[]`, con su `id`, `nav` y `title`).

---

## 2. Cambiar el PIN de huéspedes

La web es pública: cualquiera con el enlace la ve. Por eso la dirección
exacta, el wifi y los teléfonos **no están escritos en el código**. Están
cifrados con el PIN, y el navegador los descifra solo cuando el huésped lo
introduce.

Por eso **no basta con cambiar una constante**: hay que volver a cifrar.

### Pasos

1. Crea el archivo con los datos en claro (solo existe en tu ordenador,
   está en `.gitignore` y nunca se sube):

   ```bash
   cp tools/privado.ejemplo.json tools/privado.json
   ```

2. Ábrelo y rellena la dirección, el wifi y los contactos:

   ```json
   {
     "address": "Avenida …, Residencial …, B…, Nº … — Localidad, Municipio",
     "wifi": { "ssid": "NOMBRE_DE_LA_RED", "password": "contrasena-del-wifi", "security": "WPA" },
     "contacts": [
       { "name": "Nombre", "display": "600 000 000", "tel": "+34600000000", "whatsapp": "34600000000" }
     ]
   }
   ```

   (Los valores de arriba son de ejemplo: este README es público, así que
   los datos reales van solo en tu copia local de `tools/privado.json`.)

   `tel` se usa para el botón de llamar y `whatsapp` para el de WhatsApp
   (sin `+` ni espacios). `display` es lo que se lee en pantalla.

3. Vuelve a cifrar con el PIN nuevo (hace falta Node 18 o superior; no
   instala nada):

   ```bash
   node tools/generar-privado.mjs --pin TU-PIN-NUEVO
   ```

   Esto reescribe `js/privado.js`, que es lo único que se publica.

4. Sube el cambio:

   ```bash
   git add js/privado.js media/privado && git commit -m "Nuevo PIN de huéspedes" && git push
   ```

5. Comparte el PIN nuevo solo con los huéspedes confirmados.

### Elige un PIN decente

El PIN inicial es `2026`, y **conviene cambiarlo**. Un PIN de cuatro cifras
solo tiene 10.000 combinaciones: alguien con conocimientos y ganas puede
probarlas todas contra el archivo cifrado en un rato. Con algo como
`palmera-azul-74` eso deja de ser realista.

### Hasta dónde protege esto

Es cifrado real (AES-256-GCM con la clave derivada del PIN mediante
PBKDF2-SHA256, 310.000 iteraciones), no un simple «si el PIN coincide,
muestra el bloque». El texto cifrado es lo único que viaja al navegador: ni
la contraseña del wifi ni los teléfonos aparecen en el código fuente
publicado, así que mirar el HTML o el JavaScript no sirve de nada.

Aun así, es protección del lado del cliente, y tiene un límite claro: **la
fuerza real es la del PIN**, porque quien se descargue el archivo cifrado
puede probar PINs sin límite en su propio ordenador. Sirve para que el
enlace público no exponga tus datos y para que solo los lean los huéspedes
a quienes das el PIN; no es una caja fuerte. Si alguna vez compartes el PIN
con alguien a quien no quieres que siga teniendo acceso, cámbialo y vuelve
a generar el archivo.

> Nota: en el encargo original se pedía guardar un hash SHA-256 del PIN y
> comparar contra él. Se ha hecho con cifrado en su lugar porque con un
> simple hash los datos tendrían que estar en claro en `content.js`, y
> cualquiera podría leerlos sin introducir ningún PIN. Con el cifrado, el
> propio descifrado valida el PIN: si es incorrecto, falla y no se muestra
> nada. Un hash aparte, además, solo añadiría una forma más rápida de
> probar PINs a ciegas.

---

## 3. Añadir fotos

La foto grande de la cabecera es `images/hero.jpg`. Ahora mismo hay ahí un
degradado provisional: **sustitúyelo por la foto de la piscina**, con ese
mismo nombre, y aparecerá sola.

Si borras el archivo, la cabecera vuelve al degradado turquesa-azul, así que
la web nunca se ve rota.

Detalles de tamaño y encuadre, y cómo añadir más fotos, en
[`images/README.md`](images/README.md).

---

## 4. Cómo se publica

GitHub Pages sirve la rama `main` desde la raíz del repositorio. Si alguna
vez hay que volver a activarlo:

**Settings → Pages → Build and deployment → Source: «Deploy from a branch»
→ Branch: `main` / `/ (root)` → Save.**

No hay proceso de compilación: lo que está en el repositorio es lo que se ve.

---

## 5. Qué hay en cada archivo

```
index.html               Estructura de la página (sin contenido: lo pone el JS)
css/styles.css           Todos los estilos, incluida la hoja de impresión
js/content.js            TODO el contenido en español e inglés
js/privado.js            Datos privados ya cifrados (generado, no editar)
js/qr.js                 Generador de códigos QR, sin librerías externas
js/app.js                Idioma, navegación, buscador, PIN, copiar wifi, QR
images/                  Fotos (hero.jpg es la de la cabecera)
tools/generar-privado.mjs  Cifra tools/privado.json y escribe js/privado.js
tools/privado.ejemplo.json Plantilla de los datos privados
manifest.webmanifest     Para añadir la guía a la pantalla de inicio
favicon.svg              Icono (una ola)
```

---

## 6. Detalles que quizá te interese saber

- **Idioma.** La primera vez se elige según el idioma del navegador; a
  partir de ahí se recuerda la elección (`localStorage`). El PIN se recuerda
  solo mientras dure la pestaña (`sessionStorage`).
- **El QR del wifi** se dibuja en el navegador, sin ninguna librería ni CDN:
  `js/qr.js` implementa la norma completa (Reed-Solomon, máscaras,
  información de formato). Se comprobó leyendo el código generado con un
  lector real.
- **Imprimir.** El botón del pie, o Ctrl/Cmd+P. La hoja de impresión quita
  la navegación, el buscador y los botones, y abre todos los acordeones.
- **Accesibilidad.** Zonas táctiles de 44 px o más, foco visible,
  `aria-label` en los botones de icono y contraste suficiente.
- **Se corrigieron dos erratas** del texto original: «tiene una amplia una
  oferta de productos» → «tiene una amplia oferta de productos», y «muy
  conocido entonces la isla» → «muy conocido en toda la isla». No se añadió
  ningún dato (precios, horarios o teléfonos) que no estuviera en el
  original.
