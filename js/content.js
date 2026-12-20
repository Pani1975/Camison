/* =============================================================
   Casa El Camisón — Contenido bilingüe
   -------------------------------------------------------------
   TODO el texto de la web vive en este archivo.
   Para cambiar un texto, edítalo aquí y guarda. No hace falta
   tocar ningún otro archivo.

   Estructura:
     CONTENT.es  y  CONTENT.en   -> misma estructura exacta
     CONTENT.<lang>.sections[]   -> cada sección de la guía
       .id      identificador (no traducir, se usa en los enlaces)
       .nav     texto del menú
       .title   título de la sección
       .intro   párrafo opcional de entrada
       .groups[] bloques dentro de la sección:
            kind:'places' -> tarjetas de lugares (con "Cómo llegar")
            kind:'info'   -> bloques de texto con título (acordeón)
            kind:'list'   -> lista numerada
            kind:'alert'  -> tarjeta de aviso destacada
            kind:'note'   -> tarjeta informativa destacada
            kind:'text'   -> párrafo suelto

   Campos de un lugar (places):
       n    nombre propio (NO se traduce)
       loc  línea de ubicación
       d    descripción
       q    texto de búsqueda para Google Maps (igual en ES y EN)
       url  enlace externo opcional
   ============================================================= */

const CONTENT = {

  /* =========================================================
     ESPAÑOL
     ========================================================= */
  es: {
    htmlLang: 'es',
    meta: {
      title: 'Casa El Camisón · Guía para huéspedes · Playa de las Américas, Tenerife',
      description: 'Guía de la casa El Camisón, de los alrededores y de Tenerife: playas, restaurantes, senderos, miradores y todo lo necesario para la estancia.'
    },
    ui: {
      brand: 'Casa El Camisón',
      heroTitle: 'Casa El Camisón',
      heroSubtitle: 'Playa de las Américas · Tenerife',
      menu: 'Menú',
      closeMenu: 'Cerrar menú',
      searchLabel: 'Buscar en la guía',
      searchPlaceholder: 'Buscar playa, restaurante, sendero…',
      searchClear: 'Borrar búsqueda',
      searchResults: n => n === 1 ? '1 resultado' : n + ' resultados',
      searchNone: 'No hay resultados. Prueba con otra palabra.',
      directions: 'Cómo llegar',
      directionsAria: n => 'Cómo llegar a ' + n,
      openLink: 'Abrir enlace',
      langLabel: 'Idioma',
      print: 'Imprimir guía',
      backToTop: 'Volver arriba',
      // Bloque privado
      privateTitle: 'Datos de acceso',
      privateLocked: 'Dirección exacta, wifi y teléfonos están protegidos con un PIN.',
      privatePublicArea: 'Residencial El Camisón, Playa de las Américas',
      privateNotice: 'Los datos de acceso se comparten con los huéspedes confirmados. Si ya tienes tu PIN, introdúcelo para verlos.',
      pinPrompt: 'Introduce el PIN de huésped',
      pinPlaceholder: 'PIN',
      pinSubmit: 'Desbloquear',
      pinWrong: 'PIN incorrecto. Inténtalo de nuevo.',
      pinWorking: 'Comprobando…',
      pinLock: 'Volver a ocultar',
      pinUnlocked: 'Datos desbloqueados',
      labelAddress: 'Dirección exacta',
      labelWifi: 'WiFi',
      labelNetwork: 'Red',
      labelPassword: 'Contraseña',
      labelContact: 'Contacto',
      actionCall: 'Llamar',
      actionWhatsapp: 'WhatsApp',
      actionCopyWifi: 'Copiar contraseña',
      actionCopied: '¡Copiada!',
      actionCopyFail: 'No se pudo copiar',
      actionQr: 'QR del wifi',
      qrTitle: 'Conectarse al WiFi',
      qrHelp: 'Escanea el código con la cámara del móvil para conectarte sin escribir la contraseña.',
      close: 'Cerrar',
      printNote: 'Guía de la casa El Camisón · Playa de las Américas, Tenerife',
      videoFallback: 'Tu navegador no puede reproducir este vídeo.',
      accessTitle: 'Cómo entrar',
      privatePhotosTitle: 'Fotos de acceso',
      privatePhotosLoading: 'Descifrando las fotos…',
      privatePhotosError: 'No se pudieron cargar las fotos.',
      photoHidden: 'Foto protegida con el PIN',
      tabMore: 'Más'
    },

    navExtra: [{ id: 'atardeceres', nav: 'Atardeceres' }],

    sections: [
      /* ---------------- 1. INICIO ---------------- */
      {
        id: 'inicio',
        nav: 'Inicio',
        title: 'Bienvenidos',
        intro: 'Bienvenidos a la Casa El Camisón, un bungalow de tres plantas en una zona privilegiada de Playa de las Américas, dentro de una urbanización cerrada con una piscina grande y otra pequeña de uso comunitario. En esta guía tienes todo lo de la casa y lo que a nosotros más nos gusta de Tenerife, para que aprovechéis la isla desde el primer día.',
        groups: [
          {
            kind: 'quick',
            t: 'Acceso rápido',
            items: [
              { icon: 'wifi', t: 'WiFi', d: 'Red y contraseña (con PIN)', href: '#casa-privado' },
              { icon: 'phone', t: 'Contacto', d: 'Teléfonos (con PIN)', href: '#casa-privado' },
              { icon: 'pin', t: 'Cómo llegar', d: 'Dirección y acceso a la urbanización', href: '#casa-acceso' },
              { icon: 'rules', t: 'Normas', d: 'Lo básico de la casa', href: '#casa-normas' }
            ]
          }
        ]
      },

      /* ---------------- 2. LA CASA ---------------- */
      {
        id: 'casa',
        nav: 'La casa',
        title: 'La casa',
        groups: [
          {
            kind: 'private',
            t: 'Datos de acceso'
          },
          {
            kind: 'video',
            t: 'Llegar en coche',
            d: 'Los últimos metros hasta la casa: la calle de entrada, la barrera del aparcamiento privado (se abre con el mando) y la zona donde se aparca.',
            src: 'media/llegada.mp4',
            poster: 'media/llegada-poster.jpg'
          },
          {
            kind: 'gallery',
            t: 'Para no perderse al llegar',
            photos: [
              { f: 'images/casa-1-barrera.jpg', w: 1400, h: 645, c: 'La barrera del aparcamiento privado del residencial. Se abre con el mando.' },
              { f: 'images/casa-2-aparcamiento.jpg', w: 1400, h: 645, c: 'La zona de aparcamiento. No hay plaza asignada: se aparca donde se quiera.' },
              { f: 'images/casa-3-puerta-peatonal.jpg', w: 1400, h: 645, c: 'La puerta peatonal de entrada al complejo.' },
              { f: 'images/paso-peatonal.jpg', w: 1076, h: 1917, c: 'El paso entre los bloques, ya dentro de la urbanización.' }
            ]
          },
          {
            kind: 'gallery',
            t: 'La urbanización y los alrededores',
            photos: [
              { f: 'images/piscina-dia.jpg', w: 1076, h: 712, c: 'La piscina grande, de uso comunitario. Abierta hasta las 21:00.' },
              { f: 'images/piscina-tarde.jpg', w: 1076, h: 716, c: 'La misma piscina a última hora de la tarde.' },
              { f: 'images/parque-1.jpg', w: 1076, h: 806, c: 'Zona verde de los alrededores.' },
              { f: 'images/parque-2.jpg', w: 1076, h: 701, c: 'Zona verde de los alrededores.' }
            ]
          },
          {
            kind: 'info',
            t: 'La casa y el acceso',
            items: [
              {
                id: 'casa-descripcion',
                t: 'La casa',
                d: 'Es un bungalow situado en una zona privilegiada de Playa de las Américas, dentro de una urbanización cerrada (Residencial El Camisón) que cuenta con una piscina grande y otra pequeña de uso comunitario.'
              },
              {
                id: 'casa-acceso',
                t: 'Cómo acceder a la urbanización',
                d: 'En coche: con el mando se abre una barrera que da acceso a una zona exterior privada, reservada para los propietarios.\nA pie: hay que abrir una puerta que da acceso a todo el complejo.\nLas llaves se entregan en mano. No hay una hora fija de check-in; en el check-out basta con dejar la llave dentro de la casa.'
              },
              {
                id: 'casa-distribucion',
                t: 'Distribución de la casa',
                d: 'La casa tiene 3 plantas:\nPlanta baja: cocina, salón y baño. Dos terrazas.\nPrimera planta: dos habitaciones (una con cama de matrimonio grande, otra con cama doble) y baño. Una terraza.\nÚltima planta: buhardilla con una cama individual (sin baño en esta planta). Otra terraza.\nToda la casa está abierta al uso, pero se recomienda dormir en la primera planta, donde están las dos habitaciones principales.',
                photos: [
                  { f: 'images/recibidor.jpg', w: 883, h: 495, c: 'El recibidor, nada más entrar.' },
                  { f: 'images/escalera.jpg', w: 884, h: 495, c: 'La escalera que sube a las habitaciones.' },
                  { f: 'images/dormitorio-principal.jpg', w: 1076, h: 716, c: 'La habitación principal, con cama de matrimonio grande.' },
                  { f: 'images/dormitorio-individual.jpg', w: 1076, h: 806, c: 'La segunda habitación de la primera planta.' },
                  { f: 'images/buhardilla-cama.jpg', w: 884, h: 471, c: 'La buhardilla, con una cama individual.' },
                  { f: 'images/terraza-mesa.jpg', w: 883, h: 496, c: 'La terraza con mesa, para comer fuera.' },
                  { f: 'images/terraza-vistas.jpg', w: 1075, h: 604, c: 'Otra de las terrazas.' },
                  { f: 'images/terraza-calle.jpg', w: 883, h: 495, c: 'Vistas desde la terraza.' },
                  { f: 'images/buhardilla-terraza.jpg', w: 883, h: 495, c: 'La buhardilla tiene su propia terraza.' }
                ]
              },
              {
                id: 'casa-cocina',
                t: 'Cocina',
                d: 'Está totalmente equipada, incluyendo lavavajillas, horno y microondas. Además hay café, aceite, sal y todo lo esencial para poder cocinar sin tener que comprarlo todo el primer día. También hay lavadora, con jabón y suavizante ya disponibles.\nLas cortinas de la cocina llevan un sistema de imanes, un poco raro la primera vez: no hay que tirar de ellas, se despegan.',
                photos: [
                  { f: 'images/cocina-completa.jpg', w: 1006, h: 806, c: 'La cocina, con mesa para comer dentro.' }
                ]
              },
              {
                id: 'casa-ropa',
                t: 'Ropa de cama y aseo',
                d: 'Hay sábanas, champú, jabón y toallas que se pueden usar sin problema.\nSi quieren cambiar las sábanas, hay un juego de repuesto en cada habitación.',
                photos: [
                  { f: 'images/bano-principal.jpg', w: 1076, h: 806, c: 'Uno de los baños.' },
                  { f: 'images/bano-ducha.jpg', w: 1076, h: 1436, c: 'El otro baño, con ducha.' }
                ]
              },
              {
                id: 'casa-agua',
                t: 'Agua',
                d: 'El agua del grifo no es potable. Para beber y cocinar, agua embotellada; en el Mercadona de enfrente la tienen en garrafas.'
              },
              {
                id: 'casa-salon',
                t: 'El salón',
                d: 'El sillón se abre con una palanca que hay en el lateral. Ese trono lo envidia hasta el rey emérito.',
                photos: [
                  { f: 'images/salon.jpg', w: 1076, h: 806, c: 'El salón, en la planta baja.' },
                  { f: 'images/sillon-palanca.jpg', w: 720, h: 1600, c: 'La palanca del sillón está en el lateral, marcada en verde.' }
                ]
              },
              {
                id: 'casa-piscina',
                t: 'Piscina, playa y neveras portátiles',
                d: 'La piscina de la urbanización está abierta hasta las 21:00. Se abre con una de las llaves del llavero (dentro del bloque con PIN se indica cuál).\nEn la terraza de la entrada hay flotadores: en la piscina no se pueden usar, pero para la playa van muy bien.\nEn la despensa hay dos neveras portátiles, una grande y otra pequeña dentro de la grande, y bolsas de la compra, incluidas las isotermas para congelados.',
                photos: [
                  { f: 'images/terraza-entrada.jpg', w: 1076, h: 603, c: 'La terraza de la entrada: aquí están los flotadores.' },
                  { f: 'images/casa-5-despensa.jpg', w: 720, h: 1600, c: 'La despensa, con la lavadora y las neveras portátiles.' }
                ]
              },
              {
                id: 'casa-clima',
                t: 'Climatización',
                d: 'Las habitaciones de la primera planta tienen ventilador, y hay un «pingüino» (aire acondicionado portátil) por si hiciera falta. Las temperaturas no suelen ser muy altas, así que generalmente los ventiladores son suficientes para dormir sin pasar calor. Hay un calentador de agua que funciona con gas.'
              },
              {
                id: 'casa-seguridad',
                t: 'Seguridad',
                d: 'La zona es muy segura, pero se recomienda cerrar las persianas del salón y las ventanas de la cocina por la noche y siempre que se salga de casa.'
              },
              {
                id: 'casa-aparcamiento',
                t: 'Aparcamiento',
                d: 'No hay plaza de aparcamiento asignada; es libre dentro de la zona privada de la urbanización a la que da acceso la barrera.'
              },
              {
                id: 'casa-normas',
                t: 'Normas de la casa',
                d: 'No se permite fumar ni tener mascotas.'
              },
              {
                id: 'casa-basura',
                t: 'Basura y reciclaje',
                d: 'La basura se tira en los contenedores que hay fuera de la urbanización. No es necesario separar por tipo, salvo el vidrio, que sí debe separarse.'
              }
            ]
          }
        ]
      },

      /* ---------------- 3. SERVICIOS CERCANOS ---------------- */
      {
        id: 'servicios',
        nav: 'Servicios cercanos',
        title: 'Información útil: servicios cercanos',
        intro: 'Todo lo de aquí abajo está a poca distancia andando de la casa, en la propia Avenida Antonio Domínguez o muy cerca.',
        groups: [
          {
            kind: 'places',
            t: 'Supermercado',
            places: [
              { n: 'Mercadona', loc: 'C.C. Mencey, C. Ramona Martin Artista, 13, 38650 Arona, Santa Cruz de Tenerife', d: 'Enfrente de la casa, tiene una amplia oferta de productos.', q: 'Mercadona C.C. Mencey Ramona Martin Artista Arona Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Lavandería',
            places: [
              { n: 'Lavandería La Wash', loc: 'Av. Antonio Domínguez, 20, Local 4', d: 'Lavandería de autoservicio muy bien valorada, con máquinas de pago por tarjeta o QR. Unos 5€ el lavado (incluye detergente) y 3,50€ el secado de 15 minutos. Abierta de 8:00 a 22:00 todos los días.', q: 'Lavanderia La Wash Avenida Antonio Dominguez 20 Playa de las Americas Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Salud',
            places: [
              { n: 'Hospital Universitario Hospiten Sur', loc: 'C. Siete Islas, 8, 38660 Arona, Santa Cruz de Tenerife', d: 'Centro médico privado abierto en 1984 en Arona, Tenerife. Ofrece urgencias 24 horas, hospitalización y múltiples especialidades médicas. Atiende tanto a residentes como a turistas internacionales con un equipo multilingüe.', q: 'Hospiten Sur Calle Siete Islas 8 Arona Tenerife' },
              { n: 'Farmacia Playa de las Américas', loc: 'Av. Rafael Puig Lluvina, 1, Local 19', d: 'La farmacia de referencia de la zona, con horario amplio (hasta las 22:00) y personal que habla inglés.', q: 'Farmacia Avenida Rafael Puig Lluvina 1 Playa de las Americas Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Dinero',
            places: [
              { n: 'Cajero CaixaBank', loc: 'Av. Rafael Puig Lluvina, 28, Local 7', d: 'Cajero 24h con comisión reducida para tarjetas extranjeras, bien valorado.', q: 'CaixaBank cajero Avenida Rafael Puig Lluvina 28 Playa de las Americas Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Transporte',
            places: [
              { n: 'Parada de guagua «El Camisón»', loc: 'Av. Antonio Domínguez (muy cerca de la casa)', d: 'Parada de autobús (guagua) de la línea de TITSA que conecta con Los Cristianos, Playa de las Américas y el resto de la isla.', q: 'Parada guagua El Camison Avenida Antonio Dominguez Playa de las Americas Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Playa',
            places: [
              { n: 'Playa de El Camisón y playa de Las Vistas', loc: 'Playa de las Américas, Arona', d: 'Las playas más cercanas, a poca distancia caminando (ver ficha con reseña en la sección de playas).', q: 'Playa de El Camison Playa de las Americas Arona Tenerife' }
            ]
          }
        ]
      },

      /* ---------------- 4. PLAYAS ---------------- */
      {
        id: 'playas',
        nav: 'Playas',
        title: 'Dense un baño. Playas y piscinas naturales',
        groups: [
          {
            kind: 'alert',
            t: 'Nota sobre las piscinas naturales',
            d: 'A pesar de ser sitios muy bonitos, no hay que meterse nunca en El Tancón, Cueva la Vaca (ambos en Santiago del Teide) ni en el Charco de la Laja (San Juan de la Rambla). Son lugares muy «instagrameables» pero extremadamente peligrosos, aunque puedan parecer lo contrario.'
          },
          {
            kind: 'gallery',
            t: 'La playa más cercana, a diez minutos andando',
            photos: [
              { f: 'images/playa-bano.jpg', w: 1075, h: 604, c: 'La playa a un paseo de la casa.' },
              { f: 'images/playa-palmeras.jpg', w: 1076, h: 711, c: 'El paseo marítimo, temprano.' }
            ]
          },
          {
            kind: 'places',
            t: 'Zona sur',
            places: [
              { n: 'Playa de las Vistas y playa de El Camisón', loc: 'Las Américas, Arona', d: 'Las dos playas urbanas más concurridas del sur, comunicadas por un paseo marítimo con arena dorada. Ideales para familias, con todos los servicios a mano.', q: 'Playa de las Vistas Arona Tenerife' },
              { n: 'Playa de El Médano', loc: 'El Médano, Granadilla de Abona', d: 'Playa de arena negra y viento casi garantizado: es la meca canaria del windsurf y el kitesurf. Buen ambiente y varias escuelas para iniciarse.', q: 'Playa de El Medano Granadilla de Abona Tenerife' },
              { n: 'Playa de La Tejita y playa Montaña Pelada', loc: 'Junto a El Médano, Granadilla de Abona', d: 'Más salvajes y menos concurridas que la playa principal de El Médano, con la Montaña Roja de telón de fondo. Cuidado con las mareas.', q: 'Playa de La Tejita Granadilla de Abona Tenerife' },
              { n: 'Playa de Diego Hernández', loc: 'Adeje', d: 'Playa semi-virgen entre acantilados, a la que se llega tras un sendero de tierra y piedras de unos 15 minutos. Mejor con marea baja y sin prisa.', q: 'Playa de Diego Hernandez Adeje Tenerife' },
              { n: 'Playa de El Duque', loc: 'Costa Adeje, Adeje', d: 'La playa más elegante del sur, junto a hoteles de cinco estrellas. Arena fina, aguas tranquilas y ambiente sofisticado.', q: 'Playa de El Duque Costa Adeje Tenerife' },
              { n: 'Playa Fañabé', loc: 'Costa Adeje, Adeje', d: 'Amplia y bien equipada, contigua a El Duque. Buena opción familiar.', q: 'Playa Fanabe Costa Adeje Tenerife' },
              { n: 'Piscinas naturales de Alcalá', loc: 'Alcalá, Guía de Isora', d: 'Piscinas naturales tranquilas frente al mar, con buen ambiente local y menos turismo que otras zonas del sur.', q: 'Piscinas naturales Alcala Guia de Isora Tenerife' },
              { n: 'Montaña Amarilla', loc: 'Costa del Silencio, Arona', d: 'Cala junto a un antiguo cono volcánico de tonos ocres, con formaciones rocosas fotogénicas y snorkel decente.', q: 'Montana Amarilla Costa del Silencio Arona Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Parques acuáticos',
            places: [
              { n: 'Siam Park', loc: 'Autopista del Sur TF-1, salida 28, Costa Adeje', d: 'Parque acuático de estilo tailandés, considerado varias veces el mejor del mundo, con toboganes de referencia mundial como el Tower of Power. Muy recomendado; si hay mucha gente y puedes permitírtelo, el «fast pass» te ahorrará muchas colas, aunque solo puede usarse una vez en cada atracción.', q: 'Siam Park Costa Adeje Tenerife' },
              { n: 'Aqualand Costa Adeje', loc: 'Av. Austria, 15, 38660 Costa Adeje', d: 'Alternativa bastante más barata que el Siam Park (entradas desde unos 16-36€ según fecha, frente a los precios más altos del Siam Park), con toboganes clásicos (Tsunami, Kamikaze, Tornado…) y delfinario propio. Buena opción si el presupuesto o el tiempo son ajustados.', q: 'Aqualand Costa Adeje Avenida Austria 15 Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Zona norte',
            places: [
              { n: 'Benijo', loc: 'Taganana, Anaga (Santa Cruz de Tenerife)', d: 'Playa de arena negra en pleno Parque Rural de Anaga, con roques volcánicos frente a la orilla. Entorno espectacular pero corrientes peligrosas: mucho cuidado con la marea.', q: 'Playa de Benijo Taganana Anaga Tenerife' },
              { n: 'Almáciga y Taganana', loc: 'Anaga (Santa Cruz de Tenerife)', d: 'Cerca de Benijo, algo más accesibles y concurridas. Buen combinado con una ruta de senderismo por Anaga.', q: 'Playa de Almaciga Taganana Anaga Tenerife' },
              { n: 'Los Patos (y su alternativa, el Bollullo)', loc: 'Entre La Orotava y Puerto de la Cruz', d: 'Los Patos tiene un acceso complicado a pie; El Bollullo, muy cerca, es la alternativa más sencilla y también de arena negra.', q: 'Playa El Bollullo La Orotava Tenerife' },
              { n: 'Lagos de Martiánez', loc: 'Puerto de la Cruz', d: 'Conjunto de piscinas de agua salada diseñado por César Manrique, todo un icono. Muy turístico, pero merece la visita.', q: 'Lago Martianez Puerto de la Cruz Tenerife' },
              { n: 'Las Teresitas', loc: 'San Andrés, Santa Cruz de Tenerife', d: 'Playa artificial de arena dorada traída del Sáhara, la preferida por la gente de la capital.', q: 'Playa de Las Teresitas San Andres Santa Cruz de Tenerife' },
              { n: 'Piscinas naturales de Garachico', loc: 'Garachico', d: 'Piscinas naturales excavadas en la lava del volcán de 1706. Preciosas y muy fotografiadas; con el mar en calma el baño es una gozada.', q: 'El Caleton piscinas naturales Garachico Tenerife' }
            ]
          }
        ]
      },

      /* ---------------- 5. COMER ---------------- */
      {
        id: 'comer',
        nav: 'Comer',
        title: "Pa'l paladar",
        groups: [
          {
            kind: 'places',
            t: 'Para desayunar',
            intro: 'Sitios pensados sobre todo para desayunar o hacer un brunch.',
            places: [
              { n: 'Pistacho coffee brunch Tenerife sur', loc: 'Las Américas / Los Cristianos, Arona', d: 'Para desayunar o hacer un brunch tranquilo antes de ir a la playa.', q: 'Pistacho coffee brunch Los Cristianos Arona Tenerife' },
              { n: 'Café Flashpoint', loc: 'Paseo Ntra. Sra. de las Mercedes de Roja, 34, 38612 El Médano', d: 'Justo en el paseo marítimo, con vistas a la playa y a los kitesurfistas. Es la opción de referencia para desayunar en El Médano: tortilla, revueltos, cafés y zumos naturales, con ambiente surfero y relajado.', q: 'Cafe Flashpoint El Medano Tenerife' },
              { n: 'Makika&Co', loc: 'La Laguna', d: 'Buen sitio para desayunar, con un croissant muy recomendable.', q: 'Makika and Co La Laguna Tenerife' },
              { n: "Confitería y café Taoro «Casa Egón»", loc: 'C. León, 5, 38300 La Orotava', d: 'Confitería centenaria (desde 1916) con recetas de origen alemán-canario; el barraquito y los rosquetes de hojaldre son parada obligada para desayunar o merendar. Justo al lado está el Jardín Victoria, que también merece la pena ver.', q: 'Casa Egon Calle Leon 5 La Orotava Tenerife' },
              { n: 'Las Terrazas del Sauzal', loc: 'Pasaje Sierva de Dios, 9, 38360 El Sauzal', d: 'Jardines de 10.000 m² en pleno centro de El Sauzal, con vistas al Teide y a la costa. Los fines de semana sirven brunch a la carta (con opciones veganas), ideal para un desayuno tranquilo y con buenas vistas antes de seguir ruta por el norte.', q: 'Las Terrazas del Sauzal El Sauzal Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Para almorzar o cenar · Zona sur',
            places: [
              { n: 'Tasca Iruña Tenerife', loc: 'Adeje', d: 'Sitio con encanto frente a la playa, comida exquisita y de calidad a un precio más que asequible y el servicio muy atento con todo.', q: 'Tasca Iruna Adeje Tenerife' },
              { n: 'qapaq', loc: 'Av. la Habana, 14, 38650 Los Cristianos (Arona)', d: 'Cocina peruana con toques mediterráneos, llevada por la chef Rosa Lía Díaz. Ceviche, causa y anticuchos muy recomendables; conviene reservar.', q: 'Qapaq Avenida la Habana 14 Los Cristianos Tenerife' },
              { n: 'Mesón Castellano', loc: 'Av. Antonio Domínguez, Residencial El Camisón, 38660 Playa de las Américas (Arona)', d: 'Restaurante de toda la vida muy conocido en toda la isla: carnes, pescados y arroces en un ambiente clásico y con buena terraza. Debajo de la casa.', q: 'Meson Castellano Residencial El Camison Playa de las Americas Tenerife' },
              { n: 'Asador Goxoa', loc: 'Av. Antonio Domínguez Alfonso, 35-36, Residencial El Camisón, 38660 Playa de las Américas (Arona)', d: 'Mismos dueños que el Mesón Castellano, pero con propuesta más gastronómica: pescado salvaje y carnes maduradas a la parrilla, con menús degustación. Con estrella Michelin en su radar.', q: 'Asador Goxoa Residencial El Camison Playa de las Americas Tenerife' },
              { n: 'El Cine', loc: 'C. Juan Bariajo, 8, 38650 Los Cristianos (junto al puerto)', d: 'Pescadito frito y a la plancha en un local sencillo, sin manteles ni lujos, cerca del puerto de Los Cristianos. Muy popular entre locales desde hace más de 25 años; no se puede reservar, así que hay que contar con cola, sobre todo los domingos.', q: 'Restaurante El Cine Calle Juan Bariajo 8 Los Cristianos Tenerife' },
              { n: 'Pizzeria Oro di Napoli', loc: 'Las Américas, Arona', d: 'Muy bien valorada en Tripadvisor; pizza napolitana de masa fina y buen horno de leña.', q: 'Pizzeria Oro di Napoli Playa de las Americas Arona Tenerife' },
              { n: 'Pizzeria Pizza e pasta', loc: 'Las Américas, Arona', d: 'Otra buena pizzería italiana de la zona, sencilla y con buena relación calidad-precio.', q: 'Pizzeria Pizza e Pasta Playa de las Americas Arona Tenerife' },
              { n: 'La Pepa food market', loc: 'Av. San Francisco, 6, C.C. Pasarela, 38650 Los Cristianos (Arona)', d: 'Mercado gastronómico con varios puestos de comida variada (asiática, mexicana, vegana, tapas…), terraza y zona infantil. Buen plan en grupo o con niños.', q: 'La Pepa Food Market Los Cristianos Arona Tenerife' },
              { n: 'Habibi', loc: 'C.C. San Telmo, Av. la Habana, 11B, 38650 Los Cristianos (Arona)', d: 'Restaurante libanés con vistas al mar, muy popular. Buen mezze y cordero; conviene reservar en temporada alta.', q: 'Habibi restaurante San Telmo Los Cristianos Tenerife' },
              { n: 'Restaurante Otelo', loc: 'Calle de los Molinos, 44, 38670 Adeje (entrada del Barranco del Infierno)', d: 'Más de 30 años sirviendo el famoso pollo al ajillo (o «pollo picante de Adeje»), con vistas espectaculares al Barranco del Infierno desde la terraza. Sencillo, contundente y muy popular tanto entre locales como turistas; también tienen conejo al salmorejo.', q: 'Restaurante Otelo Calle de los Molinos 44 Adeje Tenerife' },
              { n: 'Restaurante Playa Tajao', loc: 'Av. Callao Hondo, 11, 38588 San Miguel de Tajao', d: 'Pescados y mariscos frescos con vista al mar; también hacen buena paella. Ambiente relajado y precios asequibles para lo que ofrece.', q: 'Restaurante Playa Tajao San Miguel de Tajao Tenerife' },
              { n: 'Tajao Tabaibarril', loc: 'C. el Charco, 16, 38588 Tajao', d: 'Marisquería con mostrador de producto fresco: se elige el pescado o marisco al peso y te lo cocinan al momento. Muy recomendado por su frescura.', q: 'Tabaibarril Calle el Charco 16 Tajao Tenerife' }
            ]
          },
          {
            kind: 'note',
            t: 'Zona de «guachinches» (norte)',
            d: 'Los guachinches son generalmente viviendas donde se vendía el vino de cosecha propia y de paso se daba de comer a los compradores, y han acabado por convertirse en restaurantes. Los «de verdad» tendrán solo un par de platos, agua y vino y están todos en el norte de la isla, sobre todo en las zonas vinícolas de Tacoronte, El Sauzal, Tegueste, La Matanza, La Victoria de Acentejo, Santa Úrsula, La Orotava y Los Realejos. Suelen abrir solo unos meses al año (cuando hay vino de la cosecha) y unos pocos días a la semana, así que conviene llamar antes de ir. Al ser locales pequeños y de temporada, su dirección exacta puede cambiar de un año a otro; lo indicado abajo es la zona donde se ubican habitualmente.'
          },
          {
            kind: 'places',
            t: 'Guachinches',
            places: [
              { n: 'Casa Vidalina', loc: 'La Corujera, La Victoria de Acentejo', d: 'Guachinche tradicional, sencillo y con vino de la casa; buena opción siguiendo la ruta de carteles por La Victoria.', q: 'Casa Vidalina La Corujera La Victoria de Acentejo Tenerife' },
              { n: 'Guachinche Los Gómez', loc: 'La Orotava', d: 'Otro clásico de la ruta guachinchera, con la carta corta y contundente habitual del género.', q: 'Guachinche Los Gomez La Orotava Tenerife' },
              { n: 'Casa Lito', loc: 'Santa Úrsula', d: 'Guachinche con buena fama entre los locales, carnes y platos caseros de temporada.', q: 'Guachinche Casa Lito Santa Ursula Tenerife' },
              { n: 'Casa Goya', loc: 'La Matanza de Acentejo', d: 'Guachinche sencillo, de los que abren solo cuando hay vino nuevo.', q: 'Guachinche Casa Goya La Matanza de Acentejo Tenerife' },
              { n: 'Guachinche El Aguacatero (de Doña Chana)', loc: 'La Orotava (cerca de Av. de Mercedes Pinto de Armas / Cam. la Abejera)', d: 'Se come literalmente bajo un aguacatero enorme, de ahí el nombre. Pidan las papas «aguacatero» y la carne de cabra con mojo. Ambiente sencillo y familiar, abre normalmente de miércoles a domingo.', q: 'Guachinche El Aguacatero Dona Chana La Orotava Tenerife' },
              { n: 'Los 3 Dragos', loc: 'Ctra. General del Norte, 15, Guamasa, San Cristóbal de La Laguna (cerca del aeropuerto de Los Rodeos)', d: 'Más bien un bodegón con algo más de variedad que un guachinche clásico, pero igual de auténtico y barato. Muy recomendable el pulpo cocido, la carne con papas y la tarta de la abuela de postre. Suele llenarse, mejor ir pronto o reservar para grupos grandes.', q: 'Los 3 Dragos Guamasa La Laguna Tenerife' }
            ]
          },
          {
            kind: 'text',
            t: 'Alternativa',
            d: 'Otra opción es seguir los carteles que ponen guachinche por las carreteras en los pueblos de Santa Úrsula y La Victoria (improvisar, y cuanto más a mano estén escritos, mejor).'
          },
          {
            kind: 'places',
            t: 'Restaurantes zona norte',
            places: [
              { n: 'Los Pollos del Palmar (Restaurante El Palmar)', loc: 'Ctra. General del Sur, 135, 38489 El Palmar, Buenavista del Norte', d: 'Abierto desde los años 60, es LA referencia en Tenerife para el pollo a la brasa en parrilla de leña, acompañado de pan con ajo o chorizo y una salsa de azafrán que se ha hecho famosa. También es obligado probar su mousse de gofio. Sencillo, sin pretensiones, económico y siempre lleno los fines de semana. Buena parada si se va camino de Punta de Teno o Masca.', q: 'Restaurante El Palmar Buenavista del Norte Tenerife' },
              { n: 'Casa Tomás', loc: 'Tegueste', d: 'Se trata de un restaurante de carácter familiar fundado por Verísima García y Tomás Galván. Al crear este restaurante de comida típica Canaria, nunca pudieron imaginar su enorme éxito. Actualmente, viven volcados en su negocio. Ayudados por su hijo Víctor, el matrimonio regentan el restaurante, que es conocido incluso fuera de Canarias. Entre otros muchos platos típicos Canarios, destacan las costillas con papas, aunque el restaurante también está especializado en otros muchos platos típicos como carnes y pescados frescos del día.', q: 'Casa Tomas Tegueste Tenerife' },
              { n: 'El Calderito de la Abuela', loc: 'La Orotava', d: 'Cocina de productos frescos y sabor tradicional canario adaptada a nuestros tiempos y servida de forma divertida y dinámica. Vistas espectaculares al Valle de La Orotava, El Teide y el mar.', q: 'El Calderito de la Abuela La Orotava Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Zona Santa Cruz, La Laguna y alrededores',
            places: [
              { n: 'Arepas Asadas Naguara', loc: 'Pl. San Cristóbal, 23, 38204 La Laguna (también en La Cuesta y Santa Cruz)', d: 'Las mejores arepas de la isla, según fama popular: rellenos generosos y ambiente informal venezolano.', q: 'Arepas Asadas Naguara Plaza San Cristobal La Laguna Tenerife' },
              { n: 'Bodegón Campestre', loc: 'C. Bethencourt, 1, 38290 La Esperanza (San Cristóbal de La Laguna, de camino al Teide)', d: 'Abierto desde 1971, es toda una institución de la carne a la brasa canaria: churrasco, chuletones, morcilla y chistorra a la parrilla de leña, con raciones generosas. Suele estar muy concurrido, así que hay que armarse de paciencia o ir pronto.', q: 'Bodegon Campestre La Esperanza La Laguna Tenerife' },
              { n: 'Mercado de Nuestra Señora de África', loc: 'Av. San Sebastián, 15, 38005 Santa Cruz de Tenerife', d: 'Mercado tradicional donde comer productos frescos y tapear entre los puestos; un clásico imprescindible de la capital.', q: 'Mercado de Nuestra Senora de Africa Santa Cruz de Tenerife' },
              { n: 'La Garriga', loc: 'Centro de Santa Cruz de Tenerife', d: 'Bocadillos muy ricos en el centro de la ciudad, ideal para un almuerzo rápido de calidad.', q: 'La Garriga Santa Cruz de Tenerife' },
              { n: 'Tasca Casa Antonio', loc: 'Santa Cruz de Tenerife', d: 'Comida típica canaria en un ambiente de tasca de barrio, sin pretensiones.', q: 'Tasca Casa Antonio Santa Cruz de Tenerife' },
              { n: 'Taberna Ramón', loc: 'Rambla de Santa Cruz, 56, 38004 Santa Cruz de Tenerife', d: 'Una de las tabernas más populares y concurridas de la capital: cocina canaria y de mercado, buen jamón y quesos, gambas al ajillo… Casi siempre hay cola, así que lo mejor es llegar pronto o ir con paciencia. Relación calidad-precio muy buena.', q: 'Taberna Ramon Rambla de Santa Cruz 56 Santa Cruz de Tenerife' },
              { n: 'El Túnel', loc: 'C. José Benigno Ramos, 7, 38120 San Andrés (Santa Cruz de Tenerife)', d: 'Pequeño y humilde por fuera, especializado en pescado del día recién llegado de los barcos de San Andrés: viejas, sama, jurel… más camarones y lapas. Trato muy familiar; ideal para combinar con un baño en Las Teresitas, que está al lado.', q: 'Restaurante El Tunel San Andres Santa Cruz de Tenerife' }
            ]
          }
        ]
      },

      /* ---------------- 6. SENDEROS ---------------- */
      {
        id: 'senderos',
        nav: 'Senderos',
        title: 'A caminar. Senderos y caminatas',
        groups: [
          {
            kind: 'list',
            t: 'Rutas',
            places: [
              {
                n: 'Ascenso al Teide',
                loc: 'Parque Nacional del Teide',
                d: 'Lo ideal es hacer la Ruta Montaña Blanca-Pico Teide por sendero Nº7, aunque es una ruta muy dura. Lo ideal es subir por la mañana para llegar al refugio de Altavista (3.260 metros de altitud) por la tarde, pernoctar ahí y despertarse de madrugada para caminar el último tramo y ver el amanecer en el pico (3.718 metros).\nEl Refugio de Altavista reabrió el 20 de julio de 2026 tras una rehabilitación integral de cinco años (energía solar, nuevo sistema de depuración de aguas y capacidad para 49 montañeros). Las plazas se reservan por adelantado a través de la web oficial, con tarifas desde 29€ para residentes. Para acceder a la cima hace falta además el permiso gratuito del Parque Nacional, que conviene solicitar con varias semanas de antelación por la alta demanda; también existe la opción de la caminata nocturna para ver el amanecer antes de las 9h (permiso de 6 a 9h, con menos demanda) bajando después en teleférico, aunque es una ruta muy dura, más aún de noche y con frío.',
                q: 'Montana Blanca sendero 7 Parque Nacional del Teide Tenerife',
                links: [
                  { t: 'La ruta en Wikiloc', u: 'https://es.wikiloc.com/rutas-senderismo/ruta-montana-blanca-pico-teide-por-sendero-no7-4401786' },
                  { t: 'Información general (Volcano Teide)', u: 'https://www.volcanoteide.com/es' },
                  { t: 'Permiso de cumbre', u: 'https://www.reservasparquesnacionales.es/real/parquesnac/usu/html/detalle-actividad-oapn.aspx?cen=2&act=1' }
                ]
              },
              { n: 'Sendero en el Llano de Ucanca', loc: 'Parque Nacional del Teide', d: 'Si es nocturno se pueden ver bien las estrellas.', q: 'Llano de Ucanca Parque Nacional del Teide Tenerife' },
              { n: 'Barranco de Masca', loc: 'Masca, Buenavista del Norte', d: 'Bajar el barranco de Masca y vuelta en barco/kayak para ver delfines, ballenas y el acantilado de Los Gigantes.', q: 'Barranco de Masca Buenavista del Norte Tenerife' },
              { n: 'Las vueltas de Taganana', loc: 'Anaga, Santa Cruz de Tenerife', d: 'Sendero de las vueltas de Taganana en Anaga y llegar a la playa.', q: 'Sendero Las Vueltas de Taganana Anaga Tenerife' },
              { n: 'Punta de Teno', loc: 'Buenavista del Norte', d: 'Ir a la Punta de Teno y ver el atardecer o bañarse en los charcos naturales de la zona.', q: 'Punta de Teno Buenavista del Norte Tenerife' },
              { n: 'Parque Rural de Anaga', loc: 'Santa Cruz de Tenerife', d: 'En general cualquier sendero de la zona está bien, aunque si vas mal de tiempo en el centro de visitantes te pueden aconsejar. Una opción segura es hacer una ruta circular, merece la pena fijarse en la vegetación.', q: 'Parque Rural de Anaga centro de visitantes Cruz del Carmen Tenerife' },
              { n: 'Barranco del Infierno', loc: 'Adeje', d: 'Hace falta pedir un permiso y hay que pagar. No se puede entrar después de las 11am.', q: 'Barranco del Infierno Adeje Tenerife' },
              { n: 'Las Ventanas de Güímar', loc: 'Güímar', d: 'Sendero por las ventanas y galerías de agua del barranco.', q: 'Las Ventanas de Guimar Tenerife' },
              { n: 'Montaña Roja', loc: 'El Médano, Granadilla de Abona', d: 'Sendero de poca dificultad con unas vistas estupendas al Médano y a la Tejita.', q: 'Montana Roja El Medano Granadilla de Abona Tenerife' },
              { n: 'Sendero de los Sentidos', loc: 'Cruz del Carmen, Anaga', d: 'Fácil. Parte del Centro de Visitantes de Cruz del Carmen, en pleno Parque Rural de Anaga. Es un recorrido circular, corto (entre 340 metros y 1,3 km según la opción escogida) y muy sencillo, pensado para disfrutar del bosque de laurisilva a través del tacto, el olfato y el oído: hay paneles que invitan a tocar troncos, oler el ambiente húmedo del bosque y fijarse en los sonidos. Perfecta para ir con niños o personas con movilidad reducida (parte del trazado es accesible), y con dos miradores al final: el de Cruz del Carmen y el del Llano de los Loros.', q: 'Sendero de los Sentidos Cruz del Carmen Anaga Tenerife' },
              { n: 'Ruta de las Cuevas de Toledo (o del vidrio)', loc: 'Agua García, entre Tacoronte y El Sauzal', d: 'Fácil. En la zona de Agua García, entre Tacoronte y El Sauzal, otra zona de laurisilva bien conservada. Sendero sin apenas dificultad que pasa por las Cuevas de Toledo, antiguas canteras de las que se extraía vidrio volcánico, y por ejemplares centenarios de viñátigo. Se puede combinar con la zona recreativa de Las Calderetas, que tiene mesas, zona infantil y agua potable.', q: 'Cuevas de Toledo Agua Garcia Tacoronte Tenerife' }
            ]
          },
          {
            kind: 'note',
            t: 'Sobre el bosque de laurisilva',
            d: 'La laurisilva es un bosque subtropical húmedo, reliquia de la vegetación que cubría el sur de Europa hace millones de años y que en el continente desapareció con las glaciaciones. Sobrevive hoy en Canarias, Madeira y Azores gracias a la «lluvia horizontal»: la humedad que los alisios (vientos del norte) dejan al chocar con las medianías de las islas en forma de niebla y rocío. En Tenerife, el Parque Rural de Anaga concentra una de las masas de laurisilva mejor conservadas del mundo, con especies endémicas como el laurel, el viñátigo, el til o el brezo arbóreo, y por eso Anaga fue declarada Reserva de la Biosfera por la UNESCO. Otra zona de laurisilva importante, más pequeña, es la de Agua García, entre Tacoronte y El Sauzal, por donde discurre la ruta de las Cuevas de Toledo.'
          }
        ]
      },

      /* ---------------- 7. DEPORTE ---------------- */
      {
        id: 'deporte',
        nav: 'Deporte',
        title: 'Deporte y actividades varias',
        groups: [
          {
            kind: 'list',
            t: 'Actividades',
            places: [
              { n: 'Kayak en Los Gigantes', loc: 'Los Gigantes, Santiago del Teide', d: 'Salidas en kayak por el acantilado.', q: 'Los Gigantes Santiago del Teide Tenerife', links: [{ t: 'Tenoactivo', u: 'https://www.tenoactivo.com/actividades/' }] },
              { n: 'Parapente desde Izaña', loc: 'Izaña', d: 'Salto más grande de España en parapente. Se salta desde Izaña, a 2300 metros de la playa.', q: 'Izana Tenerife' },
              { n: 'Surf en El Socorro', loc: 'Los Realejos', d: 'Playa de referencia para el surf en el norte.', q: 'Playa El Socorro Los Realejos Tenerife' },
              { n: 'Windsurf y kitesurf en El Médano', loc: 'El Médano, Granadilla de Abona', d: 'La meca canaria del windsurf y el kitesurf, con varias escuelas.', q: 'El Medano Granadilla de Abona Tenerife' },
              { n: 'Parque de aventuras, paintball y karting', loc: 'La Esperanza, San Cristóbal de La Laguna', d: 'Varias actividades en la misma zona.', q: 'Parque de aventura La Esperanza Tenerife' },
              { n: 'Karting Club Tenerife', loc: 'Las Chafiras, San Miguel de Abona', d: 'Circuito de karts en el sur.', q: 'Karting Club Tenerife Las Chafiras Tenerife' },
              { n: 'Avistamiento de ballenas piloto', loc: 'Puerto Colón, Adeje', d: 'Muy recomendable, con salida en barco desde Puerto Colón, en Adeje. Hay colonias de ballenas piloto (calderones) residentes todo el año en la costa suroeste, además de delfines mulares y, con suerte, tortugas. Hay opciones de 2, 3 o hasta 5 horas, algunas con parada para el baño.', q: 'Puerto Colon Adeje Tenerife' }
            ]
          }
        ]
      },

      /* ---------------- 8. PUEBLOS, MIRADORES Y ATARDECERES ---------------- */
      {
        id: 'pueblos',
        nav: 'Pueblos y miradores',
        title: 'Pueblos, miradores y atardeceres',
        groups: [
          {
            kind: 'places',
            t: 'Algunas ciudades y pueblos que no te puedes perder',
            places: [
              { n: 'San Cristóbal de La Laguna', loc: 'Patrimonio de la Humanidad', d: 'Es una ciudad conocida por su ambiente cultural y universitario, por sus coloridas calles y su clima húmedo y frío. Merece la pena caminar sin rumbo y disfrutar de su misteriosa aura. Si te apetece conocer un poco de historia de la ciudad de una manera más interactiva, existe un juego online que te hará ver zonas muy interesantes de una manera amena.', q: 'San Cristobal de La Laguna Tenerife', links: [{ t: 'El tesoro de Pargo (juego)', u: 'https://tesoropargo.aytolalaguna.es/' }] },
              { n: 'El Médano', loc: 'Granadilla de Abona', d: 'Pueblo pesquero que ha ido cogiendo auge con los años. Tiene mucho encanto aunque el viento suele ser un invitado casi diario.', q: 'El Medano Granadilla de Abona Tenerife' },
              { n: 'La Orotava', loc: 'Valle de La Orotava', d: 'Es una histórica villa señorial de calles empedradas y empinadas, cuyo casco histórico fue declarado Conjunto Histórico-Artístico.', q: 'La Orotava Tenerife' },
              { n: 'Vilaflor', loc: 'Vilaflor de Chasna', d: 'Uno de los pueblos más altos de España. En su carretera se encuentra el pino más grande de Canarias. Se puede ver bajando el día que subes al Teide.', q: 'Vilaflor Tenerife' },
              { n: 'Puerto de la Cruz', loc: 'Norte de la isla', d: 'Allí encontrarás el Lago Martiánez, bien conocido por las fotos que aparecen en las postales de Tenerife.', q: 'Puerto de la Cruz Tenerife' },
              { n: 'San Andrés', loc: 'Santa Cruz de Tenerife', d: 'Cerca de la Playa de Las Teresitas. Es ideal para tomarse un helado de vuelta de la playa.', q: 'San Andres Santa Cruz de Tenerife' },
              { n: 'Santa Cruz de Tenerife', loc: 'Capital de la isla', d: 'Aunque está de espaldas al mar, hay cosas que ver que merecen la pena: el Auditorio de Calatrava; la calle Castillo para comprar algún souvenir; la reformada Plaza de España con los jardines verticales de Herzog; comer en el Mercado de Nuestra Señora de África; visitar el Museo de la Naturaleza y Arqueología, que se encuentra al lado de un edificio con una biblioteca muy bonita y salas de diferentes temáticas para investigar (TEA); bañarse en la Playa de las Teresitas y ver el mirador que se encuentra encima, son algunas de ellas.', q: 'Santa Cruz de Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Un día en La Gomera',
            intro: 'Estando en el sur, La Gomera es la mejor escapada de un día a otra isla: el puerto de Los Cristianos está a cinco minutos en coche y el ferry permite llevarse el coche, que es como mejor se aprovecha.',
            places: [
              { n: 'Valle Gran Rey', loc: 'La Gomera', d: 'Costa de ambiente muy hippy, en el extremo suroeste de la isla.', q: 'Valle Gran Rey La Gomera' },
              { n: 'Parque Nacional de Garajonay', loc: 'La Gomera', d: 'Merece una caminata aunque sea corta.', q: 'Parque Nacional de Garajonay La Gomera' },
              { n: 'Mirador de Los Roques', loc: 'La Gomera', d: 'Vistas de los roques volcánicos desde la carretera del parque.', q: 'Mirador de Los Roques Garajonay La Gomera' },
              { n: 'Restaurante Casa Efigenia La Montaña', loc: 'Las Hayas, La Gomera', d: 'Para comer. El potaje de berros es muy famoso y muy rico.', q: 'Casa Efigenia La Montana Las Hayas La Gomera' }
            ]
          },
          {
            kind: 'places',
            t: 'Para alegrar la vista. Miradores',
            places: [
              { n: 'Mirador de Chipeque', loc: 'Subiendo al Teide desde La Esperanza', d: 'Vistas espectaculares si está despejado.', q: 'Mirador de Chipeque La Esperanza Tenerife' },
              { n: 'Mirador de Humboldt', loc: 'La Orotava', d: 'Vistas del Teide y valle de la Orotava.', q: 'Mirador de Humboldt La Orotava Tenerife' },
              { n: 'Mirador del Inglés', loc: 'Anaga', d: 'Se ve todo el macizo de Anaga si está despejado.', q: 'Mirador del Ingles Anaga Tenerife' },
              { n: 'Mirador de la Garañona', loc: 'El Sauzal', d: 'Vistas de la costa desde el acantilado.', q: 'Mirador La Garanona El Sauzal Tenerife' },
              { n: 'Mirador de Masca', loc: 'Masca, Buenavista del Norte', d: 'Panorámica del barranco de Masca.', q: 'Mirador de Masca Buenavista del Norte Tenerife' }
            ]
          },
          {
            kind: 'places',
            id: 'atardeceres',
            t: 'Cuando Lorenzo se va. Atardeceres',
            places: [
              { n: 'Playa de Las Américas', loc: 'Arona', d: 'Con vistas a La Gomera. Si el día está claro se puede ver La Palma (a la derecha de La Gomera) y, en raras ocasiones, El Hierro (a la izquierda de La Gomera).', q: 'Playa de las Americas Arona Tenerife' },
              { n: 'El Teide', loc: 'Parque Nacional del Teide', d: 'Muy recomendable, así como el amanecer.', q: 'Parque Nacional del Teide Tenerife' },
              { n: 'Parque de los Lavaderos', loc: 'El Sauzal', d: 'Jardines en el acantilado con vistas al mar.', q: 'Parque de los Lavaderos El Sauzal Tenerife' },
              { n: 'Altos de Masca', loc: 'Buenavista del Norte', d: 'Atardecer desde lo alto del barranco.', q: 'Altos de Masca Buenavista del Norte Tenerife' },
              { n: 'Playa de la Arena y Los Gigantes', loc: 'Santiago del Teide', d: 'O en general la costa oeste de la isla.', q: 'Playa de la Arena Santiago del Teide Tenerife' }
            ]
          }
        ]
      },

      /* ---------------- 9. COMPRAS, NOCHE Y MISCELÁNEA ---------------- */
      {
        id: 'compras',
        nav: 'Compras y noche',
        title: 'Compras, noche y miscelánea',
        groups: [
          {
            kind: 'places',
            t: 'Toca irse de compras',
            places: [
              { n: 'Safari', loc: 'Las Américas, Arona', d: 'Centro comercial en Playa de las Américas.', q: 'Centro Comercial Safari Playa de las Americas Tenerife' },
              { n: 'Centro comercial Siam Mall', loc: 'Adeje', d: 'Un buen plan es pasar la mañana y parte de la tarde en el Siam Park y cenar en el centro comercial.', q: 'Siam Mall Adeje Tenerife' },
              { n: 'Centro de La Laguna', loc: 'San Cristóbal de La Laguna', d: 'Casco histórico con comercio de calle.', q: 'Centro historico La Laguna Tenerife' },
              { n: 'Calle Castillo', loc: 'Santa Cruz de Tenerife', d: 'La calle comercial principal de la capital.', q: 'Calle Castillo Santa Cruz de Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Acabar el día con sandungueo · Zona sur',
            places: [
              { n: 'Kendo Lounge Bar', loc: 'Las Américas, Arona', d: 'Local relativamente nuevo en Las Américas donde suele ir la gente local.', q: 'Kendo Lounge Bar Playa de las Americas Tenerife' },
              { n: 'San Telmo', loc: 'Las Américas, Arona', d: 'En esa zona encontrarás diversos locales para salir de fiesta (Casablanca, Punta Cana…).', q: 'San Telmo Playa de las Americas Tenerife' },
              { n: 'Monkey Beach', loc: 'Adeje', d: 'Ver el atardecer mientras estás de fiesta con un mojito. Hay fiesta también los domingos y el resto de días suelen ser temáticas.', q: 'Monkey Beach Club Costa Adeje Tenerife' },
              { n: 'Papagayo Beach Club', loc: 'Las Américas, Arona', d: 'Elegido mejor beach club de España en más de una ocasión.', q: 'Papagayo Beach Club Playa de las Americas Tenerife' },
              { n: 'Las Verónicas', loc: 'Las Américas, Arona', d: 'Zona de fiesta orientada al turismo low cost, con locales muy volcados en atraer al turista de paso. No es la mejor zona para salir si se busca buen ambiente; hay alternativas más recomendables en la propia Las Américas.', q: 'Las Veronicas Playa de las Americas Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Acabar el día con sandungueo · Zona norte',
            places: [
              { n: 'Calle de la Noria', loc: 'Santa Cruz de Tenerife', d: 'Encontrarás lugares para cenar y tomar algo. Además tienes cerca: Urban, Ático (hotel NH), Mojos y mojitos, Bulán…', q: 'Calle La Noria Santa Cruz de Tenerife' },
              { n: 'Avenida de Anaga', loc: 'Santa Cruz de Tenerife', d: 'Para tomarse unas cañas entre semana y disfrutar del clima estable de la isla.', q: 'Avenida de Anaga Santa Cruz de Tenerife' }
            ]
          },
          {
            kind: 'text',
            t: 'Alternativa',
            d: 'Aventurarse a buscar por fechas algunas fiestas de pueblo o romerías y probar.'
          },
          {
            kind: 'places',
            t: 'Miscelánea',
            places: [
              { n: 'Museo de la Ciencia y el Cosmos', loc: 'La Laguna', d: 'Museo de divulgación científica.', q: 'Museo de la Ciencia y el Cosmos La Laguna Tenerife' },
              { n: 'Castillo de San Miguel', loc: 'Aldea Blanca, San Miguel de Abona', d: 'Castillo con espectáculos medievales.', q: 'Castillo San Miguel Aldea Blanca Tenerife' },
              { n: 'Teatro Leal', loc: 'La Laguna', d: 'Teatro histórico de La Laguna.', q: 'Teatro Leal La Laguna Tenerife' },
              { n: 'Teatro Guimerá', loc: 'Santa Cruz de Tenerife', d: 'Teatro histórico de la capital.', q: 'Teatro Guimera Santa Cruz de Tenerife' },
              { n: 'Auditorio de Tenerife', loc: 'Santa Cruz de Tenerife', d: 'El auditorio de Calatrava, junto al mar.', q: 'Auditorio de Tenerife Santa Cruz de Tenerife' }
            ]
          },
          {
            kind: 'note',
            t: 'Tenerifelicidad',
            d: 'Esto es, grosso modo, lo que se puede hacer en la isla. Hay que intentar optimizar el tiempo teniendo en cuenta que la isla cambia drásticamente de una zona a otra. Hay que ir preparados para todo (calor, frío, lluvia, niebla, nieve…) y adaptar los planes del día a la zona y lugar donde se esté o si no moverse con un coche de alquiler, teniendo en cuenta que el norte de la isla es más verde y con nubes, que en La Laguna hace muuuucho frío y que en el sur hace mejor tiempo pero es más árido.\nEsperamos que disfruten de la tierra de los guanches.'
          }
        ]
      }
    ]
  },

  /* =========================================================
     ENGLISH
     ========================================================= */
  en: {
    htmlLang: 'en',
    meta: {
      title: 'Casa El Camisón · Guest guide · Playa de las Américas, Tenerife',
      description: 'Guide to El Camisón house, its surroundings and Tenerife: beaches, restaurants, hikes, viewpoints and everything you need for your stay.'
    },
    ui: {
      brand: 'Casa El Camisón',
      heroTitle: 'Casa El Camisón',
      heroSubtitle: 'Playa de las Américas · Tenerife',
      menu: 'Menu',
      closeMenu: 'Close menu',
      searchLabel: 'Search the guide',
      searchPlaceholder: 'Search beach, restaurant, trail…',
      searchClear: 'Clear search',
      searchResults: n => n === 1 ? '1 result' : n + ' results',
      searchNone: 'No results. Try another word.',
      directions: 'Directions',
      directionsAria: n => 'Directions to ' + n,
      openLink: 'Open link',
      langLabel: 'Language',
      print: 'Print guide',
      backToTop: 'Back to top',
      privateTitle: 'Access details',
      privateLocked: 'Exact address, Wi-Fi and phone numbers are protected with a PIN.',
      privatePublicArea: 'Residencial El Camisón, Playa de las Américas',
      privateNotice: 'Access details are shared with confirmed guests. If you already have your PIN, enter it to see them.',
      pinPrompt: 'Enter the guest PIN',
      pinPlaceholder: 'PIN',
      pinSubmit: 'Unlock',
      pinWrong: 'Wrong PIN. Please try again.',
      pinWorking: 'Checking…',
      pinLock: 'Hide again',
      pinUnlocked: 'Details unlocked',
      labelAddress: 'Exact address',
      labelWifi: 'Wi-Fi',
      labelNetwork: 'Network',
      labelPassword: 'Password',
      labelContact: 'Contact',
      actionCall: 'Call',
      actionWhatsapp: 'WhatsApp',
      actionCopyWifi: 'Copy password',
      actionCopied: 'Copied!',
      actionCopyFail: 'Could not copy',
      actionQr: 'Wi-Fi QR',
      qrTitle: 'Connect to the Wi-Fi',
      qrHelp: 'Scan the code with your phone camera to connect without typing the password.',
      close: 'Close',
      printNote: 'Guide to El Camisón house · Playa de las Américas, Tenerife',
      videoFallback: 'Your browser cannot play this video.',
      accessTitle: 'Getting in',
      privatePhotosTitle: 'Access photos',
      privatePhotosLoading: 'Decrypting the photos…',
      privatePhotosError: 'The photos could not be loaded.',
      photoHidden: 'Photo protected by the PIN',
      tabMore: 'More'
    },

    navExtra: [{ id: 'atardeceres', nav: 'Sunsets' }],

    sections: [
      /* ---------------- 1. HOME ---------------- */
      {
        id: 'inicio',
        nav: 'Home',
        title: 'Welcome',
        intro: 'Welcome to Casa El Camisón, a three-floor bungalow in a privileged area of Playa de las Américas, inside a gated community with a large swimming pool and a small one for communal use. This guide has everything about the house and our own favourite places in Tenerife, so you can make the most of the island from day one.',
        groups: [
          {
            kind: 'quick',
            t: 'Quick access',
            items: [
              { icon: 'wifi', t: 'Wi-Fi', d: 'Network and password (PIN required)', href: '#casa-privado' },
              { icon: 'phone', t: 'Contact', d: 'Phone numbers (PIN required)', href: '#casa-privado' },
              { icon: 'pin', t: 'Getting here', d: 'Address and access to the complex', href: '#casa-acceso' },
              { icon: 'rules', t: 'House rules', d: 'The basics', href: '#casa-normas' }
            ]
          }
        ]
      },

      /* ---------------- 2. THE HOUSE ---------------- */
      {
        id: 'casa',
        nav: 'The house',
        title: 'The house',
        groups: [
          {
            kind: 'private',
            t: 'Access details'
          },
          {
            kind: 'video',
            t: 'Arriving by car',
            d: 'The last few metres to the house: the approach road, the private car park barrier (it opens with the remote control) and the parking area.',
            src: 'media/llegada.mp4',
            poster: 'media/llegada-poster.jpg'
          },
          {
            kind: 'gallery',
            t: 'So you find everything on arrival',
            photos: [
              { f: 'images/casa-1-barrera.jpg', w: 1400, h: 645, c: "The barrier to the complex's private car park. It opens with the remote control." },
              { f: 'images/casa-2-aparcamiento.jpg', w: 1400, h: 645, c: 'The parking area. There are no assigned spaces: park wherever you like.' },
              { f: 'images/casa-3-puerta-peatonal.jpg', w: 1400, h: 645, c: 'The pedestrian gate into the complex.' },
              { f: 'images/paso-peatonal.jpg', w: 1076, h: 1917, c: 'The walkway between the blocks, once inside the complex.' }
            ]
          },
          {
            kind: 'gallery',
            t: 'The complex and its surroundings',
            photos: [
              { f: 'images/piscina-dia.jpg', w: 1076, h: 712, c: 'The large communal pool. Open until 9:00 PM.' },
              { f: 'images/piscina-tarde.jpg', w: 1076, h: 716, c: 'The same pool late in the afternoon.' },
              { f: 'images/parque-1.jpg', w: 1076, h: 806, c: 'Green space nearby.' },
              { f: 'images/parque-2.jpg', w: 1076, h: 701, c: 'Green space nearby.' }
            ]
          },
          {
            kind: 'info',
            t: 'The house and access',
            items: [
              {
                id: 'casa-descripcion',
                t: 'The house',
                d: 'It is a bungalow located in a privileged area of Playa de las Américas, inside a gated community (Residencial El Camisón) featuring a large swimming pool and a small one for communal use.'
              },
              {
                id: 'casa-acceso',
                t: 'How to access the complex',
                d: 'By car: Use the remote control to open a barrier that gives access to a private outdoor area reserved for owners.\nOn foot: You must unlock a pedestrian gate that grants access to the entire complex.\nKeys are handed over in person. There is no fixed check-in time; for check-out, simply leave the keys inside the house.'
              },
              {
                id: 'casa-distribucion',
                t: 'House layout',
                d: 'The house has 3 floors:\nGround Floor: Kitchen, living room, and bathroom. Two terraces.\nFirst Floor: Two bedrooms (one with a large double bed, one with a standard double bed) and a bathroom. One terrace.\nTop Floor: Attic with a single bed (no bathroom on this floor). Another terrace.\nThe entire house is available for use, but it is recommended to sleep on the first floor where the two main bedrooms are located.',
                photos: [
                  { f: 'images/recibidor.jpg', w: 883, h: 495, c: 'The hallway, as you come in.' },
                  { f: 'images/escalera.jpg', w: 884, h: 495, c: 'The stairs up to the bedrooms.' },
                  { f: 'images/dormitorio-principal.jpg', w: 1076, h: 716, c: 'The main bedroom, with a large double bed.' },
                  { f: 'images/dormitorio-individual.jpg', w: 1076, h: 806, c: 'The second bedroom on the first floor.' },
                  { f: 'images/buhardilla-cama.jpg', w: 884, h: 471, c: 'The attic room, with a single bed.' },
                  { f: 'images/terraza-mesa.jpg', w: 883, h: 496, c: 'The terrace with a table, for eating outside.' },
                  { f: 'images/terraza-vistas.jpg', w: 1075, h: 604, c: 'Another of the terraces.' },
                  { f: 'images/terraza-calle.jpg', w: 883, h: 495, c: 'The view from the terrace.' },
                  { f: 'images/buhardilla-terraza.jpg', w: 883, h: 495, c: 'The attic has a terrace of its own.' }
                ]
              },
              {
                id: 'casa-cocina',
                t: 'Kitchen',
                d: "It is fully equipped, including a dishwasher, oven, and microwave. Essentials like coffee, cooking oil, salt, and basic cooking items are provided so you don't have to buy everything on day one. There is also a washing machine, with detergent and fabric softener ready to use.\nThe kitchen curtains work with magnets, which is a little odd the first time: do not pull them, they come apart.",
                photos: [
                  { f: 'images/cocina-completa.jpg', w: 1006, h: 806, c: 'The kitchen, with a table to eat indoors.' }
                ]
              },
              {
                id: 'casa-ropa',
                t: 'Bedding & toiletries',
                d: 'Bed sheets, shampoo, soap, and towels are available for your convenience.\nIf you want to change the sheets, there is a spare set in each bedroom.',
                photos: [
                  { f: 'images/bano-principal.jpg', w: 1076, h: 806, c: 'One of the bathrooms.' },
                  { f: 'images/bano-ducha.jpg', w: 1076, h: 1436, c: 'The other bathroom, with a shower.' }
                ]
              },
              {
                id: 'casa-agua',
                t: 'Water',
                d: 'Tap water is not drinkable. Use bottled water for drinking and cooking; the Mercadona across the road sells it in large bottles.'
              },
              {
                id: 'casa-salon',
                t: 'The living room',
                d: 'The armchair reclines using a lever on its side. It is the most comfortable seat in the house by some distance.',
                photos: [
                  { f: 'images/salon.jpg', w: 1076, h: 806, c: 'The living room, on the ground floor.' },
                  { f: 'images/sillon-palanca.jpg', w: 720, h: 1600, c: 'The armchair lever is on the side, circled in green.' }
                ]
              },
              {
                id: 'casa-piscina',
                t: 'Pool, beach and cool boxes',
                d: "The complex pool is open until 9:00 PM. It opens with one of the keys on the keyring (which one is shown inside the PIN-protected block).\nOn the entrance terrace there are inflatable floats: they are not allowed in the pool, but they are great for the beach.\nIn the pantry there are two cool boxes, a large one with a smaller one inside it, plus shopping bags including insulated ones for frozen food.",
                photos: [
                  { f: 'images/terraza-entrada.jpg', w: 1076, h: 603, c: 'The entrance terrace: this is where the floats are.' },
                  { f: 'images/casa-5-despensa.jpg', w: 720, h: 1600, c: 'The pantry, with the washing machine and the cool boxes.' }
                ]
              },
              {
                id: 'casa-clima',
                t: 'Air conditioning & climate',
                d: "The first-floor bedrooms have ceiling/portable fans, and there is a portable AC unit ('pingüino') available if needed. Temperatures rarely get too high, so fans are usually enough to sleep comfortably. Water heating runs on gas."
              },
              {
                id: 'casa-seguridad',
                t: 'Security',
                d: 'The area is very safe, but it is recommended to close the living room blinds and kitchen windows at night and whenever you leave the house.'
              },
              {
                id: 'casa-aparcamiento',
                t: 'Parking',
                d: 'There is no assigned parking spot; parking is free within the gated private area accessible via the barrier.'
              },
              {
                id: 'casa-normas',
                t: 'House rules',
                d: 'Smoking and pets are strictly prohibited.'
              },
              {
                id: 'casa-basura',
                t: 'Trash & recycling',
                d: 'Trash should be disposed of in the public containers located outside the complex. Waste separation is not required, except for glass, which must be recycled separately.'
              }
            ]
          }
        ]
      },

      /* ---------------- 3. NEARBY SERVICES ---------------- */
      {
        id: 'servicios',
        nav: 'Nearby services',
        title: 'Useful information: nearby services',
        intro: 'Everything listed below is within walking distance of the house, on Avenida Antonio Domínguez itself or very close by.',
        groups: [
          {
            kind: 'places',
            t: 'Supermarket',
            places: [
              { n: 'Mercadona', loc: 'C.C. Mencey, C. Ramona Martin Artista, 13, 38650 Arona, Santa Cruz de Tenerife', d: 'Located right in front of the house, offering a wide selection of products.', q: 'Mercadona C.C. Mencey Ramona Martin Artista Arona Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Laundromat',
            places: [
              { n: 'Lavandería La Wash', loc: 'Av. Antonio Domínguez, 20, Local 4', d: 'A highly-rated self-service laundromat with card and QR code payment machines. Around €5 for a wash (detergent included) and €3.50 for a 15-minute dry. Open daily from 8:00 AM to 10:00 PM.', q: 'Lavanderia La Wash Avenida Antonio Dominguez 20 Playa de las Americas Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Healthcare',
            places: [
              { n: 'Hospital Universitario Hospiten Sur', loc: 'C. Siete Islas, 8, 38660 Arona, Santa Cruz de Tenerife', d: 'A private medical center established in 1984 in Arona, Tenerife. It offers 24-hour emergency care, hospitalization, and multiple medical specialties. It serves both residents and international tourists with a multilingual staff.', q: 'Hospiten Sur Calle Siete Islas 8 Arona Tenerife' },
              { n: 'Farmacia Playa de las Américas', loc: 'Av. Rafael Puig Lluvina, 1, Local 19', d: 'The go-to pharmacy in the area, with long hours (open until 10:00 PM) and English-speaking staff.', q: 'Farmacia Avenida Rafael Puig Lluvina 1 Playa de las Americas Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Banking / cash',
            places: [
              { n: 'Cajero CaixaBank', loc: 'Av. Rafael Puig Lluvina, 28, Local 7', d: '24/7 ATM with reduced transaction fees for foreign cards, highly rated.', q: 'CaixaBank cajero Avenida Rafael Puig Lluvina 28 Playa de las Americas Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Transportation',
            places: [
              { n: "Parada de guagua «El Camisón»", loc: 'Av. Antonio Domínguez (very close to the house)', d: 'TITSA bus stop connecting to Los Cristianos, Playa de las Américas, and the rest of the island.', q: 'Parada guagua El Camison Avenida Antonio Dominguez Playa de las Americas Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Beach',
            places: [
              { n: 'Playa de El Camisón and Playa de Las Vistas', loc: 'Playa de las Américas, Arona', d: 'The closest beaches, just a short walk away (see details in the Beaches section).', q: 'Playa de El Camison Playa de las Americas Arona Tenerife' }
            ]
          }
        ]
      },

      /* ---------------- 4. BEACHES ---------------- */
      {
        id: 'playas',
        nav: 'Beaches',
        title: 'Take a dip: beaches & natural pools',
        groups: [
          {
            kind: 'alert',
            t: 'Note on natural pools',
            d: 'Despite being beautiful spots, NEVER swim at El Tancón, Cueva la Vaca (both in Santiago del Teide), or Charco de la Laja (San Juan de la Rambla). They are extremely "Instagrammable" but highly dangerous, even if they appear calm.'
          },
          {
            kind: 'gallery',
            t: 'The nearest beach, ten minutes on foot',
            photos: [
              { f: 'images/playa-bano.jpg', w: 1075, h: 604, c: 'The beach, a short walk from the house.' },
              { f: 'images/playa-palmeras.jpg', w: 1076, h: 711, c: 'The seafront promenade, early in the day.' }
            ]
          },
          {
            kind: 'places',
            t: 'South area',
            places: [
              { n: 'Playa de las Vistas & Playa de El Camisón', loc: 'Las Américas, Arona', d: 'The two busiest urban beaches in the south, connected by a seaside promenade with golden sand. Ideal for families, with all amenities nearby.', q: 'Playa de las Vistas Arona Tenerife' },
              { n: 'Playa de El Médano', loc: 'El Médano, Granadilla de Abona', d: 'Black sand beach with almost guaranteed wind: the Canarian mecca for windsurfing and kitesurfing. Great atmosphere with several beginner schools.', q: 'Playa de El Medano Granadilla de Abona Tenerife' },
              { n: 'Playa de La Tejita & Playa Montaña Pelada', loc: 'Next to El Médano, Granadilla de Abona', d: "Wild and less crowded than El Médano's main beach, set against the backdrop of Montaña Roja. Be careful with the tides.", q: 'Playa de La Tejita Granadilla de Abona Tenerife' },
              { n: 'Playa de Diego Hernández', loc: 'Adeje', d: 'Semi-virgin beach between cliffs, reached via a 15-minute dirt and rock trail. Best visited at low tide and without rushing.', q: 'Playa de Diego Hernandez Adeje Tenerife' },
              { n: 'Playa de El Duque', loc: 'Costa Adeje, Adeje', d: 'The most elegant beach in the south, located next to five-star hotels. Fine sand, calm waters, and a sophisticated vibe.', q: 'Playa de El Duque Costa Adeje Tenerife' },
              { n: 'Playa Fañabé', loc: 'Costa Adeje, Adeje', d: 'Spacious and well-equipped, adjacent to El Duque. A great family option.', q: 'Playa Fanabe Costa Adeje Tenerife' },
              { n: 'Piscinas naturales de Alcalá', loc: 'Alcalá, Guía de Isora', d: 'Peaceful oceanfront natural pools with a local vibe and fewer tourists than other southern spots.', q: 'Piscinas naturales Alcala Guia de Isora Tenerife' },
              { n: 'Montaña Amarilla', loc: 'Costa del Silencio, Arona', d: 'A cove next to an old ochre-toned volcanic cone, featuring photogenic rock formations and decent snorkeling.', q: 'Montana Amarilla Costa del Silencio Arona Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Water parks',
            places: [
              { n: 'Siam Park', loc: 'Autopista del Sur TF-1, Exit 28, Costa Adeje', d: "Thai-themed water park, repeatedly voted the best in the world, featuring world-renowned slides like the Tower of Power. Highly recommended; if it's crowded and budget allows, the 'Fast Pass' saves a lot of queueing, though it can only be used once per ride.", q: 'Siam Park Costa Adeje Tenerife' },
              { n: 'Aqualand Costa Adeje', loc: 'Av. Austria, 15, 38660 Costa Adeje', d: 'A significantly cheaper alternative to Siam Park (tickets roughly €16–€36 depending on the date), with classic slides (Tsunami, Kamikaze, Tornado…) and its own dolphinarium. A solid option on a tighter budget or timeline.', q: 'Aqualand Costa Adeje Avenida Austria 15 Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'North area',
            places: [
              { n: 'Benijo', loc: 'Taganana, Anaga (Santa Cruz de Tenerife)', d: 'Black sand beach in the heart of Anaga Rural Park, featuring iconic volcanic sea stacks off the shore. Spectacular setting but dangerous currents — be extremely careful with the tide.', q: 'Playa de Benijo Taganana Anaga Tenerife' },
              { n: 'Almáciga & Taganana', loc: 'Anaga (Santa Cruz de Tenerife)', d: 'Close to Benijo, slightly easier to access and busier. Pairs well with a hiking route through Anaga.', q: 'Playa de Almaciga Taganana Anaga Tenerife' },
              { n: 'Los Patos (and its alternative, El Bollullo)', loc: 'Between La Orotava and Puerto de la Cruz', d: 'Los Patos has tricky foot access; El Bollullo, right next to it, is an easier alternative with black sand as well.', q: 'Playa El Bollullo La Orotava Tenerife' },
              { n: 'Lagos de Martiánez', loc: 'Puerto de la Cruz', d: 'A complex of saltwater swimming pools designed by artist César Manrique, a true island icon. Very touristy, but well worth the visit.', q: 'Lago Martianez Puerto de la Cruz Tenerife' },
              { n: 'Las Teresitas', loc: 'San Andrés, Santa Cruz de Tenerife', d: 'Artificial golden sand beach imported from the Sahara, a favorite among locals from the capital.', q: 'Playa de Las Teresitas San Andres Santa Cruz de Tenerife' },
              { n: 'Piscinas naturales de Garachico', loc: 'Garachico', d: 'Natural swimming pools carved into the lava flow from the 1706 volcanic eruption. Gorgeous and highly photogenic; when the sea is calm, swimming here is a delight.', q: 'El Caleton piscinas naturales Garachico Tenerife' }
            ]
          }
        ]
      },

      /* ---------------- 5. FOOD ---------------- */
      {
        id: 'comer',
        nav: 'Food',
        title: 'Food & drink',
        groups: [
          {
            kind: 'places',
            t: 'For breakfast / brunch',
            intro: 'Places mainly for breakfast or brunch.',
            places: [
              { n: 'Pistacho coffee brunch Tenerife sur', loc: 'Las Américas / Los Cristianos, Arona', d: 'Great for a peaceful breakfast or brunch before heading to the beach.', q: 'Pistacho coffee brunch Los Cristianos Arona Tenerife' },
              { n: 'Café Flashpoint', loc: 'Paseo Ntra. Sra. de las Mercedes de Roja, 34, 38612 El Médano', d: 'Located right on the oceanfront promenade with views of the beach and kitesurfers. The go-to breakfast spot in El Médano: Spanish omelets, scrambled eggs, coffee, and fresh juices in a relaxed, surfer environment.', q: 'Cafe Flashpoint El Medano Tenerife' },
              { n: 'Makika&Co', loc: 'La Laguna', d: 'A lovely breakfast spot; their croissants come highly recommended.', q: 'Makika and Co La Laguna Tenerife' },
              { n: "Confitería y café Taoro «Casa Egón»", loc: 'C. León, 5, 38300 La Orotava', d: 'A century-old bakery (since 1916) serving German-Canarian heritage recipes; ordering a barraquito (layered coffee) and puff pastry rosquetes is a must for breakfast or an afternoon snack. Right next door is the Victoria Garden (Jardín Victoria), also worth seeing.', q: 'Casa Egon Calle Leon 5 La Orotava Tenerife' },
              { n: 'Las Terrazas del Sauzal', loc: 'Pasaje Sierva de Dios, 9, 38360 El Sauzal', d: '10,000 m² of gardens in the heart of El Sauzal, overlooking Mount Teide and the coast. They serve an à la carte weekend brunch (including vegan options), ideal for a calm breakfast with scenic views before touring the north.', q: 'Las Terrazas del Sauzal El Sauzal Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'For lunch / dinner · South area',
            places: [
              { n: 'Tasca Iruña Tenerife', loc: 'Adeje', d: 'A charming beachfront spot serving delicious, high-quality food at affordable prices with attentive service.', q: 'Tasca Iruna Adeje Tenerife' },
              { n: 'qapaq', loc: 'Av. la Habana, 14, 38650 Los Cristianos (Arona)', d: 'Peruvian cuisine with Mediterranean touches, led by chef Rosa Lía Díaz. Ceviche, causa, and anticuchos are highly recommended; reservations advised.', q: 'Qapaq Avenida la Habana 14 Los Cristianos Tenerife' },
              { n: 'Mesón Castellano', loc: 'Av. Antonio Domínguez, Residencial El Camisón, 38660 Playa de las Américas (Arona)', d: 'A legendary classic restaurant on the island: meats, fish, and rice dishes in a traditional setting with a nice terrace. Located right below the house.', q: 'Meson Castellano Residencial El Camison Playa de las Americas Tenerife' },
              { n: 'Asador Goxoa', loc: 'Av. Antonio Domínguez Alfonso, 35-36, Residencial El Camisón, 38660 Playa de las Américas (Arona)', d: 'Same owners as Mesón Castellano, but with a more elevated gastronomic focus: wild fish and aged grilled meats with tasting menus. On the Michelin Guide radar.', q: 'Asador Goxoa Residencial El Camison Playa de las Americas Tenerife' },
              { n: 'El Cine', loc: 'C. Juan Bariajo, 8, 38650 Los Cristianos (near the harbor)', d: 'Fried and grilled fresh fish in a simple, no-frills setting near the Los Cristianos port. Extremely popular among locals for over 25 years; no reservations allowed, so expect a queue (especially on Sundays).', q: 'Restaurante El Cine Calle Juan Bariajo 8 Los Cristianos Tenerife' },
              { n: 'Pizzeria Oro di Napoli', loc: 'Las Américas, Arona', d: 'Top-rated on TripAdvisor; thin-crust Neapolitan pizza cooked in a wood-fired oven.', q: 'Pizzeria Oro di Napoli Playa de las Americas Arona Tenerife' },
              { n: 'Pizzeria Pizza e pasta', loc: 'Las Américas, Arona', d: 'Another great local Italian pizzeria — simple and excellent value for money.', q: 'Pizzeria Pizza e Pasta Playa de las Americas Arona Tenerife' },
              { n: 'La Pepa food market', loc: 'Av. San Francisco, 6, C.C. Pasarela, 38650 Los Cristianos (Arona)', d: "A food hall with various food stalls (Asian, Mexican, vegan, tapas…), an outdoor terrace, and a kids' play area. Great plan for groups or families.", q: 'La Pepa Food Market Los Cristianos Arona Tenerife' },
              { n: 'Habibi', loc: 'C.C. San Telmo, Av. la Habana, 11B, 38650 Los Cristianos (Arona)', d: 'A very popular Lebanese restaurant with ocean views. Great mezze and lamb; reservations recommended during high season.', q: 'Habibi restaurante San Telmo Los Cristianos Tenerife' },
              { n: 'Restaurante Otelo', loc: 'Calle de los Molinos, 44, 38670 Adeje (Barranco del Infierno entrance)', d: 'Serving famous garlic chicken (pollo al ajillo or spicy Adeje chicken) for over 30 years, with stunning views of the gorge from the terrace. Simple, hearty, and popular among locals and tourists alike; they also serve conejo al salmorejo (marinated rabbit).', q: 'Restaurante Otelo Calle de los Molinos 44 Adeje Tenerife' },
              { n: 'Restaurante Playa Tajao', loc: 'Av. Callao Hondo, 11, 38588 San Miguel de Tajao', d: 'Fresh fish and seafood overlooking the sea; also makes great paella. Relaxed atmosphere and affordable pricing.', q: 'Restaurante Playa Tajao San Miguel de Tajao Tenerife' },
              { n: 'Tajao Tabaibarril', loc: 'C. el Charco, 16, 38588 Tajao', d: 'Seafood restaurant with a fresh counter display: choose your fish/seafood by weight and it is cooked to order on the spot. Highly recommended for freshness.', q: 'Tabaibarril Calle el Charco 16 Tajao Tenerife' }
            ]
          },
          {
            kind: 'note',
            t: "The 'guachinches' zone (north)",
            d: "Guachinches were originally private homes where vineyard owners sold their homemade wine and offered homemade food to buyers. Over time, they evolved into traditional rustic eateries. 'Authentic' guachinches usually serve only a couple of dishes alongside local wine and water, and are found in the north of the island (especially Tacoronte, El Sauzal, Tegueste, La Matanza, La Victoria de Acentejo, Santa Úrsula, La Orotava, and Los Realejos). They open mainly when new wine is available, so calling ahead is wise. As they are small, seasonal places, the exact address can change from year to year; what is listed below is the area where they are usually found."
          },
          {
            kind: 'places',
            t: 'Guachinches',
            places: [
              { n: 'Casa Vidalina', loc: 'La Corujera, La Victoria de Acentejo', d: 'Traditional, simple guachinche with house wine; a great stop along the signposted route in La Victoria.', q: 'Casa Vidalina La Corujera La Victoria de Acentejo Tenerife' },
              { n: 'Guachinche Los Gómez', loc: 'La Orotava', d: 'Another classic on the guachinche trail, featuring a short, hearty menu.', q: 'Guachinche Los Gomez La Orotava Tenerife' },
              { n: 'Casa Lito', loc: 'Santa Úrsula', d: 'Well-regarded among locals for grilled meats and seasonal home-cooked dishes.', q: 'Guachinche Casa Lito Santa Ursula Tenerife' },
              { n: 'Casa Goya', loc: 'La Matanza de Acentejo', d: 'Simple, authentic guachinche that opens only when new wine is ready.', q: 'Guachinche Casa Goya La Matanza de Acentejo Tenerife' },
              { n: 'Guachinche El Aguacatero (de Doña Chana)', loc: 'La Orotava (near Av. de Mercedes Pinto de Armas / Cam. la Abejera)', d: "You literally dine under a massive avocado tree. Order the papas 'aguacatero' and goat meat with mojo sauce (carne de cabra). Warm family atmosphere, usually open Wednesday to Sunday.", q: 'Guachinche El Aguacatero Dona Chana La Orotava Tenerife' },
              { n: 'Los 3 Dragos', loc: 'Ctra. General del Norte, 15, Guamasa, San Cristóbal de La Laguna (near Los Rodeos airport)', d: "More of a bodegón with a bit more variety than a strict classic guachinche, but just as authentic and affordable. Highly recommend the boiled octopus (pulpo cocido), meat with potatoes (carne con papas), and grandmother's cake (tarta de la abuela) for dessert. Fills up quickly.", q: 'Los 3 Dragos Guamasa La Laguna Tenerife' }
            ]
          },
          {
            kind: 'text',
            t: 'Alternative',
            d: "Follow hand-written signs that say 'Guachinche' along the roads in Santa Úrsula and La Victoria (improvise — the more hand-drawn the sign, the better the food!)."
          },
          {
            kind: 'places',
            t: 'Northern restaurants',
            places: [
              { n: 'Los Pollos del Palmar (Restaurante El Palmar)', loc: 'Ctra. General del Sur, 135, 38489 El Palmar, Buenavista del Norte', d: "Open since the 1960s, this is THE landmark in Tenerife for wood-grilled roast chicken, served with garlic or chorizo bread and a famous saffron sauce. Don't miss the gofio mousse. Simple, unpretentious, inexpensive, and packed on weekends. A great stop en route to Punta de Teno or Masca.", q: 'Restaurante El Palmar Buenavista del Norte Tenerife' },
              { n: 'Casa Tomás', loc: 'Tegueste', d: 'A family-run institution founded by Verísima García and Tomás Galván. Famous across the archipelago, their standout signature dish is pork ribs with potatoes and corn on the cob (costillas con papas y piña), alongside fresh meats and daily fish.', q: 'Casa Tomas Tegueste Tenerife' },
              { n: 'El Calderito de la Abuela', loc: 'La Orotava', d: 'Traditional Canarian flavors and fresh ingredients with a modern, dynamic twist. Features breathtaking views of the La Orotava Valley, Mount Teide, and the ocean.', q: 'El Calderito de la Abuela La Orotava Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Santa Cruz, La Laguna & surroundings',
            places: [
              { n: 'Arepas Asadas Naguara', loc: 'Pl. San Cristóbal, 23, 38204 La Laguna (also in La Cuesta and Santa Cruz)', d: 'Widely considered to have the best Venezuelan arepas on the island, with generous fillings and a casual vibe.', q: 'Arepas Asadas Naguara Plaza San Cristobal La Laguna Tenerife' },
              { n: 'Bodegón Campestre', loc: 'C. Bethencourt, 1, 38290 La Esperanza (San Cristóbal de La Laguna, en route to Teide)', d: 'Open since 1971, a true benchmark for Canarian grilled meats: wood-fired steaks, ribs, blood sausage (morcilla), and spicy sausage (chistorra), served in large portions. Very popular.', q: 'Bodegon Campestre La Esperanza La Laguna Tenerife' },
              { n: 'Mercado de Nuestra Señora de África', loc: 'Av. San Sebastián, 15, 38005 Santa Cruz de Tenerife', d: 'A historic municipal market where you can buy fresh produce and eat tapas among the market stalls. An essential capital city classic.', q: 'Mercado de Nuestra Senora de Africa Santa Cruz de Tenerife' },
              { n: 'La Garriga', loc: 'Downtown Santa Cruz de Tenerife', d: 'Famous local sandwich shop in the city center, perfect for a quick, high-quality bite.', q: 'La Garriga Santa Cruz de Tenerife' },
              { n: 'Tasca Casa Antonio', loc: 'Santa Cruz de Tenerife', d: 'Typical local Canarian dishes in an unpretentious neighborhood tavern setting.', q: 'Tasca Casa Antonio Santa Cruz de Tenerife' },
              { n: 'Taberna Ramón', loc: 'Rambla de Santa Cruz, 56, 38004 Santa Cruz de Tenerife', d: 'One of the most popular taverns in Santa Cruz: market-fresh Canarian cuisine, cured ham, local cheeses, and garlic prawns (gambas al ajillo). Almost always has a line. Excellent value for money.', q: 'Taberna Ramon Rambla de Santa Cruz 56 Santa Cruz de Tenerife' },
              { n: 'El Túnel', loc: 'C. José Benigno Ramos, 7, 38120 San Andrés (Santa Cruz de Tenerife)', d: 'Small and humble from the outside, specializing in daily catches straight off the boats in San Andrés (viejas, sama, jurel, plus fresh shrimp and limpets). Friendly family atmosphere; ideal after Las Teresitas beach.', q: 'Restaurante El Tunel San Andres Santa Cruz de Tenerife' }
            ]
          }
        ]
      },

      /* ---------------- 6. HIKES ---------------- */
      {
        id: 'senderos',
        nav: 'Hikes',
        title: 'Get walking: hikes & trails',
        groups: [
          {
            kind: 'list',
            t: 'Routes',
            places: [
              {
                n: 'Mount Teide summit climb',
                loc: 'Teide National Park',
                d: 'A strenuous hike (Ruta Montaña Blanca-Pico Teide via Trail No. 7). Recommended itinerary: Start in the morning, reach Altavista Refuge (3,260 m) in the afternoon to overnight, then wake up before dawn to complete the final stretch and watch the sunrise from the summit (3,718 m).\nRefugio de Altavista reopened in July 2026 after a five-year overhaul (solar energy, new water treatment, 49-bed capacity). Reservations must be booked ahead via the official website (from €29 for residents). Accessing the peak requires a free permit from the National Park. Alternatively, do a night climb to reach the peak before 9:00 AM (permit required for 6–9 AM slots) and take the cable car down.',
                q: 'Montana Blanca sendero 7 Parque Nacional del Teide Tenerife',
                links: [
                  { t: 'The route on Wikiloc', u: 'https://es.wikiloc.com/rutas-senderismo/ruta-montana-blanca-pico-teide-por-sendero-no7-4401786' },
                  { t: 'General information (Volcano Teide)', u: 'https://www.volcanoteide.com/es' },
                  { t: 'Summit permit', u: 'https://www.reservasparquesnacionales.es/real/parquesnac/usu/html/detalle-actividad-oapn.aspx?cen=2&act=1' }
                ]
              },
              { n: 'Llano de Ucanca trail', loc: 'Teide National Park', d: 'Exceptional stargazing if hiked at night.', q: 'Llano de Ucanca Parque Nacional del Teide Tenerife' },
              { n: 'Masca Gorge (Barranco de Masca)', loc: 'Masca, Buenavista del Norte', d: 'Descend the canyon and return by boat/kayak while spotting dolphins, whales, and the Los Gigantes cliffs.', q: 'Barranco de Masca Buenavista del Norte Tenerife' },
              { n: 'Las Vueltas de Taganana', loc: 'Anaga, Santa Cruz de Tenerife', d: 'Hike through the ancient forest down to the beach.', q: 'Sendero Las Vueltas de Taganana Anaga Tenerife' },
              { n: 'Punta de Teno', loc: 'Buenavista del Norte', d: 'Perfect spot to watch the sunset or swim in the natural tide pools.', q: 'Punta de Teno Buenavista del Norte Tenerife' },
              { n: 'Anaga Rural Park', loc: 'Santa Cruz de Tenerife', d: 'Almost any trail here is worthwhile. If short on time, ask at the visitor center; circular trails are great for observing the ancient lush vegetation.', q: 'Parque Rural de Anaga centro de visitantes Cruz del Carmen Tenerife' },
              { n: 'Barranco del Infierno', loc: 'Adeje', d: 'Requires a paid ticket and reservation. Entry after 11:00 AM is not allowed.', q: 'Barranco del Infierno Adeje Tenerife' },
              { n: 'Las Ventanas de Güímar', loc: 'Güímar', d: 'Dramatic trail along cliffside water tunnels.', q: 'Las Ventanas de Guimar Tenerife' },
              { n: 'Montaña Roja', loc: 'El Médano, Granadilla de Abona', d: 'Low-difficulty hike with incredible views of El Médano and La Tejita.', q: 'Montana Roja El Medano Granadilla de Abona Tenerife' },
              { n: 'Path of the Senses (Sendero de los Sentidos)', loc: 'Cruz del Carmen, Anaga', d: 'Easy. Starts at the Cruz del Carmen Visitor Center. Short circular options (340 m to 1.3 km) designed to engage senses in the laurel forest with tactile, olfactory, and auditory stations. Partially wheelchair/stroller accessible.', q: 'Sendero de los Sentidos Cruz del Carmen Anaga Tenerife' },
              { n: 'Cuevas de Toledo trail (Agua García)', loc: 'Agua García, between Tacoronte and El Sauzal', d: 'Easy. Located between Tacoronte and El Sauzal in a well-preserved laurel forest. An easy path passing old volcanic glass quarries and ancient viñátigo trees. Can be combined with the Las Calderetas recreational park.', q: 'Cuevas de Toledo Agua Garcia Tacoronte Tenerife' }
            ]
          },
          {
            kind: 'note',
            t: 'About the laurel forest (laurisilva)',
            d: "The laurisilva is a subtropical cloud forest, a living fossil from millions of years ago that once covered southern Europe before disappearing during ice ages. It survives today in the Canaries, Madeira, and the Azores thanks to 'horizontal rain' — moisture brought by trade winds hitting the island mountains. Anaga Rural Park holds one of the best-preserved laurel forests globally (a UNESCO Biosphere Reserve)."
          }
        ]
      },

      /* ---------------- 7. SPORTS ---------------- */
      {
        id: 'deporte',
        nav: 'Sports',
        title: 'Sports & activities',
        groups: [
          {
            kind: 'list',
            t: 'Activities',
            places: [
              { n: 'Kayaking in Los Gigantes', loc: 'Los Gigantes, Santiago del Teide', d: 'Sea kayaking along the cliffs.', q: 'Los Gigantes Santiago del Teide Tenerife', links: [{ t: 'Tenoactivo', u: 'https://www.tenoactivo.com/actividades/' }] },
              { n: 'Tandem paragliding from Izaña', loc: 'Izaña', d: 'Jump from Izaña (2,300 meters high) all the way down to the ocean beach.', q: 'Izana Tenerife' },
              { n: 'Surfing at El Socorro', loc: 'Los Realejos', d: 'The reference surf beach in the north.', q: 'Playa El Socorro Los Realejos Tenerife' },
              { n: 'Windsurfing & kitesurfing in El Médano', loc: 'El Médano, Granadilla de Abona', d: 'The Canarian mecca for windsurfing and kitesurfing, with several schools.', q: 'El Medano Granadilla de Abona Tenerife' },
              { n: 'Adventure park, paintball & go-karting', loc: 'La Esperanza, San Cristóbal de La Laguna', d: 'Several activities in the same area.', q: 'Parque de aventura La Esperanza Tenerife' },
              { n: 'Karting Club Tenerife', loc: 'Las Chafiras, San Miguel de Abona', d: 'Go-kart circuit in the south.', q: 'Karting Club Tenerife Las Chafiras Tenerife' },
              { n: 'Whale watching', loc: 'Puerto Colón, Adeje', d: 'Departing from Puerto Colón in Adeje. Resident pilot whales and bottlenose dolphins live off the southwest coast year-round. Tours range from 2 to 5 hours, often including a swimming stop.', q: 'Puerto Colon Adeje Tenerife' }
            ]
          }
        ]
      },

      /* ---------------- 8. TOWNS, VIEWPOINTS & SUNSETS ---------------- */
      {
        id: 'pueblos',
        nav: 'Towns & viewpoints',
        title: 'Towns, viewpoints & sunsets',
        groups: [
          {
            kind: 'places',
            t: 'Towns & cities you cannot miss',
            places: [
              { n: 'San Cristóbal de La Laguna', loc: 'UNESCO World Heritage Site', d: 'Known for its university vibe, colorful colonial streets, and cool, humid climate. Stroll around and enjoy its charm. If you fancy discovering some of the city\u2019s history in a more interactive way, there is an online game that takes you through its most interesting corners.', q: 'San Cristobal de La Laguna Tenerife', links: [{ t: 'El tesoro de Pargo (game)', u: 'https://tesoropargo.aytolalaguna.es/' }] },
              { n: 'El Médano', loc: 'Granadilla de Abona', d: 'A laid-back coastal town popular with surfers and locals. Charming, though often windy.', q: 'El Medano Granadilla de Abona Tenerife' },
              { n: 'La Orotava', loc: 'La Orotava Valley', d: 'Historic aristocratic town with steep cobblestone streets and historic architecture.', q: 'La Orotava Tenerife' },
              { n: 'Vilaflor', loc: 'Vilaflor de Chasna', d: "One of the highest villages in Spain. Home to the island's largest Canary pine tree (Pino Gordo), accessible along the mountain road to Mt. Teide.", q: 'Vilaflor Tenerife' },
              { n: 'Puerto de la Cruz', loc: 'North of the island', d: 'Historic northern resort city featuring Lago Martiánez.', q: 'Puerto de la Cruz Tenerife' },
              { n: 'San Andrés', loc: 'Santa Cruz de Tenerife', d: 'Coastal village next to Las Teresitas beach — ideal for an ice cream after the beach.', q: 'San Andres Santa Cruz de Tenerife' },
              { n: 'Santa Cruz de Tenerife', loc: 'Island capital', d: "Capital city with highlights including Calatrava's Auditorio de Tenerife, Calle Castillo (shopping), Plaza de España with vertical gardens, dining at Mercado de Nuestra Señora de África, TEA Museum, and Las Teresitas beach.", q: 'Santa Cruz de Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'A day on La Gomera',
            intro: 'Staying in the south, La Gomera is the best day trip to another island: the port of Los Cristianos is five minutes away by car and the ferry takes vehicles, which is by far the best way to do it.',
            places: [
              { n: 'Valle Gran Rey', loc: 'La Gomera', d: 'A relaxed, hippyish stretch of coast at the south-western tip of the island.', q: 'Valle Gran Rey La Gomera' },
              { n: 'Parque Nacional de Garajonay', loc: 'La Gomera', d: 'Worth a walk even if it is a short one.', q: 'Parque Nacional de Garajonay La Gomera' },
              { n: 'Mirador de Los Roques', loc: 'La Gomera', d: 'Views of the volcanic rock formations from the park road.', q: 'Mirador de Los Roques Garajonay La Gomera' },
              { n: 'Restaurante Casa Efigenia La Montaña', loc: 'Las Hayas, La Gomera', d: 'For lunch. The watercress stew (potaje de berros) is famous and excellent.', q: 'Casa Efigenia La Montana Las Hayas La Gomera' }
            ]
          },
          {
            kind: 'places',
            t: 'Scenic viewpoints (miradores)',
            places: [
              { n: 'Mirador de Chipeque', loc: 'On the Esperanza road up to Mt. Teide', d: 'Spectacular sea-of-clouds views.', q: 'Mirador de Chipeque La Esperanza Tenerife' },
              { n: 'Mirador de Humboldt', loc: 'La Orotava', d: 'Overlooking Mt. Teide and the La Orotava Valley.', q: 'Mirador de Humboldt La Orotava Tenerife' },
              { n: 'Mirador del Inglés', loc: 'Anaga', d: 'Panoramic view of the Anaga massif.', q: 'Mirador del Ingles Anaga Tenerife' },
              { n: 'Mirador de la Garañona', loc: 'El Sauzal', d: 'Coastal cliff views in El Sauzal.', q: 'Mirador La Garanona El Sauzal Tenerife' },
              { n: 'Mirador de Masca', loc: 'Masca, Buenavista del Norte', d: 'Dramatic mountain gorge panorama.', q: 'Mirador de Masca Buenavista del Norte Tenerife' }
            ]
          },
          {
            kind: 'places',
            id: 'atardeceres',
            t: 'Sunset spots',
            places: [
              { n: 'Playa de Las Américas', loc: 'Arona', d: 'Facing La Gomera island (on clear days you can spot La Palma and occasionally El Hierro).', q: 'Playa de las Americas Arona Tenerife' },
              { n: 'Mount Teide', loc: 'Teide National Park', d: 'Breathtaking for both sunset and sunrise.', q: 'Parque Nacional del Teide Tenerife' },
              { n: 'Parque de los Lavaderos', loc: 'El Sauzal', d: 'Clifftop garden terrace.', q: 'Parque de los Lavaderos El Sauzal Tenerife' },
              { n: 'Altos de Masca', loc: 'Buenavista del Norte', d: 'High elevation ridge over Masca.', q: 'Altos de Masca Buenavista del Norte Tenerife' },
              { n: 'Playa de la Arena / Los Gigantes', loc: 'Santiago del Teide', d: 'West coast sunsets over the cliffs.', q: 'Playa de la Arena Santiago del Teide Tenerife' }
            ]
          }
        ]
      },

      /* ---------------- 9. SHOPPING & NIGHTLIFE ---------------- */
      {
        id: 'compras',
        nav: 'Shopping & nightlife',
        title: 'Shopping, nightlife & miscellaneous',
        groups: [
          {
            kind: 'places',
            t: 'Shopping spots',
            places: [
              { n: 'Safari', loc: 'Las Américas, Arona', d: 'Shopping center in Playa de las Américas.', q: 'Centro Comercial Safari Playa de las Americas Tenerife' },
              { n: 'Siam Mall', loc: 'Adeje', d: 'Great plan: water park during the day, dinner/shopping at Siam Mall at night.', q: 'Siam Mall Adeje Tenerife' },
              { n: 'La Laguna historic center', loc: 'San Cristóbal de La Laguna', d: 'Historic old town with street shopping.', q: 'Centro historico La Laguna Tenerife' },
              { n: 'Calle Castillo', loc: 'Santa Cruz de Tenerife', d: "The capital's main shopping street.", q: 'Calle Castillo Santa Cruz de Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Nightlife & bars · South area',
            places: [
              { n: 'Kendo Lounge Bar', loc: 'Las Américas, Arona', d: 'Popular local hangout in Las Américas.', q: 'Kendo Lounge Bar Playa de las Americas Tenerife' },
              { n: 'San Telmo', loc: 'Las Américas, Arona', d: 'Strip of bars and clubs (Casablanca, Punta Cana, etc.).', q: 'San Telmo Playa de las Americas Tenerife' },
              { n: 'Monkey Beach', loc: 'Adeje', d: 'Sunset drinks, mojitos, and beach parties (themed days and Sunday parties).', q: 'Monkey Beach Club Costa Adeje Tenerife' },
              { n: 'Papagayo Beach Club', loc: 'Las Américas, Arona', d: 'Multi-award-winning beach club.', q: 'Papagayo Beach Club Playa de las Americas Tenerife' },
              { n: 'Las Verónicas', loc: 'Las Américas, Arona', d: 'Low-cost tourist nightlife strip; not recommended if looking for a quality local atmosphere.', q: 'Las Veronicas Playa de las Americas Tenerife' }
            ]
          },
          {
            kind: 'places',
            t: 'Nightlife & bars · North area',
            places: [
              { n: 'Calle de la Noria', loc: 'Santa Cruz de Tenerife', d: 'Great street for outdoor dining and drinks (Urban, Ático at NH Hotel, Mojos y Mojitos, Bulán).', q: 'Calle La Noria Santa Cruz de Tenerife' },
              { n: 'Avenida de Anaga', loc: 'Santa Cruz de Tenerife', d: 'Popular seaside boulevard for casual evening drinks.', q: 'Avenida de Anaga Santa Cruz de Tenerife' }
            ]
          },
          {
            kind: 'text',
            t: 'Alternative',
            d: 'Look up dates for village festivals or romerías and give them a try.'
          },
          {
            kind: 'places',
            t: 'Miscellaneous',
            places: [
              { n: 'Museum of Science and the Cosmos', loc: 'La Laguna', d: 'Science outreach museum.', q: 'Museo de la Ciencia y el Cosmos La Laguna Tenerife' },
              { n: 'San Miguel Castle', loc: 'Aldea Blanca, San Miguel de Abona', d: 'Castle with medieval shows.', q: 'Castillo San Miguel Aldea Blanca Tenerife' },
              { n: 'Teatro Leal', loc: 'La Laguna', d: "La Laguna's historic theatre.", q: 'Teatro Leal La Laguna Tenerife' },
              { n: 'Teatro Guimerá', loc: 'Santa Cruz de Tenerife', d: "The capital's historic theatre.", q: 'Teatro Guimera Santa Cruz de Tenerife' },
              { n: 'Auditorio de Tenerife', loc: 'Santa Cruz de Tenerife', d: "Calatrava's auditorium, right by the sea.", q: 'Auditorio de Tenerife Santa Cruz de Tenerife' }
            ]
          },
          {
            kind: 'note',
            t: "Tenerifelicidad ('Tenerife happiness')",
            d: 'This is, broadly speaking, everything you can do on the island. Try to optimize your time keeping in mind that the weather and landscape change drastically from one area to another. Be prepared for all weather conditions (heat, cold, rain, fog, snow) and adapt daily plans according to location. Having a rental car helps immensely: remember the north is greener and cloudier, La Laguna gets quite cold, and the south is drier, sunnier, and warmer.\nWe hope you enjoy the land of the Guanches!'
          }
        ]
      }
    ]
  }
};
