/* Escribe en el HTML lo que Google necesita leer sin JavaScript:
   títulos, datos del negocio, servicios, catálogo, páginas de servicio, robots.txt y sitemap.xml.
   Uso, desde la carpeta del proyecto y sin instalar nada:  node tools/generar.mjs
   Hay que correrlo cada vez que se edite js/data.js o tools/paginas.mjs. */
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { PAGINAS, MEGUIARS } from "./paginas.mjs";

const raiz = new URL("../", import.meta.url);
const leer = (f) => readFileSync(new URL(f, raiz), "utf8");
const escribir = (f, t) => writeFileSync(new URL(f, raiz), t);
const { NEGOCIO: N, SERVICIOS, PRODUCTOS, CATEGORIAS } = new Function(leer("js/data.js") + "\nreturn { NEGOCIO, SERVICIOS, PRODUCTOS, CATEGORIAS };")();

const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const DOM = (N.dominio || "").trim().replace(/\/+$/, "");
if (DOM && !/^https:\/\/[^/]+$/.test(DOM)) throw new Error('NEGOCIO.dominio debe ser como "https://www.ejemplo.com"');
const url = (f) => `${DOM}/${f === "index.html" ? "" : f}`;
const servicio = (id) => {
  const s = SERVICIOS.find((x) => x.id === id);
  if (!s || !s.pagina) throw new Error(`Falta el servicio "${id}" o su "pagina" en js/data.js`);
  return s;
};
const corto = (s) => s.nombre.split(" · ")[0];
const wa = (m) => `https://wa.me/${N.whatsapp}?text=${encodeURIComponent(m)}`;

/* ---------- Datos estructurados ---------- */
const negocio = {
  "@type": "AutoBodyShop", "@id": `${DOM}/#negocio`,
  name: N.nombre, alternateName: `${N.nombre} ${N.lema}`,
  description: "Taller de pintura, latonería, detallado, lujos y accesorios 4x4 en Villavicencio. Distribuidores oficiales de Meguiar's.",
  ...(DOM && { url: `${DOM}/`, logo: `${DOM}/assets/img/logo-ceautos.png`, image: [`${DOM}/assets/img/taller-ceautos.webp`, `${DOM}/assets/img/banner-ceautos.jpg`] }),
  telephone: `+${N.whatsapp}`,
  address: { "@type": "PostalAddress", streetAddress: `${N.direccion}, ${N.barrio}`, addressLocality: "Villavicencio", addressRegion: "Meta", addressCountry: "CO" },
  areaServed: { "@type": "City", name: "Villavicencio" },
  openingHoursSpecification: N.horarioGoogle.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.dias, opens: h.abre, closes: h.cierra })),
  hasMap: N.perfilGoogle, sameAs: Object.values(N.redes),
};
const migas = (ruta) => ({
  "@type": "BreadcrumbList",
  itemListElement: ruta.map(([name, f], i) => ({ "@type": "ListItem", position: i + 1, name, item: url(f) })),
});

function cabeza({ file, title, description, extra = [], ruta }) {
  const grafo = [negocio, ...extra, ...(ruta && DOM ? [migas(ruta)] : [])];
  const img = `${DOM ? DOM + "/" : ""}assets/img/banner-ceautos.jpg`;
  return `<!-- seo: lo escribe tools/generar.mjs -->
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
${DOM ? `  <link rel="canonical" href="${url(file)}">\n  <meta property="og:url" content="${url(file)}">\n` : ""}  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${img}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="es_CO">
  <meta property="og:site_name" content="CEAUTOS">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": grafo }).replace(/</g, "\\u003c")}</script>
  <!-- /seo -->`;
}

/* ---------- Contenido (js/app.js lo reemplaza por la versión interactiva) ---------- */
const tarjeta = (s, c) => `<a class="${c}" href="${s.pagina}" data-svc="${s.id}"><b>${esc(s.nombre)}</b><span class="svc__p">${esc(s.resumen)}</span></a>`;
const producto = (p) => `<article class="prod"><span class="prod__img"><img src="${esc(p.foto)}" alt="${esc([p.nombre, p.marca].filter(Boolean).join(" "))}" width="900" height="900" loading="lazy" decoding="async"></span><span class="prod__t"><small>${esc([p.marca, p.contenido].filter(Boolean).join(" · "))}</small><b class="prod__n">${esc(p.nombre)}</b><span class="prod__d">${esc(p.descripcion)}</span></span></article>`;
const lista = (xs) => `<ul class="checks">${xs.map((x) => `<li><span data-icon="check"></span><span>${esc(x)}</span></li>`).join("")}</ul>`;
const completo = (s) => `<article class="svcfull${s.destacado ? " svcfull--feat" : ""}" id="${s.id}"><h2><a href="${s.pagina}">${esc(s.nombre)}</a></h2><p>${esc(s.descripcion)}</p><h3>Qué incluye</h3>${lista(s.incluye)}<p class="note"><b>Ideal para:</b> ${esc(s.ideal)}</p></article>`;

function rellenar(html, id, contenido) {
  const re = new RegExp(`(<(div|span)[^>]*\\bid="${id}"[^>]*>)(?:<!--g-->[\\s\\S]*?<!--/g-->)?(</\\2>)`);
  if (!re.test(html)) throw new Error(`No encuentro #${id}`);
  return html.replace(re, (_, a, _t, z) => `${a}<!--g-->${contenido}<!--/g-->${z}`);
}
// textos del negocio que app.js pone con data-t
const textos = { direccion: N.direccion, zona: `${N.barrio} · ${N.ciudad}`, telefono: N.telefonoVisible, horario: N.horario, direccionCompleta: `${N.direccion}, ${N.barrio}, ${N.ciudad}`, nServicios: SERVICIOS.length, nProductos: PRODUCTOS.length };
const ponerTextos = (html) => html.replace(/(<(b|small|span) data-t="(\w+)">)[^<]*(<\/\2>)/g, (m, a, _t, k, z) => (k in textos ? a + esc(textos[k]) + z : m));

/* ---------- Páginas que ya existen ---------- */
const BASE = [
  { file: "index.html", title: "CEAUTOS | Pintura, latonería y lujos 4x4 en Villavicencio",
    description: "Taller de pintura y latonería en Villavicencio. También PPF, polarizado, rines, lujos y accesorios 4x4. Distribuidores oficiales de Meguiar's. Cotiza por WhatsApp.",
    extra: DOM ? [{ "@type": "WebSite", "@id": `${DOM}/#sitio`, url: `${DOM}/`, name: "CEAUTOS", inLanguage: "es-CO", publisher: { "@id": negocio["@id"] } }] : [],
    partes: (h) => {
      h = rellenar(h, "serviciosDestacados", SERVICIOS.filter((s) => s.destacado).map((s) => tarjeta(s, "featc")).join(""));
      h = rellenar(h, "serviciosLista", SERVICIOS.filter((s) => !s.destacado).map((s) => tarjeta(s, "svcc")).join(""));
      return rellenar(h, "productos", [...PRODUCTOS].sort((a, b) => !!b.destacado - !!a.destacado).slice(0, 8).map(producto).join(""));
    } },
  { file: "servicios.html", title: "Servicios de pintura, latonería y detallado en Villavicencio | CEAUTOS", miga: "Servicios",
    description: "Servicios de CEAUTOS en Villavicencio: pintura, latonería, retoques, PDR, PPF, polarizado, rines, polichado, lujos y accesorios 4x4. Cotiza por WhatsApp.",
    partes: (h) => rellenar(h, "serviciosCompletos", SERVICIOS.map(completo).join("")) },
  { file: "catalogo.html", title: "Accesorios y productos para carro en Villavicencio | CEAUTOS", miga: "Catálogo",
    description: "Catálogo de CEAUTOS en Villavicencio: cuidado Meguiar's, ambientadores, plumillas, kit de carretera y tiros de arrastre. Pide por WhatsApp.",
    partes: (h) => rellenar(h, "productos", CATEGORIAS.flatMap((c) => PRODUCTOS.filter((p) => p.categoria === c)).map(producto).join("")) },
  { file: "nosotros.html", title: "Nosotros: taller automotriz en Villavicencio | CEAUTOS", miga: "Nosotros",
    description: "Conoce a CEAUTOS, taller de pintura, latonería, lujos y accesorios 4x4 en el barrio El Emporio de Villavicencio. Distribuidores oficiales de Meguiar's.",
    partes: (h) => h },
];
const marcado = /<!-- seo:[\s\S]*?<!-- \/seo -->/;
for (const p of BASE) {
  const antes = leer(p.file);
  if (!marcado.test(antes)) throw new Error(`Faltan las marcas <!-- seo: --> en ${p.file}`);
  const ruta = p.miga && [["Inicio", "index.html"], [p.miga, p.file]];
  escribir(p.file, ponerTextos(p.partes(antes.replace(marcado, () => cabeza({ ...p, ruta })))));
}

/* ---------- Páginas nuevas ---------- */
// toma la cabecera y los scripts de nosotros.html, para que un cambio de fuentes o estilos llegue a todas
const plantilla = leer("nosotros.html");
function pagina(datos, cuerpo, activa) {
  const html = plantilla
    .replace(marcado, () => cabeza(datos))
    .replace('data-page="nosotros"', `data-page="${activa}"`)
    .replace(/(<main[^>]*>\s*<noscript>[\s\S]*?<\/noscript>)[\s\S]*?(<\/main>)/, (_, a, z) => `${a}\n${cuerpo}\n${z}`);
  escribir(datos.file, ponerTextos(html));
}
const encabezado = (ruta, h1, intro, msg) => `<section class="pagehead">
  <div class="wrap">
    <nav class="crumbs" aria-label="Ruta">${ruta.slice(0, -1).map(([t, f]) => `<a href="${f}">${esc(t)}</a><span>/</span>`).join("")}<b>${esc(ruta.at(-1)[0])}</b></nav>
    <h1>${esc(h1)}</h1>
    <p>${esc(intro)}</p>
    <p class="pagehead__cta"><a class="btn btn--wa btn--lg" href="${esc(wa(msg))}" target="_blank" rel="noopener"><span data-icon="whatsapp"></span>Cotizar por WhatsApp</a></p>
  </div>
</section>`;
const visita = `<section class="sec">
  <div class="wrap visit">
    <div>
      <h2>Estamos en El Emporio</h2>
      <p><span data-t="direccionCompleta"></span> · <a href="tel:+${N.whatsapp}">${esc(N.telefonoVisible)}</a></p>
      <p><span data-t="horario"></span></p>
    </div>
    <div class="visit__btns">
      <a class="btn btn--dark btn--lg" href="index.html#ubicacion"><span data-icon="pin"></span>Ver ubicación</a>
      <a class="btn btn--ghost btn--lg" href="servicios.html">Todos los servicios</a>
    </div>
  </div>
</section>`;

for (const p of PAGINAS) {
  const s = servicio(p.id), file = s.pagina;
  const ruta = [["Inicio", "index.html"], ["Servicios", "servicios.html"], [corto(s), file]];
  const extra = [{ "@type": "Service", name: p.h1, serviceType: corto(s), description: p.description, ...(DOM && { url: url(file) }), provider: { "@id": negocio["@id"] }, areaServed: negocio.areaServed }];
  pagina({ file, title: p.title, description: p.description, extra, ruta }, `${encabezado(ruta, p.h1, s.resumen, `Hola CEAUTOS, quiero cotizar: ${s.nombre}. Mi carro es: `)}

<section class="sec">
  <div class="wrap duo duo--top">
    <div>
      <h2>${esc(p.h2)}</h2>
      ${p.texto.map((t) => `<p>${esc(t)}</p>`).join("\n      ")}
    </div>
    <div>
      <h2>Qué incluye</h2>
      ${lista(s.incluye)}
      <p class="note"><b>Ideal para:</b> ${esc(s.ideal)}</p>
    </div>
  </div>
</section>

<section class="sec sec--alt">
  <div class="wrap">
    <header class="sec__head"><h2>Preguntas frecuentes</h2></header>
    <div class="why">
      ${p.faq.map(([q, a]) => `<div class="whyc whyc--faq"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <header class="sec__head"><h2>También te puede servir</h2></header>
    <div class="why">
      ${p.rel.map(servicio).map((r) => `<a class="whyc" href="${r.pagina}"><span class="svc__ic" data-icon="${r.icono}"></span><h3>${esc(r.nombre)}</h3><p>${esc(r.resumen)}</p></a>`).join("\n      ")}
    </div>
  </div>
</section>

${visita.replace('class="sec"', 'class="sec sec--alt"')}`, "servicios");
}

{
  const file = "meguiars-villavicencio.html", prods = PRODUCTOS.filter((p) => p.marca === "Meguiar's");
  const ruta = [["Inicio", "index.html"], ["Catálogo", "catalogo.html"], ["Meguiar's", file]];
  pagina({ file, ...MEGUIARS, ruta }, `${encabezado(ruta, MEGUIARS.h1, MEGUIARS.texto, "Hola CEAUTOS, busco un producto Meguiar's: ")}

${CATEGORIAS.filter((c) => prods.some((p) => p.categoria === c)).map((c, i) => `<section class="sec${i % 2 ? " sec--alt" : ""}">
  <div class="wrap">
    <header class="sec__head"><h2>${esc(c)} Meguiar's</h2></header>
    <div class="why">
      ${prods.filter((p) => p.categoria === c).map((p) => `<article class="whyc"><img src="${esc(p.foto)}" alt="${esc(p.nombre)} Meguiar's" width="900" height="900" loading="lazy" decoding="async"><h3>${esc(p.nombre)} · ${esc(p.contenido)}</h3><p>${esc(p.detalle)}</p></article>`).join("\n      ")}
    </div>
    <p class="seemore"><a class="btn btn--dark btn--lg" href="catalogo.html?q=Meguiar%27s">Armar mi pedido</a></p>
  </div>
</section>`).join("\n\n")}

${visita}`, "catalogo");
}

/* ---------- robots.txt y sitemap.xml ---------- */
const todas = [...BASE.map((p) => p.file), ...PAGINAS.map((p) => servicio(p.id).pagina), "meguiars-villavicencio.html"];
escribir("robots.txt", `User-agent: *\nDisallow: /statics/\nDisallow: /tools/\n${DOM ? `\nSitemap: ${DOM}/sitemap.xml\n` : ""}`);
if (DOM) escribir("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${todas.map((f) => `  <url><loc>${url(f)}</loc></url>`).join("\n")}\n</urlset>\n`);
else { rmSync(new URL("sitemap.xml", raiz), { force: true }); console.warn("Aviso: falta NEGOCIO.dominio en js/data.js; sin él no hay sitemap ni direcciones canónicas."); }
console.log(`${todas.length} páginas listas.`);
