/* ============================================================
   CEAUTOS · DATOS DEL SITIO
   ------------------------------------------------------------
   Este es el ÚNICO archivo que hay que editar para cambiar
   teléfono, servicios, productos del catálogo y marcas.
   Guarda el archivo y recarga la página para ver los cambios.
   Para que Google también los lea, corre después:
   node tools/generar.mjs
   ============================================================ */

const NEGOCIO = {
  nombre: "CEAUTOS",
  dominio: "",                        // ej: "https://www.ceautos.com" (sin barra al final)
  lema: "Auto Total Shop",
  whatsapp: "573150668425",          // con indicativo de país, sin + ni espacios
  telefonoVisible: "315 066 8425",
  direccion: "Transversal 24A #39C - 46",
  barrio: "Barrio El Emporio",
  ciudad: "Villavicencio, Meta",
  horario: "Lun a Vie 8:30 a.m. – 6:00 p.m. · Sáb 8:30 a.m. – 2:00 p.m.",
  // el mismo horario para Google (24 horas); si cambias uno, cambia el otro
  horarioGoogle: [
    { dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], abre: "08:30", cierra: "18:00" },
    { dias: ["Saturday"], abre: "08:30", cierra: "14:00" },
  ],
  perfilGoogle: "https://share.google/6zal4yj1iNcCewIRy",
  mapaBusqueda: "CEAUTOS S.A.S pintura y detallado automotriz, Transversal 24A #39C-46, Villavicencio",
  redes: {
    instagram: "https://www.instagram.com/ceautosautomotriz",
    tiktok: "https://www.tiktok.com/@ceautosautomotriz",
    facebook: "https://www.facebook.com/ceautosautomotriz",
  },
};

/* ------------------------------------------------------------
   SERVICIOS
   destacado: true  -> tarjeta grande (especialidades)
   pagina: página propia del servicio (sus textos están en tools/paginas.mjs)
   foto: ruta opcional, ej. "assets/img/servicio-pintura.jpg"
   ------------------------------------------------------------ */
const SERVICIOS = [
  {
    id: "pintura",
    pagina: "pintura-automotriz-villavicencio.html",
    icono: "paint",
    nombre: "Pintura automotriz",
    etiqueta: "Especialidad",
    destacado: true,
    resumen: "Pintura interior y exterior, general o por piezas, con igualación de color y acabado de fábrica.",
    descripcion:
      "La pintura es nuestra especialidad. Preparamos la superficie, igualamos el tono original de tu carro y aplicamos color y barniz en un ambiente controlado para que la pieza reparada no se distinga del resto.",
    incluye: [
      "Pintura general o por piezas",
      "Pintura interior y exterior",
      "Igualación de color con el tono original",
      "Preparación, fondo, color y barniz",
      "Pulido y brillado final de entrega",
    ],
    ideal: "Rayones profundos, piezas reparadas, cambio de color o pintura quemada por el sol.",
  },
  {
    id: "latoneria",
    pagina: "latoneria-villavicencio.html",
    icono: "wrench",
    nombre: "Latonería general",
    etiqueta: "Especialidad",
    destacado: true,
    resumen: "Reparación de golpes y choques: enderezamos, alineamos y dejamos las líneas de tu carro como salieron de fábrica.",
    descripcion:
      "Recuperamos la forma original de la carrocería después de un golpe o choque. Reparamos o reemplazamos piezas, cuadramos luces entre puertas, capó y baúl y dejamos todo listo para pintura.",
    incluye: [
      "Reparación de golpes leves y choques fuertes",
      "Enderezado y cuadre de piezas",
      "Reparación o cambio de bómperes, puertas, capó y guardabarros",
      "Tratamiento de óxido y corrosión",
      "Entrega lista para pintura",
    ],
    ideal: "Golpes de parqueadero, choques, piezas hundidas o desajustadas.",
  },
  {
    id: "retoques",
    pagina: "retoques-pintura-carro-villavicencio.html",
    icono: "zap",
    nombre: "Retoques Express",
    etiqueta: "Rápido",
    resumen: "Rayones, raspones de bómper y detalles puntuales resueltos en poco tiempo.",
    descripcion:
      "Para esos detalles que no ameritan dejar el carro varios días. Corregimos rayones, raspones y pequeños daños de pintura de forma localizada.",
    incluye: [
      "Rayones y raspones puntuales",
      "Esquinas de bómper y espejos",
      "Bordes de puerta y estribos",
      "Igualación de tono en la zona reparada",
    ],
    ideal: "Daños pequeños que quieres resolver rápido antes de vender o entregar el carro.",
  },
  {
    id: "pdr",
    pagina: "sacagolpes-pdr-villavicencio.html",
    icono: "target",
    nombre: "PDR · Golpes sin pintar",
    etiqueta: "Sin pintura",
    resumen: "Sacamos abolladuras desde adentro conservando la pintura original de tu carro.",
    descripcion:
      "La reparación de golpes sin pintar (Paintless Dent Repair) devuelve la lámina a su forma con herramientas especiales, sin masilla y sin repintar. Tu carro conserva su pintura original.",
    incluye: [
      "Abolladuras de puertas y parqueadero",
      "Golpes por granizo",
      "Hundimientos sin daño de pintura",
      "Sin masilla ni repintado",
    ],
    ideal: "Abolladuras donde la pintura no se rompió.",
  },
  {
    id: "ppf",
    pagina: "ppf-villavicencio.html",
    icono: "shield",
    nombre: "PPF · Película protectora",
    etiqueta: "Protección",
    resumen: "Película transparente que protege la pintura de piedras, rayones y el sol.",
    descripcion:
      "El PPF (Paint Protection Film) es una película transparente que se instala sobre la pintura y recibe los impactos del día a día por ella: piedras, insectos, rayones de lavado y manchas.",
    incluye: [
      "Protección total o por zonas (frontal, capó, espejos, manijas)",
      "Protege contra piedras y rayones",
      "Conserva el brillo y el valor del carro",
      "Instalación a la medida de cada pieza",
    ],
    ideal: "Carros nuevos o recién pintados que quieres conservar impecables.",
  },
  {
    id: "polarizado",
    pagina: "polarizado-villavicencio.html",
    icono: "window",
    nombre: "Polarizado",
    etiqueta: "Confort",
    resumen: "Películas para vidrios que reducen el calor, cuidan el interior y dan privacidad.",
    descripcion:
      "Instalamos película de seguridad y control solar en los vidrios de tu carro. Menos calor en cabina, más privacidad y protección para la cojinería y el tablero.",
    incluye: [
      "Diferentes tonos y niveles de oscuridad",
      "Reducción de calor y rayos UV",
      "Instalación sin burbujas",
      "Retiro de polarizado anterior",
    ],
    ideal: "El clima de Villavicencio: baja la temperatura de la cabina y cuida el interior.",
  },
  {
    id: "rines",
    pagina: "diamantado-rines-villavicencio.html",
    icono: "wheel",
    nombre: "Diamantado de rines",
    etiqueta: "Estética",
    resumen: "Recuperamos rines raspados y les devolvemos el acabado diamantado y el brillo.",
    descripcion:
      "Reparamos raspones de andén y desgaste en los rines y rehacemos el acabado diamantado para que vuelvan a verse nuevos.",
    incluye: [
      "Reparación de raspones de andén",
      "Diamantado y brillado",
      "Pintura de rines",
      "Protección del acabado",
    ],
    ideal: "Rines raspados, opacos o que quieres cambiar de look.",
  },
  {
    id: "detallado",
    pagina: "polichado-detallado-villavicencio.html",
    icono: "sparkles",
    nombre: "Detallado de pintura",
    etiqueta: "Brillo",
    resumen: "Corrección de pintura, polichado y protección para un brillo profundo.",
    descripcion:
      "Eliminamos swirls, micro-rayones y opacidad con un proceso de corrección por etapas, y sellamos la pintura para que el brillo dure.",
    incluye: [
      "Descontaminado de pintura",
      "Corrección y polichado por etapas",
      "Sellado y protección",
      "Restauración de farolas",
    ],
    ideal: "Pintura opaca, con remolinos o marcas de lavado.",
  },
  {
    id: "lujos",
    pagina: "accesorios-4x4-villavicencio.html",
    icono: "gem",
    nombre: "Lujos y accesorios 4x4",
    etiqueta: "Personaliza",
    destacado: true,
    resumen: "Equipamos tu carro o camioneta: bómpers, exploradoras, suspensión, estribos y todo tipo de lujos, con instalación.",
    descripcion:
      "Además de dejar tu carro como nuevo, lo equipamos. Manejamos lujos para automóvil y accesorios 4x4 para camioneta, y te los dejamos instalados en el mismo taller. Cuéntanos qué carro tienes y te decimos qué le queda.",
    incluye: [
      "Bómpers, winches, exploradoras y barras LED",
      "Suspensión y elevación",
      "Estribos, barras, snorkel y portaequipajes",
      "Tiros de arrastre y accesorios de remolque",
      "Tapetes, forros y lujos de interior y exterior",
    ],
    ideal: "Camionetas de trabajo y trocha, y quien quiere un carro a su estilo.",
    verCatalogo: true,
  },
];

/* ------------------------------------------------------------
   CATÁLOGO DE PRODUCTOS
   precio:      número en pesos (ej. 120000) o null -> "Consultar precio"
   foto:        assets/productos/<id>.webp (cuadrada, fondo blanco)
   descripcion: frase corta de la tarjeta
   detalle y puntos: lo que sale al tocar el producto
   destacado:   sale en la muestra del inicio
   nuevo / instalacion: etiquetas opcionales
   ------------------------------------------------------------ */
const CATEGORIAS = ["Cuidado exterior", "Cuidado interior", "Ambientadores", "Vidrios y plumillas", "Kit de carretera", "Remolque"];

const PRODUCTOS = [
  // ---------- Cuidado exterior ----------
  {
    id: "meguiars-ultimate-compound", nombre: "Ultimate Compound", marca: "Meguiar's", contenido: "450 ml",
    categoria: "Cuidado exterior", precio: null, foto: "assets/productos/meguiars-ultimate-compound.webp", icono: "sparkles", destacado: true,
    descripcion: "Pulimento que quita rayones leves, oxidación y manchas de agua.",
    detalle: "Recupera el color y la claridad de la pintura: elimina oxidación, rayones superficiales, manchas de agua y otras marcas sin dejar la superficie opaca. Es el paso previo ideal antes de encerar.",
    puntos: ["Seguro sobre barniz (clear coat)", "Se aplica a mano o con pulidora de doble acción", "Después, protege el acabado con cera"],
  },
  {
    id: "meguiars-cleaner-wax", nombre: "Cleaner Wax", marca: "Meguiar's", contenido: "473 ml",
    categoria: "Cuidado exterior", precio: null, foto: "assets/productos/meguiars-cleaner-wax.webp", icono: "sparkles", destacado: true,
    descripcion: "Cera líquida que limpia, brilla y protege en un solo paso.",
    detalle: "Cera líquida 3 en 1: mientras la aplicas limpia la pintura, la pule suavemente y deja una capa de protección con alto brillo. Práctica para mantener el carro sin hacer varios pasos.",
    puntos: ["Limpia, brilla y protege a la vez", "Para barniz y pintura monocapa", "Se aplica a mano o con pulidora de doble acción"],
  },
  {
    id: "meguiars-m888-ceramic", nombre: "M888 Beyond Ceramic", marca: "Meguiar's", contenido: "1 kit",
    categoria: "Cuidado exterior", precio: null, foto: "assets/productos/meguiars-m888-ceramic.webp", icono: "shield",
    descripcion: "Recubrimiento cerámico profesional para la pintura.",
    detalle: "Cerámico de línea profesional, con fórmula 100% de activos. Deja la pintura muy lisa, repele el agua y resiste químicos; además disimula defectos menores y realza el brillo.",
    puntos: ["Protección de larga duración con buen mantenimiento", "Requiere lavar, descontaminar y corregir la pintura antes de aplicar", "También sirve en rines, plásticos exteriores y PPF"],
  },
  {
    id: "meguiars-matte-vinyl-wrap", nombre: "Matte & Vinyl Wrap Protection", marca: "Meguiar's", contenido: "710 ml",
    categoria: "Cuidado exterior", precio: null, foto: "assets/productos/meguiars-matte-vinyl-wrap.webp", icono: "layers",
    descripcion: "Limpia y protege pintura mate, vinilo y PPF sin dar brillo.",
    detalle: "Detallador en spray para superficies delicadas: pintura mate o satinada, carros forrados en vinilo y película de protección. Quita polvo, huellas y suciedad ligera entre lavadas y ayuda a evitar que el sol las decolore.",
    puntos: ["No agrega brillo a los acabados mate", "No deja vetas", "Se aplica y se retira con microfibra"],
  },
  {
    id: "meguiars-m49-oxidation-remover", nombre: "M49 Oxidation Remover", marca: "Meguiar's", contenido: "473 ml",
    categoria: "Cuidado exterior", precio: null, foto: "assets/productos/meguiars-m49-oxidation-remover.webp", icono: "sparkles",
    descripcion: "Quita oxidación en fibra de vidrio: lanchas y casas rodantes.",
    detalle: "Limpiador de trabajo pesado de la línea Marine & RV. Retira oxidación moderada, manchas de agua y rayones del gel coat y la fibra de vidrio, y les devuelve color y brillo.",
    puntos: ["Para lanchas, motos de agua y casas rodantes", "Se aplica a mano o con máquina", "No se recomienda sobre la pintura con barniz del carro"],
  },

  // ---------- Cuidado interior ----------
  {
    id: "meguiars-quik-interior-detailer", nombre: "Quik Interior Detailer", marca: "Meguiar's", contenido: "473 ml",
    categoria: "Cuidado interior", precio: null, foto: "assets/productos/meguiars-quik-interior-detailer.webp", icono: "sparkles", destacado: true,
    descripcion: "Limpiador rápido para todo el interior, incluidas las pantallas.",
    detalle: "Se rocía, se limpia y listo. Quita polvo, huellas y suciedad del día a día en plástico, vinilo, cuero, caucho, metal y pantallas, sin cambiar el aspecto original.",
    puntos: ["Sirve en pantallas LCD y de navegación", "Conserva la apariencia de fábrica", "No usar en gamuza"],
  },
  {
    id: "meguiars-ultimate-protectant", nombre: "Ultimate Protectant", marca: "Meguiar's", contenido: "473 ml",
    categoria: "Cuidado interior", precio: null, foto: "assets/productos/meguiars-ultimate-protectant.webp", icono: "shield",
    descripcion: "Restaura tablero y molduras, por dentro y por fuera.",
    detalle: "Devuelve el color y el brillo a los plásticos resecos y los protege del sol. Sirve para el tablero y las puertas, y también para las molduras exteriores.",
    puntos: ["Para interior y exterior", "Protección y brillo que duran semanas", "Acabado no grasoso"],
  },
  {
    id: "meguiars-natural-shine", nombre: "Natural Shine Protectant", marca: "Meguiar's", contenido: "473 ml",
    categoria: "Cuidado interior", precio: null, foto: "assets/productos/meguiars-natural-shine.webp", icono: "sparkles",
    descripcion: "Brillo natural para tablero, vinilo y caucho.",
    detalle: "Limpia, da brillo y protege el vinilo, el caucho y el plástico con un acabado natural, sin dejar sensación grasosa. Ayuda a evitar que el sol los decolore.",
    puntos: ["Fórmula no grasosa", "Protección contra rayos UV", "Para tablero, puertas y plásticos"],
  },
  {
    id: "meguiars-new-car-scent-protectant", nombre: "New Car Scent Protectant", marca: "Meguiar's", contenido: "473 ml",
    categoria: "Cuidado interior", precio: null, foto: "assets/productos/meguiars-new-car-scent-protectant.webp", icono: "sparkles",
    descripcion: "Protege los plásticos y deja aroma a carro nuevo.",
    detalle: "Limpia, da brillo y protege vinilo, caucho y plástico contra el sol. Su tecnología Re-Fresher elimina malos olores y deja el interior con aroma a carro nuevo.",
    puntos: ["Protección contra rayos UV", "Fórmula no grasosa", "Elimina olores"],
  },
  {
    id: "meguiars-gold-class-rich-leather", nombre: "Gold Class Rich Leather", marca: "Meguiar's", contenido: "450 ml",
    categoria: "Cuidado interior", precio: null, foto: "assets/productos/meguiars-gold-class-rich-leather.webp", icono: "shield", destacado: true,
    descripcion: "Limpia, hidrata y protege la cojinería de cuero.",
    detalle: "Cuidado completo del cuero en un paso: limpia, acondiciona con aloe para mantenerlo suave y lo protege del sol, que es lo que lo reseca y lo envejece.",
    puntos: ["3 en 1: limpia, hidrata y protege", "Con acondicionadores a base de aloe", "Protección contra rayos UV"],
  },
  {
    id: "meguiars-ultimate-leather-detailer", nombre: "Ultimate Leather Detailer", marca: "Meguiar's", contenido: "473 ml",
    categoria: "Cuidado interior", precio: null, foto: "assets/productos/meguiars-ultimate-leather-detailer.webp", icono: "shield",
    descripcion: "Limpia, restaura y protege el cuero con mayor duración.",
    detalle: "La línea superior de Meguiar's para cuero. Limpia y acondiciona rápido, y deja una protección durable con polímeros y filtro UV.",
    puntos: ["3 en 1: limpia, restaura y protege", "Polímeros de larga duración", "Protección contra rayos UV"],
  },

  // ---------- Ambientadores ----------
  {
    id: "meguiars-air-refresher-new-car", nombre: "Air Re-Fresher Carro nuevo", marca: "Meguiar's", contenido: "57 g",
    categoria: "Ambientadores", precio: null, foto: "assets/productos/meguiars-air-refresher-new-car.webp", icono: "sparkles", destacado: true,
    descripcion: "Bomba antiolores de un solo uso con aroma a carro nuevo.",
    detalle: "Elimina los olores de toda la cabina y de los ductos del aire, no solo los tapa. Se activa una vez dentro del carro cerrado y se descarga por completo.",
    puntos: ["Enciende el ventilador al máximo en recirculación y cierra las ventanas", "Actívalo, sal del carro y déjalo cerrado unos 15 minutos", "Ventila el carro antes de volver a usarlo"],
  },
  {
    id: "meguiars-air-refresher-pina-colada", nombre: "Air Re-Fresher Piña Colada", marca: "Meguiar's", contenido: "57 g",
    categoria: "Ambientadores", precio: null, foto: "assets/productos/meguiars-air-refresher-pina-colada.webp", icono: "sparkles",
    descripcion: "Bomba antiolores de un solo uso con aroma a piña colada.",
    detalle: "Elimina los olores de toda la cabina y de los ductos del aire, no solo los tapa. Se activa una vez dentro del carro cerrado y se descarga por completo.",
    puntos: ["Enciende el ventilador al máximo en recirculación y cierra las ventanas", "Actívalo, sal del carro y déjalo cerrado unos 15 minutos", "Ventila el carro antes de volver a usarlo"],
  },
  {
    id: "meguiars-air-refresher-fiji-sunset", nombre: "Air Re-Fresher Fiji Sunset", marca: "Meguiar's", contenido: "57 g",
    categoria: "Ambientadores", precio: null, foto: "assets/productos/meguiars-air-refresher-fiji-sunset.webp", icono: "sparkles",
    descripcion: "Bomba antiolores de un solo uso con aroma Fiji Sunset.",
    detalle: "Elimina los olores de toda la cabina y de los ductos del aire, no solo los tapa. Se activa una vez dentro del carro cerrado y se descarga por completo.",
    puntos: ["Enciende el ventilador al máximo en recirculación y cierra las ventanas", "Actívalo, sal del carro y déjalo cerrado unos 15 minutos", "Ventila el carro antes de volver a usarlo"],
  },
  {
    id: "meguiars-air-refresher-dubai-sands", nombre: "Air Re-Fresher Dubai Sands", marca: "Meguiar's", contenido: "57 g",
    categoria: "Ambientadores", precio: null, foto: "assets/productos/meguiars-air-refresher-dubai-sands.webp", icono: "sparkles",
    descripcion: "Bomba antiolores con notas de sal marina, mandarina y musgo de roble.",
    detalle: "Elimina los olores de toda la cabina y de los ductos del aire, no solo los tapa. Se activa una vez dentro del carro cerrado y se descarga por completo.",
    puntos: ["Enciende el ventilador al máximo en recirculación y cierra las ventanas", "Actívalo, sal del carro y déjalo cerrado unos 15 minutos", "Ventila el carro antes de volver a usarlo"],
  },
  {
    id: "meguiars-air-refresher-spray-new-car", nombre: "Air Re-Fresher Spray Carro nuevo", marca: "Meguiar's", contenido: "237 ml",
    categoria: "Ambientadores", precio: null, foto: "assets/productos/meguiars-air-refresher-spray-new-car.webp", icono: "sparkles",
    descripcion: "Spray para tapicería y alfombras con aroma a carro nuevo.",
    detalle: "Spray que combate los malos olores en tapicería y alfombras y los reemplaza por un aroma fresco y duradero. Ideal para repasar entre lavadas.",
    puntos: ["Rocía sin empapar y deja secar", "Envase con gatillo para muchos usos", "Evita el contacto con los ojos"],
  },
  {
    id: "meguiars-air-refresher-spray-black-chrome", nombre: "Air Re-Fresher Spray Black Chrome", marca: "Meguiar's", contenido: "237 ml",
    categoria: "Ambientadores", precio: null, foto: "assets/productos/meguiars-air-refresher-spray-black-chrome.webp", icono: "sparkles",
    descripcion: "Spray para tapicería y alfombras con aroma Black Chrome.",
    detalle: "Spray que combate los malos olores en tapicería y alfombras y los reemplaza por un aroma fresco y duradero. Ideal para repasar entre lavadas.",
    puntos: ["Rocía sin empapar y deja secar", "Envase con gatillo para muchos usos", "Evita el contacto con los ojos"],
  },
  {
    id: "little-joe-passion", nombre: "Little Joe Passion", marca: "Little Joe", contenido: "1 unidad",
    categoria: "Ambientadores", precio: null, foto: "assets/productos/little-joe-passion.webp", icono: "sparkles",
    descripcion: "Ambientador de rejilla con aroma Passion.",
    detalle: "Muñeco perfumado que se sujeta con clip a la rejilla del aire. El aroma sale con la ventilación y dura aproximadamente 45 días.",
    puntos: ["Dura cerca de 45 días", "Se instala en segundos en la rejilla", "Hecho en Italia"],
  },
  {
    id: "little-joe-fruit", nombre: "Little Joe Fruit", marca: "Little Joe", contenido: "1 unidad",
    categoria: "Ambientadores", precio: null, foto: "assets/productos/little-joe-fruit.webp", icono: "sparkles", destacado: true,
    descripcion: "Ambientador de rejilla con aroma a frutas.",
    detalle: "Muñeco perfumado que se sujeta con clip a la rejilla del aire. El aroma sale con la ventilación y dura aproximadamente 45 días.",
    puntos: ["Dura cerca de 45 días", "Se instala en segundos en la rejilla", "Hecho en Italia"],
  },
  {
    id: "little-joe-cashmere", nombre: "Little Joe Cashmere", marca: "Little Joe", contenido: "1 unidad",
    categoria: "Ambientadores", precio: null, foto: "assets/productos/little-joe-cashmere.webp", icono: "sparkles",
    descripcion: "Ambientador de rejilla con aroma Cashmere.",
    detalle: "Muñeco perfumado que se sujeta con clip a la rejilla del aire. El aroma sale con la ventilación y dura aproximadamente 45 días.",
    puntos: ["Dura cerca de 45 días", "Se instala en segundos en la rejilla", "Hecho en Italia"],
  },
  {
    id: "little-dog-neutraliser", nombre: "Little Dog Neutralizador", marca: "Little Joe", contenido: "1 unidad",
    categoria: "Ambientadores", precio: null, foto: "assets/productos/little-dog-neutraliser.webp", icono: "sparkles",
    descripcion: "Ambientador de rejilla que neutraliza olores.",
    detalle: "Perrito perfumado que se sujeta con clip a la rejilla del aire. El aroma sale con la ventilación y dura aproximadamente 45 días.",
    puntos: ["Dura cerca de 45 días", "Se instala en segundos en la rejilla", "Hecho en Italia"],
  },
  {
    id: "little-dog-sweet", nombre: "Little Dog Sweet", marca: "Little Joe", contenido: "1 unidad",
    categoria: "Ambientadores", precio: null, foto: "assets/productos/little-dog-sweet.webp", icono: "sparkles",
    descripcion: "Ambientador de rejilla con aroma dulce.",
    detalle: "Perrito perfumado que se sujeta con clip a la rejilla del aire. El aroma sale con la ventilación y dura aproximadamente 45 días.",
    puntos: ["Dura cerca de 45 días", "Se instala en segundos en la rejilla", "Hecho en Italia"],
  },

  // ---------- Vidrios y plumillas ----------
  {
    id: "defender-plumillas", nombre: "Plumillas híbridas H-10", marca: "Defénder", contenido: "14\" a 26\"",
    categoria: "Vidrios y plumillas", precio: null, foto: "assets/productos/defender-plumillas.webp", icono: "window", instalacion: true, destacado: true,
    descripcion: "Plumillas para clima extremo; incluyen limpiavidrios.",
    detalle: "Plumillas híbridas Clear Vision de diseño tipo original y ajuste multi-fit. Cada empaque trae incluido el limpiavidrios concentrado Defénder.",
    puntos: ["Medidas: 14, 16, 18, 20, 22, 24 y 26 pulgadas", "Dinos la marca, el modelo y el año y te confirmamos la medida", "Se venden por unidad o por par: pregúntanos"],
  },
  {
    id: "defender-glass-cleaner", nombre: "Limpiaparabrisas concentrado 2 en 1", marca: "Defénder", contenido: "90 ml",
    categoria: "Vidrios y plumillas", precio: null, foto: "assets/productos/defender-glass-cleaner.webp", icono: "window",
    descripcion: "Aditivo ultraconcentrado para el agua del parabrisas.",
    detalle: "Aditivo limpiaparabrisas 2 en 1: ayuda a retirar la suciedad del vidrio y lubrica el paso de las plumillas. Se agrega al depósito de agua del limpiabrisas.",
    puntos: ["Fórmula ultraconcentrada", "Limpia y lubrica", "Sigue la dosis indicada en el envase"],
  },
  {
    id: "meguiars-glass-sealant", nombre: "Perfect Clarity Glass Sealant", marca: "Meguiar's", contenido: "118 ml",
    categoria: "Vidrios y plumillas", precio: null, foto: "assets/productos/meguiars-glass-sealant.webp", icono: "shield",
    descripcion: "Sellador que repele la lluvia del parabrisas.",
    detalle: "Se adhiere al vidrio y hace que el agua forme gotas y resbale, para ver mejor cuando llueve. También hace más fácil limpiar el parabrisas.",
    puntos: ["Incluye aplicador", "Aplicar sobre el vidrio limpio", "Dejar curar al menos 1 hora sin tocar"],
  },
  {
    id: "rain-x-anti-fog", nombre: "Interior Glass Anti-Fog", marca: "Rain-X", contenido: "103 ml",
    categoria: "Vidrios y plumillas", precio: null, foto: "assets/productos/rain-x-anti-fog.webp", icono: "window",
    descripcion: "Evita que los vidrios se empañen por dentro.",
    detalle: "Tratamiento para la cara interior de los vidrios: previene el empañamiento antes de que aparezca. También sirve en los espejos de la casa.",
    puntos: ["Solo para vidrio interior, limpio y seco", "Se aplica con un paño y se deja secar", "No usar sobre películas, polarizados ni vidrios con recubrimiento"],
  },

  // ---------- Kit de carretera ----------
  {
    id: "kit-carretera", nombre: "Kit de carretera", marca: "", contenido: "1 kit",
    categoria: "Kit de carretera", precio: null, foto: "assets/productos/kit-carretera.webp", icono: "bag", destacado: true,
    descripcion: "Maletín con los elementos de seguridad para viajar.",
    detalle: "Reúne en un solo maletín elementos de seguridad para la carretera. Te confirmamos el contenido exacto antes de la compra.",
    puntos: ["Maletín con ventana transparente y manija", "Con extintor, cono y otros elementos de señalización", "También vendemos los elementos por separado"],
  },
  {
    id: "extintor-10-lb", nombre: "Extintor multipropósito ABC 10 lb", marca: "Nitro", contenido: "10 lb",
    categoria: "Kit de carretera", precio: null, foto: "assets/productos/extintor-10-lb.webp", icono: "shield",
    descripcion: "Extintor ABC de 10 libras.",
    detalle: "Extintor multipropósito para fuegos clase A (sólidos), B (líquidos inflamables) y C (equipos eléctricos). Buena opción para camionetas, camiones, locales y talleres.",
    puntos: ["Con manómetro para revisar la carga", "Instrucciones de uso en la etiqueta", "Revisa siempre la fecha de recarga"],
  },
  {
    id: "extintor-compacto", nombre: "Extintor multipropósito ABC compacto", marca: "Nitro", contenido: "1 unidad",
    categoria: "Kit de carretera", precio: null, foto: "assets/productos/extintor-compacto.webp", icono: "shield",
    descripcion: "Extintor ABC de tamaño práctico para el carro.",
    detalle: "Extintor multipropósito para fuegos clase A, B y C, en un tamaño fácil de llevar en el vehículo. Hace parte del equipo de carretera obligatorio.",
    puntos: ["Con manómetro para revisar la carga", "Instrucciones de uso en la etiqueta", "Revisa siempre la fecha de recarga"],
  },
  {
    id: "botiquin", nombre: "Botiquín de primeros auxilios", marca: "", contenido: "1 unidad",
    categoria: "Kit de carretera", precio: null, foto: "assets/productos/botiquin.webp", icono: "plus",
    descripcion: "Botiquín en estuche con cierre para llevar en el carro.",
    detalle: "Botiquín de primeros auxilios en estuche rojo con cremallera, fácil de ubicar y guardar. Es uno de los elementos del equipo de carretera.",
    puntos: ["Estuche con cierre", "Pregúntanos por el contenido", "Revisa las fechas de vencimiento periódicamente"],
  },
  {
    id: "cono-reflectivo", nombre: "Cono reflectivo", marca: "", contenido: "1 unidad",
    categoria: "Kit de carretera", precio: null, foto: "assets/productos/cono-reflectivo.webp", icono: "zap",
    descripcion: "Cono con franja reflectiva para señalizar.",
    detalle: "Cono de señalización con franja reflectiva para advertir a otros conductores cuando tengas una varada o hagas una parada de emergencia.",
    puntos: ["Franja reflectiva visible de noche", "Apilable", "También útil en parqueaderos y talleres"],
  },
  {
    id: "tacos", nombre: "Tacos para bloquear el vehículo", marca: "", contenido: "1 par",
    categoria: "Kit de carretera", precio: null, foto: "assets/productos/tacos.webp", icono: "shield",
    descripcion: "Cuñas para que el carro no se ruede.",
    detalle: "Par de tacos en forma de cuña para bloquear las llantas cuando cambias una rueda o paras en pendiente. Son parte del equipo de carretera.",
    puntos: ["Se ponen contra la llanta", "Fáciles de guardar en el baúl"],
  },

  // ---------- Remolque ----------
  {
    id: "defender-tiro", nombre: "Tiro de arrastre", marca: "Defénder", contenido: "Según vehículo",
    categoria: "Remolque", precio: null, foto: "assets/productos/defender-tiro.webp", icono: "car", instalacion: true,
    descripcion: "Tiro de arrastre para remolque, según tu vehículo.",
    detalle: "Tiro de arrastre Defénder para enganchar remolques y accesorios. Cada referencia es específica: dinos la marca, el modelo y el año y te confirmamos compatibilidad y capacidad.",
    puntos: ["Referencia según marca, modelo y año", "Con logo Defénder en la tapa del receptor", "Respeta siempre la capacidad de arrastre de tu vehículo"],
  },
  {
    id: "defender-bola", nombre: "Porta bola con bola de remolque", marca: "Defénder", contenido: "1 unidad",
    categoria: "Remolque", precio: null, foto: "assets/productos/defender-bola.webp", icono: "car", instalacion: true,
    descripcion: "Acople con bola para el tiro de arrastre Defénder.",
    detalle: "Acople con bola de la línea Defénder Smart Towing. Se inserta en el tiro de arrastre y se asegura con pasador para enganchar el remolque.",
    puntos: ["Con pasador de seguridad", "Confirma con nosotros la medida que usa tu remolque"],
  },
];

/* ------------------------------------------------------------
   MARCAS CON LAS QUE TRABAJAMOS
   logo: archivo dentro de assets/marcas/
   tipo: texto corto bajo el logo (déjalo en "" para no mostrar nada)
   ------------------------------------------------------------ */
const MARCAS = [
  { nombre: "Meguiar's", logo: "assets/marcas/meguiars.webp", tipo: "Distribuidores oficiales" },
  { nombre: "SunTek", logo: "assets/marcas/suntek.webp", tipo: "Películas y PPF" },
  { nombre: "Dobinsons", logo: "assets/marcas/dobinsons.webp", tipo: "Suspensión" },
  { nombre: "Tesche", logo: "assets/marcas/tesche.webp", tipo: "" },
  { nombre: "Defénder", logo: "assets/marcas/defender.webp", tipo: "" },
];
