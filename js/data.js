/* ============================================================
   CEAUTOS · DATOS DEL SITIO
   ------------------------------------------------------------
   Este es el ÚNICO archivo que hay que editar para cambiar
   teléfono, servicios, productos del catálogo y carros en venta.
   Guarda el archivo y recarga la página para ver los cambios.
   ============================================================ */

const NEGOCIO = {
  nombre: "CEAUTOS",
  lema: "Auto Total Shop",
  whatsapp: "573150668425",          // con indicativo de país, sin + ni espacios
  telefonoVisible: "315 066 8425",
  direccion: "Transversal 24A #39C - 46",
  barrio: "Barrio El Emporio",
  ciudad: "Villavicencio, Meta",
  horario: "",                        // ej: "Lun a Vie 8:00 a.m. – 6:00 p.m. · Sáb 8:00 a.m. – 2:00 p.m."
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
   foto: ruta opcional, ej. "assets/img/servicio-pintura.jpg"
   ------------------------------------------------------------ */
const SERVICIOS = [
  {
    id: "pintura",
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
    icono: "gem",
    nombre: "Lujos y accesorios",
    etiqueta: "Personaliza",
    resumen: "Vendemos e instalamos lujos y accesorios para que tu carro quede a tu estilo.",
    descripcion:
      "Además de dejar tu carro como nuevo, lo equipamos. Encuentra lujos y accesorios en nuestro catálogo y te los dejamos instalados en el mismo taller.",
    incluye: [
      "Iluminación LED y exploradoras",
      "Radios, cámaras y sensores",
      "Tapetes, forros y accesorios de interior",
      "Estribos, barras y accesorios exteriores",
    ],
    ideal: "Quien quiere estrenar carro sin cambiar de carro.",
    verCatalogo: true,
  },
];

/* ------------------------------------------------------------
   CATÁLOGO DE PRODUCTOS
   precio: número en pesos (ej. 120000) o null -> "Consultar precio"
   foto:   ruta opcional, ej. "assets/productos/tapetes.jpg"
   nuevo / instalacion: etiquetas opcionales
   ------------------------------------------------------------ */
const CATEGORIAS = ["Lujos", "Iluminación", "Audio y tecnología", "Interior", "Exterior", "Cuidado y brillo"];

const PRODUCTOS = [
  { id: "p01", nombre: "Rines de lujo", categoria: "Lujos", precio: null, foto: "", icono: "wheel", instalacion: true, descripcion: "Diferentes diseños y medidas. Te asesoramos según tu carro." },
  { id: "p02", nombre: "Spoiler / alerón", categoria: "Lujos", precio: null, foto: "", icono: "gem", instalacion: true, descripcion: "Pintado del color de tu carro e instalado." },
  { id: "p03", nombre: "Persianas y deflectores", categoria: "Lujos", precio: null, foto: "", icono: "window", instalacion: true, descripcion: "Para vidrios laterales y panorámico trasero." },
  { id: "p04", nombre: "Kit de luces LED", categoria: "Iluminación", precio: null, foto: "", icono: "bulb", instalacion: true, descripcion: "Mayor visibilidad y luz blanca para altas y bajas." },
  { id: "p05", nombre: "Exploradoras", categoria: "Iluminación", precio: null, foto: "", icono: "bulb", instalacion: true, descripcion: "Con kit de instalación para tu referencia." },
  { id: "p06", nombre: "Luces día (DRL)", categoria: "Iluminación", precio: null, foto: "", icono: "bulb", instalacion: true, descripcion: "Look moderno y más seguridad de día." },
  { id: "p07", nombre: "Radio pantalla Android", categoria: "Audio y tecnología", precio: null, foto: "", icono: "screen", instalacion: true, descripcion: "Con marco a la medida, GPS y conexión al celular." },
  { id: "p08", nombre: "Cámara de reversa", categoria: "Audio y tecnología", precio: null, foto: "", icono: "camera", instalacion: true, descripcion: "Parquea tranquilo, se conecta a tu pantalla." },
  { id: "p09", nombre: "Sensores de parqueo", categoria: "Audio y tecnología", precio: null, foto: "", icono: "target", instalacion: true, descripcion: "Pintados del color del bómper." },
  { id: "p10", nombre: "Tapetes termoformados", categoria: "Interior", precio: null, foto: "", icono: "layers", descripcion: "A la medida de tu carro, fáciles de lavar." },
  { id: "p11", nombre: "Forros para cojinería", categoria: "Interior", precio: null, foto: "", icono: "layers", instalacion: true, descripcion: "Protege y renueva el interior." },
  { id: "p12", nombre: "Forro de timón", categoria: "Interior", precio: null, foto: "", icono: "wheel", descripcion: "Mejor agarre y mejor aspecto." },
  { id: "p13", nombre: "Estribos", categoria: "Exterior", precio: null, foto: "", icono: "car", instalacion: true, descripcion: "Para camionetas y SUV." },
  { id: "p14", nombre: "Barras de techo", categoria: "Exterior", precio: null, foto: "", icono: "car", instalacion: true, descripcion: "Carga más y dale carácter a tu carro." },
  { id: "p15", nombre: "Bocel y protectores de puerta", categoria: "Exterior", precio: null, foto: "", icono: "shield", instalacion: true, descripcion: "Evita los golpes de parqueadero." },
  { id: "p16", nombre: "Shampoo para carro", categoria: "Cuidado y brillo", precio: null, foto: "", icono: "sparkles", descripcion: "Limpia sin maltratar la pintura." },
  { id: "p17", nombre: "Cera y sellador", categoria: "Cuidado y brillo", precio: null, foto: "", icono: "sparkles", descripcion: "Brillo y protección entre lavadas." },
  { id: "p18", nombre: "Kit de microfibras", categoria: "Cuidado y brillo", precio: null, foto: "", icono: "sparkles", descripcion: "Para secar y brillar sin rayar." },
];

/* ------------------------------------------------------------
   MARCAS CON LAS QUE TRABAJAMOS
   logo: archivo dentro de assets/marcas/
   tipo: texto corto bajo el logo (déjalo en "" para no mostrar nada)
   ------------------------------------------------------------ */
const MARCAS = [
  { nombre: "Meguiar's", logo: "assets/marcas/meguiars.webp", tipo: "Cuidado y brillo" },
  { nombre: "SunTek", logo: "assets/marcas/suntek.webp", tipo: "Películas y PPF" },
  { nombre: "Dobinsons", logo: "assets/marcas/dobinsons.webp", tipo: "Suspensión" },
  { nombre: "Audison", logo: "assets/marcas/audison.webp", tipo: "Audio" },
  { nombre: "Street Legal LED Lights", logo: "assets/marcas/street-legal.webp", tipo: "Iluminación LED" },
  { nombre: "Tesche", logo: "assets/marcas/tesche.webp", tipo: "" },
  { nombre: "Defénder", logo: "assets/marcas/defender.webp", tipo: "" },
];

/* ------------------------------------------------------------
   CARROS EN VENTA
   fotos:   lista de rutas, ej. ["assets/carros/mazda3-1.jpg", "assets/carros/mazda3-2.jpg"]
   estado:  "disponible" | "separado" | "vendido"
   ejemplo: true -> muestra la cinta "Ejemplo". BORRA estos tres
            y agrega los carros reales con ejemplo en false.
   ------------------------------------------------------------ */
const CARROS = [
  {
    id: "c01", ejemplo: true, estado: "disponible",
    marca: "Marca", modelo: "Modelo sedán", version: "Versión full equipo",
    anio: 2020, km: 45000, transmision: "Automática", combustible: "Gasolina", color: "Blanco", placa: "Villavicencio",
    precio: 65000000, negociable: true, fotos: [], tinte: "#ffffff",
    descripcion: "Texto de ejemplo. Aquí va la descripción del carro: único dueño, mantenimientos al día, papeles listos para traspaso.",
  },
  {
    id: "c02", ejemplo: true, estado: "disponible",
    marca: "Marca", modelo: "Modelo SUV", version: "4x2 mecánica",
    anio: 2018, km: 78000, transmision: "Mecánica", combustible: "Gasolina", color: "Gris", placa: "Bogotá",
    precio: 58000000, negociable: false, fotos: [], tinte: "#8d9198",
    descripcion: "Texto de ejemplo. Cuenta aquí el estado del carro, los accesorios que trae y si recibes vehículo como parte de pago.",
  },
  {
    id: "c03", ejemplo: true, estado: "separado",
    marca: "Marca", modelo: "Modelo hatchback", version: "Versión de entrada",
    anio: 2016, km: 96000, transmision: "Mecánica", combustible: "Gasolina", color: "Naranja", placa: "Villavicencio",
    precio: 34000000, negociable: true, fotos: [], tinte: "#e0862a",
    descripcion: "Texto de ejemplo. Los carros separados o vendidos pueden seguir visibles para mostrar movimiento.",
  },
];
