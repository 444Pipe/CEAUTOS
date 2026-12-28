/* Textos de las páginas de cada servicio (posicionamiento en Google).
   "id" es el mismo id del servicio en js/data.js. Después de editar: node tools/generar.mjs */
export const PAGINAS = [
  {
    id: "pintura", title: "Pintura automotriz en Villavicencio | CEAUTOS", h1: "Pintura automotriz en Villavicencio",
    description: "Pintura de carros en Villavicencio, general o por piezas, con igualación de color. Cotiza con fotos por WhatsApp en CEAUTOS, barrio El Emporio.",
    h2: "Pintura general o por piezas",
    texto: [
      "No todos los carros necesitan pintura completa. Si el daño está en una puerta, un bómper o un guardabarros, muchas veces basta con pintar esa pieza e igualar el tono con las de al lado. La pintura general tiene más sentido cuando el barniz está quemado por el sol en varias partes, hay muchos rayones o quieres cambiar el color.",
      "El resultado depende de lo que no se ve: limpiar, lijar, aplicar fondo y preparar bien la superficie antes del color y el barniz. También hay que igualar el tono sobre el carro real, porque la pintura cambia con los años y el sol, y el código de fábrica por sí solo no siempre coincide.",
    ],
    faq: [
      ["¿Cuánto cuesta pintar un carro en Villavicencio?", "Depende del número de piezas, del estado de la lámina, del tipo de color y de si hay latonería por hacer. Envíanos fotos por WhatsApp y te damos una cotización para tu caso."],
      ["¿Se puede pintar una sola pieza?", "Sí. Pintamos por piezas e igualamos el color con el resto del carro."],
      ["¿Cambiar el color del carro exige algún trámite?", "Sí. En Colombia el cambio de color se debe registrar ante el organismo de tránsito para que coincida con la licencia de tránsito. Consulta los requisitos antes de empezar."],
    ],
    rel: ["latoneria", "retoques", "detallado"],
  },
  {
    id: "latoneria", title: "Latonería automotriz en Villavicencio | CEAUTOS", h1: "Latonería y reparación de choques en Villavicencio",
    description: "Taller de latonería en Villavicencio: golpes, choques, bómperes, puertas, capó y guardabarros. Reparamos y pintamos en el mismo taller. Cotiza por WhatsApp.",
    h2: "De un golpe de parqueadero a un choque fuerte",
    texto: [
      "Después de un golpe, lo primero es saber qué se puede recuperar y qué conviene cambiar. Revisamos la pieza, sus puntos de anclaje y las luces entre puertas, capó y baúl, porque un golpe en una esquina puede desajustar partes que a simple vista se ven bien.",
      "Como la pintura se hace en este mismo taller, el carro no tiene que pasar de un sitio a otro: se endereza, se cuadra, se prepara y se pinta. Si aparece óxido, se trata antes de cubrirlo para que no vuelva a salir por debajo de la pintura.",
    ],
    faq: [
      ["¿Reparan o cambian la pieza?", "Depende del daño. Si la pieza se puede recuperar bien, la reparamos; si no, te explicamos por qué conviene cambiarla."],
      ["¿Puedo cotizar con fotos?", "Sí, las fotos sirven para una primera valoración. En choques fuertes hay que ver el carro, porque puede haber daños que la foto no muestra."],
      ["¿También hacen la pintura?", "Sí. Latonería y pintura se hacen en el mismo taller."],
    ],
    rel: ["pintura", "pdr", "retoques"],
  },
  {
    id: "retoques", title: "Retoques de pintura para carro en Villavicencio | CEAUTOS", h1: "Retoques de pintura y rayones en Villavicencio",
    description: "Arreglo de rayones, raspones de bómper y daños pequeños de pintura en Villavicencio. Retoques Express en CEAUTOS: envía una foto y cotiza por WhatsApp.",
    h2: "¿Tu rayón necesita pintura o solo pulido?",
    texto: [
      "Pasa la uña con suavidad sobre el rayón. Si no se siente, suele estar solo en el barniz y puede mejorar con polichado. Si la uña se engancha o se ve otro color al fondo, el daño ya pasó a la pintura y necesita un retoque.",
      "Los Retoques Express son para daños localizados: la esquina de un bómper, un espejo, el borde de una puerta o un estribo. Trabajamos la zona afectada e igualamos el tono, sin meter el carro a una pintura completa que no necesita.",
    ],
    faq: [
      ["¿Cuánto se demora un retoque?", "Menos que una pintura completa, pero depende del tamaño y la ubicación del daño. Te damos el tiempo al ver las fotos o el carro."],
      ["¿Sirve si voy a vender el carro?", "Sí. Corregir rayones y raspones puntuales mejora la presentación del carro sin pintarlo todo."],
      ["¿Qué pasa si el daño es más grande?", "Te lo decimos antes de empezar y cotizamos la pintura de la pieza o la latonería que haga falta."],
    ],
    rel: ["pintura", "detallado", "pdr"],
  },
  {
    id: "pdr", title: "Sacar golpes sin pintar (PDR) en Villavicencio | CEAUTOS", h1: "Sacagolpes sin pintar (PDR) en Villavicencio",
    description: "Reparación de abolladuras y golpes de granizo sin pintar (PDR) en Villavicencio. Conserva la pintura original de tu carro. Cotiza con fotos por WhatsApp.",
    h2: "Cuándo se puede sacar un golpe sin pintar",
    texto: [
      "El PDR, conocido también como sacagolpes o desabollado sin pintura, consiste en llevar la lámina a su forma poco a poco, con herramientas especiales. No se usa masilla ni se repinta, así que el carro conserva su pintura original.",
      "Funciona cuando la pintura está completa, como en los golpes de puerta en parqueaderos o los de granizo. Si la pintura se quebró, la lámina quedó muy estirada o el golpe está en un borde de difícil acceso, puede ser mejor la latonería tradicional. Te lo decimos antes de empezar.",
    ],
    faq: [
      ["¿El PDR daña la pintura?", "La técnica está pensada para conservarla. Por eso revisamos primero que la pintura no esté rota ni reparada con masilla en esa zona."],
      ["¿Sirve para golpes de granizo?", "Sí, es uno de los usos más comunes, siempre que la pintura no se haya roto."],
      ["¿Cómo tomo la foto del golpe?", "De lado y con luz natural, para que se note el reflejo. Envía otra más lejos para ubicar la pieza."],
    ],
    rel: ["latoneria", "retoques", "pintura"],
  },
  {
    id: "ppf", title: "PPF en Villavicencio: película protectora | CEAUTOS", h1: "PPF en Villavicencio: película protectora de pintura",
    description: "Instalación de PPF en Villavicencio, total o por zonas: frontal, capó, espejos y manijas. Protege la pintura de piedras y rayones. Cotiza en CEAUTOS.",
    h2: "PPF completo o por zonas",
    texto: [
      "Quien viaja seguido por carretera conoce los puntos blancos que dejan las piedras en el capó y el bómper. El PPF es una película transparente que recibe esos impactos en lugar de la pintura.",
      "Puedes proteger todo el carro o solo las zonas que más sufren: frontal, capó, espejos y manijas. El mejor momento para instalarlo es con el carro nuevo o recién corregido, porque la película es transparente y deja ver los defectos que queden debajo. Entre las marcas con las que trabajamos está SunTek.",
    ],
    faq: [
      ["¿Cuál es la diferencia entre PPF y cerámico?", "El PPF es una película física que amortigua piedras y rayones. El cerámico es un recubrimiento que da brillo, repele el agua y facilita el lavado, pero no detiene el golpe de una piedra."],
      ["¿Se puede instalar en un carro usado?", "Sí. Primero revisamos la pintura y, si hace falta, la corregimos para no dejar rayones bajo la película."],
      ["¿El PPF cambia el color del carro?", "No, es una película transparente: protege sin cambiar el color."],
    ],
    rel: ["detallado", "polarizado", "pintura"],
  },
  {
    id: "polarizado", title: "Polarizado de vidrios en Villavicencio | CEAUTOS", h1: "Polarizado de carros en Villavicencio",
    description: "Polarizado de vidrios para carro en Villavicencio: menos calor, protección UV y privacidad. Varios tonos y retiro de película vieja. Cotiza en CEAUTOS.",
    h2: "Menos calor en la cabina, no solo vidrios oscuros",
    texto: [
      "En Villavicencio un carro parqueado al sol se calienta en minutos. Una película de control solar reduce el calor que entra y filtra los rayos UV que resecan el tablero y la cojinería. El tono oscuro no lo es todo: cuánto calor rechaza depende del tipo de película.",
      "Si tu polarizado está morado, con burbujas o despegado, primero hay que retirarlo y limpiar el pegante. Después instalamos la nueva película y te explicamos cómo cuidarla mientras seca.",
    ],
    faq: [
      ["¿Es legal polarizar el carro en Colombia?", "Sí, pero la norma regula qué tan oscuros pueden ser los vidrios y en algunos casos se necesita permiso. Confirma con la autoridad de tránsito el nivel permitido para tu vehículo antes de elegir el tono."],
      ["¿Quitan el polarizado viejo?", "Sí, hacemos el retiro de la película anterior."],
      ["¿Cuándo puedo bajar los vidrios?", "La película necesita unos días para secar. Al entregarte el carro te indicamos cuánto esperar."],
    ],
    rel: ["ppf", "detallado", "lujos"],
  },
  {
    id: "rines", title: "Diamantado y reparación de rines en Villavicencio | CEAUTOS", h1: "Diamantado y reparación de rines en Villavicencio",
    description: "Diamantado, pintura y reparación de rines raspados en Villavicencio. Recupera el brillo de tus rines en CEAUTOS. Envía fotos y cotiza por WhatsApp.",
    h2: "Rines raspados que vuelven a brillar",
    texto: [
      "Un andén basta para dañar el borde de un rin. En el diamantado se rectifica la cara del rin para dejar el metal a la vista, con ese acabado brillante de líneas finas que traen muchos carros de fábrica, y luego se protege la superficie.",
      "Si tu rin no es diamantado, o prefieres otro estilo, también lo podemos pintar. En ambos casos conviene revisar los cuatro: así el acabado queda parejo y no se nota cuál se reparó.",
    ],
    faq: [
      ["¿Pueden arreglar un solo rin?", "Sí. Envíanos fotos del dañado y de otro en buen estado para comparar el acabado."],
      ["¿Todos los rines se pueden diamantar?", "No siempre. Depende del material, del diseño y de cuánto metal se haya rebajado antes. Lo revisamos antes de cotizar."],
      ["¿También pintan rines?", "Sí, hacemos pintura de rines si quieres conservar el color o cambiar de look."],
    ],
    rel: ["pintura", "detallado", "lujos"],
  },
  {
    id: "detallado", title: "Polichado y detallado de carros en Villavicencio | CEAUTOS", h1: "Polichado y detallado de carros en Villavicencio",
    description: "Polichado, corrección de pintura, sellado y restauración de farolas en Villavicencio. Recupera el brillo de tu carro con CEAUTOS. Cotiza por WhatsApp.",
    h2: "Corregir la pintura, no solo darle brillo",
    texto: [
      "Los remolinos que se ven al sol son rayones muy finos que casi siempre deja el lavado. Una cera los disimula unos días; el polichado por etapas los corrige, porque nivela la capa superior del barniz.",
      "Primero se descontamina la pintura, después se corrige y al final se sella para que el brillo dure más. También restauramos farolas opacas o amarillas. Para el cuidado en casa tenemos productos Meguiar's, de los que somos distribuidores oficiales.",
    ],
    faq: [
      ["¿El polichado quita todos los rayones?", "Quita o reduce los que están en el barniz. Los que ya llegaron a la pintura necesitan un retoque."],
      ["¿Cada cuánto se debe polichar un carro?", "Solo cuando la pintura lo necesita, porque cada corrección retira un poco de barniz. Con buen lavado y protección se puede espaciar bastante."],
      ["¿Restauran farolas?", "Sí, la restauración de farolas hace parte de nuestro servicio de detallado."],
    ],
    rel: ["ppf", "retoques", "pintura"],
  },
  {
    id: "lujos", title: "Accesorios 4x4 y lujos para carros en Villavicencio | CEAUTOS", h1: "Lujos y accesorios 4x4 en Villavicencio",
    description: "Accesorios 4x4 y lujos para carros en Villavicencio con instalación: bómper, winche, snorkel, suspensión, estribos, barras LED y tiros de arrastre.",
    h2: "Equipa tu camioneta para la finca, la trocha o la ciudad",
    texto: [
      "Antes de comprar accesorios, piensa en el uso. Para trabajo en finca suelen pesar más los estribos, el tiro de arrastre y la buena luz; para trocha, la suspensión, el bómper con winche y el snorkel. Cuéntanos qué camioneta tienes y por dónde la mueves, y te decimos qué le queda.",
      "Los accesorios se instalan aquí mismo y, si hay que pintar o ajustar una pieza, también lo hacemos en el taller. Trabajamos con marcas como Dobinsons en suspensión y Defénder en tiros de arrastre.",
    ],
    faq: [
      ["¿Venden los accesorios instalados?", "Sí, manejamos venta con instalación en el taller."],
      ["¿Tienen accesorios para mi camioneta?", "Depende de la marca, el modelo y el año. Escríbenos con esos datos y te confirmamos referencia y disponibilidad."],
      ["¿También hay lujos para automóvil?", "Sí: tapetes, forros, películas y otros lujos de interior y exterior."],
    ],
    rel: ["polarizado", "rines", "ppf"],
  },
];

/* Página de marca: usa los productos Meguiar's del catálogo */
export const MEGUIARS = {
  title: "Meguiar's en Villavicencio, distribuidor oficial | CEAUTOS", h1: "Productos Meguiar's en Villavicencio",
  description: "CEAUTOS es distribuidor oficial de Meguiar's en Villavicencio: ceras, pulimentos, cuidado de cuero, interiores y ambientadores. Pide por WhatsApp.",
  texto: "Somos distribuidores oficiales de Meguiar's. Estos son los productos que manejamos para lavar, corregir, brillar y proteger tu carro. Escríbenos y te confirmamos precio y disponibilidad.",
};
