/* CEAUTOS · lógica del sitio (los datos están en js/data.js) */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cop = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
  const wa = (msg) => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(msg)}`;

  /* ---------- Iconos ---------- */
  const ICONS = {
    paint: '<path d="M3 4h13v6H3z"/><path d="M16 7h4v6h-8v3"/><rect x="10.5" y="16" width="3" height="5" rx="1"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    window: '<path d="M3 18v-6l4.5-7H15l6 7v6z"/><path d="M3 12h18M11.5 5v7"/>',
    wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v6.5M12 14.5V21M3.4 9.2l6.2 2M14.4 12.8l6.2 2M6.7 19.3l3.8-5.2M13.5 9.9l3.8-5.2"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15v4M17 17h4M5 3v3M3.5 4.5h3"/>',
    gem: '<path d="M6 3h12l4 6-10 13L2 9z"/><path d="M2 9h20M12 22 8 9l4-6 4 6-4 13"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
    screen: '<rect x="2.5" y="5" width="19" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5M3 17.5l9 5 9-5" />',
    car: '<path d="M5 11l1.6-4.6A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.4L19 11"/><path d="M3 17v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M3 17h18M5.5 17v2.5M18.5 17v2.5"/><path d="M7 14h1.5M15.5 14H17"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.800 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    route: '<circle cx="6" cy="18" r="2.500"/><circle cx="18" cy="6" r="2.500"/><path d="M8.500 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.500"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    tag: '<path d="M3 3h8l10 10-8 8L3 11z"/><circle cx="7.500" cy="7.500" r="1.500"/>',
    bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    play: '<path d="M7 4.500v15l12-7.500z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    whatsapp: '<path d="M21 11.500a8.400 8.400 0 0 1-12.600 7.300L3 20.500l1.700-5.200A8.400 8.400 0 1 1 21 11.500z"/><path d="M9.300 8.300c-.4 3.300 2.900 6.800 6.300 6.700l.9-1.500-2-1.100-.8.800c-.9-.4-1.700-1.200-2.100-2.100l.8-.8-1.100-2z" fill="currentColor" stroke-width="1"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.300" cy="6.700" r=".6" fill="currentColor"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    tiktok: '<path d="M9.500 12a4 4 0 1 0 4 4V3c.5 2.800 2.300 4.600 5 5"/>',
  };
  const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ICONS.sparkles}</svg>`;
  const paintIcons = (root = document) => $$("[data-icon]", root).forEach((el) => { el.innerHTML = icon(el.dataset.icon); el.classList.add("icw"); });

  /* ---------- Partes comunes a todas las páginas ---------- */
  const PAGE = document.body.dataset.page || "inicio";
  const LINKS = [
    { id: "inicio", href: "index.html", txt: "Inicio", ic: "home" },
    { id: "servicios", href: "servicios.html", txt: "Servicios", ic: "wrench" },
    { id: "catalogo", href: "catalogo.html", txt: "Catálogo", ic: "tag" },
    { id: "nosotros", href: "nosotros.html", txt: "Nosotros", ic: "home", soloMenu: true },
    { id: "ubicacion", href: "index.html#ubicacion", txt: "Ubicación", ic: "pin" },
  ];
  function mountChrome() {
    const cur = (l) => (l.id === PAGE ? ' aria-current="page" class="on"' : "");
    document.body.insertAdjacentHTML("afterbegin", `
<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="topbar${PAGE === "inicio" ? "" : " is-solid is-fixed"}" id="topbar">
  <div class="wrap topbar__in">
    <a href="index.html" class="brand" aria-label="CEAUTOS, inicio" translate="no">
      <img class="brand__w" src="assets/img/logo-ceautos.png" alt="CEAUTOS Auto Total Shop" width="900" height="147">
      <img class="brand__d" src="assets/img/logo-ceautos-oscuro.png" alt="CEAUTOS Auto Total Shop" width="900" height="147">
    </a>
    <nav class="nav" aria-label="Principal">${LINKS.filter((l) => l.id !== "inicio").map((l) => `<a href="${l.href}"${cur(l)}>${l.largo || l.txt}</a>`).join("")}</nav>
    <div class="topbar__actions">
      <button class="iconbtn cartbtn" type="button" data-open-cart aria-label="Ver mi pedido">
        <span data-icon="bag"></span><b class="cartbtn__n" data-cart-count hidden>0</b>
      </button>
      <a class="btn btn--wa btn--sm" data-wa="Hola CEAUTOS, quiero una cotización." target="_blank" rel="noopener">
        <span data-icon="whatsapp"></span><span>Cotizar</span>
      </a>
    </div>
  </div>
  <div class="progress" aria-hidden="true"><i id="progreso"></i></div>
</header>`);
    document.body.insertAdjacentHTML("beforeend", `
<section class="cta">
  <div class="wrap cta__in">
    <h2>¿Un golpe, un rayón o ganas de estrenar?</h2>
    <p>Escríbenos y te respondemos con la cotización.</p>
    <a class="btn btn--dark btn--lg" data-wa="Hola CEAUTOS, quiero una cotización." target="_blank" rel="noopener">
      <span data-icon="whatsapp"></span><span data-t="telefono"></span>
    </a>
  </div>
</section>
<footer class="foot">
  <div class="wrap foot__in">
    <img src="assets/img/logo-ceautos.png" alt="CEAUTOS Auto Total Shop" width="900" height="147" loading="lazy">
    <nav class="foot__nav" aria-label="Pie">${LINKS.map((l) => `<a href="${l.href}">${l.largo || l.txt}</a>`).join("")}</nav>
    <p>Centro de reparación de carrocería y pintura automotriz.<br><span data-t="direccionCompleta"></span></p>
    <div class="social">
      <a href="${esc(NEGOCIO.redes.instagram)}" target="_blank" rel="noopener" aria-label="Instagram"><span data-icon="instagram"></span></a>
      <a href="${esc(NEGOCIO.redes.tiktok)}" target="_blank" rel="noopener" aria-label="TikTok"><span data-icon="tiktok"></span></a>
      <a href="${esc(NEGOCIO.redes.facebook)}" target="_blank" rel="noopener" aria-label="Facebook"><span data-icon="facebook"></span></a>
    </div>
    <small translate="no">© ${new Date().getFullYear()} CEAUTOS · Auto Total Shop</small>
  </div>
</footer>
<nav class="tabbar" aria-label="Navegación rápida">${LINKS.filter((l) => !l.soloMenu).map((l) => `<a href="${l.href}" data-tab="${l.id}"${cur(l)}><span data-icon="${l.ic}"></span>${l.txt}</a>`).join("")}</nav>
<p class="vh" id="aviso" role="status" aria-live="polite"></p>
<div class="toast" id="toast" hidden><span id="toastTxt"></span><button type="button" id="toastBtn" hidden></button></div>
<a class="fab" data-wa="Hola CEAUTOS, quiero una cotización." target="_blank" rel="noopener" aria-label="Escribir por WhatsApp"><span data-icon="whatsapp"></span></a>
<button class="orderbar" id="orderbar" type="button" data-open-cart hidden>
  <span><span data-icon="bag"></span> <b data-cart-count>0</b> en tu pedido</span>
  <span class="orderbar__go">Ver y enviar <span data-icon="arrow"></span></span>
</button>
<dialog class="sheet" id="sheet" aria-labelledby="sheetTitle">
  <button class="sheet__x" type="button" data-close aria-label="Cerrar"><span data-icon="x"></span></button>
  <div class="sheet__body" id="sheetBody" tabindex="-1" autofocus></div>
</dialog>
<dialog class="sheet sheet--cart" id="cart" aria-labelledby="cartTitle">
  <button class="sheet__x" type="button" data-close aria-label="Cerrar"><span data-icon="x"></span></button>
  <div class="sheet__body" tabindex="-1" autofocus>
    <p class="kicker">Tu pedido</p>
    <h3 id="cartTitle">Productos seleccionados</h3>
    <ul class="cart__list" id="cartList"></ul>
    <p class="empty" id="cartEmpty">Aún no has agregado productos. <a href="catalogo.html">Ver el catálogo</a>. <button type="button" class="undo" id="cartUndo" hidden>Deshacer vaciado</button></p>
    <label class="field" id="cartCarField">
      <span>¿Para qué carro es? (opcional)</span>
      <input type="text" id="cartCar" name="carro" placeholder="Ej: Mazda 3 2019…" autocomplete="off">
    </label>
    <a class="btn btn--wa btn--lg btn--block" id="cartSend" target="_blank" rel="noopener">
      <span data-icon="whatsapp"></span>Enviar pedido por WhatsApp
    </a>
    <button class="linkbtn" type="button" id="cartClear">Vaciar pedido</button>
  </div>
</dialog>`);
  }
  mountChrome();

  /* ---------- Textos y enlaces del negocio ---------- */
  function fillBusiness() {
    const T = {
      direccion: NEGOCIO.direccion,
      zona: `${NEGOCIO.barrio} · ${NEGOCIO.ciudad}`,
      telefono: NEGOCIO.telefonoVisible,
      horario: NEGOCIO.horario,
      direccionCompleta: `${NEGOCIO.direccion}, ${NEGOCIO.barrio}, ${NEGOCIO.ciudad}`,
      nProductos: PRODUCTOS.length,
      nServicios: SERVICIOS.length,
    };
    $$("[data-t]").forEach((el) => (el.textContent = T[el.dataset.t] ?? ""));
    $$("[data-wa]").forEach((el) => (el.href = wa(el.dataset.wa)));
    if (!$("#mapa")) return;
    if (NEGOCIO.horario) $("#horarioFila").hidden = false;
    const q = encodeURIComponent(NEGOCIO.mapaBusqueda);
    $("#mapa").src = `https://www.google.com/maps?q=${q}&z=16&output=embed`;
    $("#comoLlegar").href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
    $("#llamar").href = `tel:+${NEGOCIO.whatsapp}`;
    $("#verGoogle").href = NEGOCIO.perfilGoogle;
  }

  /* ---------- Hoja de detalle ---------- */
  const sheet = $("#sheet"), sheetBody = $("#sheetBody");
  function openSheet(html) {
    sheetBody.innerHTML = html;
    paintIcons(sheetBody);
    sheet.showModal();
    sheetBody.scrollTop = 0;
  }
  $$("dialog").forEach((d) => {
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
  });

  /* ---------- Servicios ---------- */
  function renderServices() {
    const card = (s, big) => `
      <button type="button" class="${big ? "featc" : "svcc"} reveal" data-svc="${s.id}">
        ${big && s.foto ? `<img class="featc__img" src="${esc(s.foto)}" alt="" loading="lazy">` : ""}
        <span class="svc__ic">${icon(s.icono)}</span>
        <span class="tagl">${esc(s.etiqueta)}</span>
        <b>${esc(s.nombre)}</b>
        <span class="svc__p">${esc(s.resumen)}</span>
        <span class="more">Ver detalle ${icon("arrow")}</span>
      </button>`;
    const feat = $("#serviciosDestacados"), list = $("#serviciosLista"), full = $("#serviciosCompletos"), tick = $("#ticker");
    if (feat) feat.innerHTML = SERVICIOS.filter((s) => s.destacado).map((s) => card(s, true)).join("");
    if (list) list.innerHTML = SERVICIOS.filter((s) => !s.destacado).slice(0, +list.dataset.limit || 99).map((s) => card(s, false)).join("");
    if (tick) tick.innerHTML = [0, 1].map(() => SERVICIOS.map((s) => `<span>${esc(s.nombre)}</span><i></i>`).join("")).join("");
    if (full) {
      $("#serviciosIndice").innerHTML = SERVICIOS.map((s) => `<a class="chip" href="#${s.id}">${esc(s.nombre.split(" · ")[0])}</a>`).join("");
      full.innerHTML = SERVICIOS.map((s) => `
      <article class="svcfull reveal${s.destacado ? " svcfull--feat" : ""}" id="${s.id}">
        ${s.foto ? `<img class="svcfull__img" src="${esc(s.foto)}" alt="${esc(s.nombre)}" loading="lazy">` : ""}
        <header><span class="svc__ic">${icon(s.icono)}</span><div><span class="tagl">${esc(s.etiqueta)}</span><h2>${esc(s.nombre)}</h2></div></header>
        <p>${esc(s.descripcion)}</p>
        <h3>Qué incluye</h3>
        <ul class="checks">${s.incluye.map((i) => `<li>${icon("check")}<span>${esc(i)}</span></li>`).join("")}</ul>
        <p class="note"><b>Ideal para:</b> ${esc(s.ideal)}</p>
        <div class="svcfull__cta">
          <a class="btn btn--wa" href="${wa(`Hola CEAUTOS, quiero cotizar: ${s.nombre}. Mi carro es: `)}" target="_blank" rel="noopener">${icon("whatsapp")}Cotizar</a>
          ${s.verCatalogo ? `<a class="btn btn--ghost" href="catalogo.html">Ver catálogo ${icon("arrow")}</a>` : ""}
        </div>
      </article>`).join("");
    }
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-svc]");
      if (b) openService(b.dataset.svc);
    });
  }
  function openService(id) {
    const s = SERVICIOS.find((x) => x.id === id);
    if (!s) return;
    openSheet(`
      ${s.foto ? `<img class="sheet__img" src="${esc(s.foto)}" alt="${esc(s.nombre)}">` : ""}
      <div class="sheet__top"><span class="svc__ic">${icon(s.icono)}</span><div><p class="kicker">${esc(s.etiqueta)}</p><h3 id="sheetTitle">${esc(s.nombre)}</h3></div></div>
      <p>${esc(s.descripcion)}</p>
      <h4>Qué incluye</h4>
      <ul class="checks">${s.incluye.map((i) => `<li>${icon("check")}<span>${esc(i)}</span></li>`).join("")}</ul>
      <p class="note"><b>Ideal para:</b> ${esc(s.ideal)}</p>
      <div class="sheet__cta">
        <a class="btn btn--wa btn--lg btn--block" href="${wa(`Hola CEAUTOS, quiero cotizar: ${s.nombre}. Mi carro es: `)}" target="_blank" rel="noopener">${icon("whatsapp")}Cotizar este servicio</a>
        ${s.verCatalogo ? `<a class="btn btn--ghost btn--block" href="catalogo.html">Ver catálogo</a>` : ""}
      </div>`);
  }

  /* ---------- Catálogo ---------- */
  const prodsEl = $("#productos");
  const prodLimit = prodsEl ? +prodsEl.dataset.limit || 0 : 0;   // 0 = catálogo completo
  let cat = "Todos", term = "";
  const QS = new URLSearchParams(location.search);
  if (CATEGORIAS.includes(QS.get("cat"))) cat = QS.get("cat");
  if (!prodLimit && QS.get("q")) term = QS.get("q");
  let orden = !prodLimit && ["az", "menor", "mayor"].includes(QS.get("orden")) ? QS.get("orden") : "";
  // los filtros quedan en la dirección: se pueden compartir y sobreviven a "atrás"
  function syncUrl(params) {
    const u = new URLSearchParams(location.search);
    Object.entries(params).forEach(([k, v]) => (v ? u.set(k, v) : u.delete(k)));
    const q = u.toString();
    try { history.replaceState(null, "", location.pathname + (q ? "?" + q : "") + location.hash); } catch {}
  }
  const say = (t) => { const a = $("#aviso"); if (a) { a.textContent = ""; setTimeout(() => (a.textContent = t), 30); } };
  // aviso flotante con una acción opcional (deshacer, ver, etc.)
  let toastTimer;
  function toast(text, label, fn) {
    const t = $("#toast"), b = $("#toastBtn");
    $("#toastTxt").textContent = text;
    b.hidden = !label; b.textContent = label || ""; b.onclick = fn ? () => { fn(); t.hidden = true; } : null;
    t.hidden = false; t.classList.remove("in"); void t.offsetWidth; t.classList.add("in");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), 4500);
    say(text);
  }
  const bump = (el) => { if (!el) return; el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); };
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    ta.style.cssText = "position:fixed;opacity:0"; document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch {}
    ta.remove(); return ok;
  }
  const norm = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function renderChips() {
    const el = $("#chips");
    if (!el) return;
    el.innerHTML = prodLimit
      ? CATEGORIAS.map((c) => `<a class="chip" href="catalogo.html?cat=${encodeURIComponent(c)}">${esc(c)}</a>`).join("")
      : ["Todos", ...CATEGORIAS].map((c) => `<button type="button" class="chip" aria-pressed="${c === cat}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  }
  function renderProducts() {
    if (!prodsEl) return;
    let list = PRODUCTOS.filter((p) => (cat === "Todos" || p.categoria === cat) && (!term || norm(p.nombre + " " + (p.marca || "") + " " + p.categoria + " " + (p.descripcion || "")).includes(norm(term))));
    if (prodLimit) list = [...list.filter((p) => p.destacado), ...list.filter((p) => !p.destacado)].slice(0, prodLimit);
    // los productos sin precio van al final cuando se ordena por precio
    const pr = (p, vacio) => (p.precio ? p.precio : vacio);
    if (orden === "az") list = [...list].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    if (orden === "menor") list = [...list].sort((a, b) => pr(a, Infinity) - pr(b, Infinity));
    if (orden === "mayor") list = [...list].sort((a, b) => pr(b, -1) - pr(a, -1));
    const none = $("#sinProductos"), count = $("#cuentaProductos");
    if (none) none.hidden = list.length > 0;
    if (count) count.textContent = `${list.length} ${list.length === 1 ? "producto" : "productos"}${cat === "Todos" ? "" : ` en ${cat}`}`;
    prodsEl.innerHTML = list.map((p) => {
      const n = cart[p.id] || 0;
      return `
      <article class="prod">
        <button type="button" class="prod__open" data-prod="${p.id}">
          <span class="prod__img">
            ${p.foto ? `<img src="${esc(p.foto)}" alt="" width="900" height="900" loading="lazy" decoding="async">` : `<span class="prod__ph">${icon(p.icono)}</span>`}
            ${p.nuevo ? `<span class="badge">Nuevo</span>` : ""}
          </span>
          <span class="prod__t">
            <small>${esc([p.marca, p.contenido].filter(Boolean).join(" · "))}</small>
            <b class="prod__n">${esc(p.nombre)}</b>
            <span class="prod__d">${esc(p.descripcion || "")}</span>
            <span class="more">Ver detalle ${icon("arrow")}</span>
          </span>
        </button>
        <div class="prod__b">
          <div class="prod__f">
            <span class="price${p.precio ? "" : " price--ask"}">${p.precio ? cop.format(p.precio) : "Consultar precio"}</span>
            ${n ? `<span class="qty"><button type="button" data-dec="${p.id}" aria-label="Quitar uno">${icon("minus")}</button><b>${n}</b><button type="button" data-inc="${p.id}" aria-label="Agregar uno">${icon("plus")}</button></span>`
                : `<button type="button" class="addbtn" data-inc="${p.id}">${icon("plus")}Agregar</button>`}
          </div>
        </div>
      </article>`;
    }).join("");
  }

  /* ---------- Ficha del producto ---------- */
  function openProduct(id) {
    const p = PRODUCTOS.find((x) => x.id === id);
    if (!p) return;
    const n = cart[p.id] || 0, nombre = [p.nombre, p.marca].filter(Boolean).join(" ");
    openSheet(`
      ${p.foto ? `<img class="sheet__prod" src="${esc(p.foto)}" alt="${esc(nombre)}" width="900" height="900">` : ""}
      <p class="kicker">${esc([p.marca || p.categoria, p.contenido].filter(Boolean).join(" · "))}</p>
      <h3 id="sheetTitle">${esc(p.nombre)}</h3>
      <p class="price${p.precio ? "" : " price--ask"}">${p.precio ? cop.format(p.precio) : "Consultar precio"}${p.instalacion ? " · Con instalación" : ""}</p>
      <p>${esc(p.detalle || p.descripcion)}</p>
      ${(p.puntos || []).length ? `<h4>Lo que debes saber</h4><ul class="checks">${p.puntos.map((t) => `<li>${icon("check")}<span>${esc(t)}</span></li>`).join("")}</ul>` : ""}
      <div class="sheet__cta sheet__cta--2">
        <button type="button" class="btn btn--dark btn--lg" data-add="${p.id}">${icon("plus")}${n ? `Agregar otro (${n})` : "Agregar"}</button>
        <a class="btn btn--wa btn--lg" href="${wa(`Hola CEAUTOS, me interesa este producto: ${nombre} (${p.contenido || p.categoria}). ¿Qué precio tiene?`)}" target="_blank" rel="noopener">${icon("whatsapp")}Preguntar</a>
      </div>`);
  }

  /* ---------- Pedido (se guarda entre páginas) ---------- */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem("ceautos_pedido") || "{}") || {}; } catch { cart = {}; }
  Object.keys(cart).forEach((id) => { if (!PRODUCTOS.some((p) => p.id === id)) delete cart[id]; });
  const cartDlg = $("#cart");
  function saveCart() { try { localStorage.setItem("ceautos_pedido", JSON.stringify(cart)); } catch {} }
  function cartCount() { return Object.values(cart).reduce((a, b) => a + b, 0); }
  function renderCart() {
    const n = cartCount();
    $$("[data-cart-count]").forEach((el) => { el.textContent = n; if (el.classList.contains("cartbtn__n")) el.hidden = !n; });
    $("#orderbar").hidden = !n;
    document.body.classList.toggle("has-order", !!n);
    const items = PRODUCTOS.filter((p) => cart[p.id]);
    $("#cartList").innerHTML = items.map((p) => `
      <li><div><b>${esc(p.nombre)}</b><small>${p.precio ? cop.format(p.precio) : "Precio por confirmar"}</small></div>
      <span class="qty"><button type="button" data-dec="${p.id}" aria-label="Quitar uno">${icon("minus")}</button><b>${cart[p.id]}</b><button type="button" data-inc="${p.id}" aria-label="Agregar uno">${icon("plus")}</button></span></li>`).join("");
    $("#cartEmpty").hidden = n > 0;
    if (n) $("#cartUndo").hidden = true;
    ["#cartCarField", "#cartSend", "#cartClear"].forEach((s) => ($(s).hidden = !n));
    updateCartLink();
  }
  function updateCartLink() {
    const items = PRODUCTOS.filter((p) => cart[p.id]);
    const car = $("#cartCar").value.trim();
    const lines = items.map((p) => `• ${cart[p.id]} x ${p.nombre}${p.marca ? ` ${p.marca}` : ""}`).join("\n");
    $("#cartSend").href = wa(`Hola CEAUTOS, quiero cotizar este pedido del catálogo:\n${lines}${car ? `\n\nMi carro: ${car}` : ""}`);
  }
  function bindCatalog() {
    document.addEventListener("click", (e) => {
      const c = e.target.closest("[data-cat]");
      if (c) { cat = c.dataset.cat; syncUrl({ cat: cat === "Todos" ? "" : cat }); renderChips(); renderProducts(); const b = $$("[data-cat]").find((x) => x.dataset.cat === cat); if (b) b.focus(); return; }
      const ver = e.target.closest("[data-prod]"), add = e.target.closest("[data-add]");
      if (ver) { openProduct(ver.dataset.prod); return; }
      if (add) {
        const p = PRODUCTOS.find((x) => x.id === add.dataset.add);
        cart[p.id] = (cart[p.id] || 0) + 1;
        saveCart(); renderProducts(); renderCart(); sheet.close();
        toast(`${p.nombre} está en tu pedido`, "Ver pedido", () => { renderCart(); cartDlg.showModal(); });
        bump($(".cartbtn")); bump($("#orderbar"));
        return;
      }
      const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
      if (inc || dec) {
        const id = inc ? inc.dataset.inc : dec.dataset.dec;
        cart[id] = Math.max(0, (cart[id] || 0) + (inc ? 1 : -1));
        if (!cart[id]) delete cart[id];
        saveCart(); renderProducts(); renderCart();
        const p = PRODUCTOS.find((x) => x.id === id);
        say(`${inc ? "Agregado" : "Quitado"}: ${p ? p.nombre : ""}. ${cartCount()} en tu pedido.`);
        bump($(".cartbtn")); bump($("#orderbar"));
        // al redibujar, el foco vuelve al mismo control
        const again = $(`[data-inc="${id}"]`, (inc || dec).closest("dialog") || prodsEl || document);
        if (again) again.focus({ preventScroll: true });
        return;
      }
      if (e.target.closest("[data-open-cart]")) { renderCart(); cartDlg.showModal(); }
    });
    const s = $("#buscar");
    if (s) { s.value = term; s.addEventListener("input", (e) => { term = e.target.value.trim(); syncUrl({ q: term }); renderProducts(); }); }
    const so = $("#ordenProductos");
    if (so) { so.value = orden; so.addEventListener("change", () => { orden = so.value; syncUrl({ orden }); renderProducts(); }); }
    $("#cartCar").addEventListener("input", updateCartLink);
    // vaciar se puede deshacer
    let antes = null;
    $("#cartClear").addEventListener("click", () => {
      antes = { ...cart }; cart = {}; saveCart(); renderProducts(); renderCart();
      $("#cartUndo").hidden = false; say("Pedido vaciado. Puedes deshacerlo."); $("#cartUndo").focus();
    });
    $("#cartUndo").addEventListener("click", () => {
      if (!antes) return;
      cart = antes; antes = null; saveCart(); renderProducts(); renderCart(); say("Pedido recuperado.");
    });
  }

  /* ---------- Navegación y animaciones ---------- */
  function bindNav() {
    const top = $("#topbar");
    if (PAGE === "inicio") {
      const movil = matchMedia("(max-width: 639.98px)");
      const onScroll = () => top.classList.toggle("is-solid", movil.matches || window.scrollY > 12);
      onScroll();
      movil.addEventListener("change", onScroll);
      window.addEventListener("scroll", onScroll, { passive: true });
      // en el inicio, la pestaña "Ubicación" se marca al llegar a esa sección
      const ub = $("#ubicacion"), tabs = $$(".tabbar a");
      if (ub && "IntersectionObserver" in window) {
        new IntersectionObserver(([en]) => {
          tabs.forEach((t) => t.classList.toggle("on", t.dataset.tab === (en.isIntersecting ? "ubicacion" : "inicio")));
        }, { rootMargin: "-45% 0px -45% 0px" }).observe(ub);
      }
    }
    document.addEventListener("click", (e) => {
      if (e.target.closest("a[href]")) $$("dialog[open]").forEach((d) => d.close());
    });
  }
  function bindReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    els.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 60}ms`; io.observe(el); });
  }
  function rotator() {
    const el = $("#rot");
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = SERVICIOS.map((s) => s.nombre.split(" · ")[0]);
    let i = 0;
    setInterval(() => {
      el.classList.add("out");
      setTimeout(() => { i = (i + 1) % words.length; el.textContent = words[i]; el.classList.remove("out"); }, 280);
    }, 2200);
  }

  /* ---------- Portada en celular: la camioneta que se pinta ---------- */
  function pinta() {
    const el = $("#pinta");
    if (!el) return;
    const car = $(".pinta__car", el), base = $(".pinta__a", el), capa = $(".pinta__b", el), txt = $(".pinta__t", el), wsp = $("#pintaWa");
    const btns = $$("[data-pinta]", el), calm = matchMedia("(prefers-reduced-motion: reduce)"), phone = matchMedia("(max-width: 639.98px)");
    const src = (c) => `assets/img/pinta-${c}.webp`;
    let color = "naranja", turno = 0, raf = 0;
    const listo = (c) => { const i = new Image(); i.src = src(c); return i.decode().catch(() => {}); };
    async function pintar(c, ms) {
      const t = ++turno;
      await listo(c);
      if (t !== turno) return;                    // ya se pidió otro color
      cancelAnimationFrame(raf);
      if (el.classList.contains("pintando")) { base.src = capa.src; el.classList.remove("pintando"); }
      const fin = () => { base.src = src(c); el.classList.remove("pintando"); color = c; };
      el.dataset.color = c;
      if (calm.matches) { fin(); return; }
      capa.src = src(c);
      car.style.setProperty("--p", "-12%");
      car.style.setProperty("--tinta", c === "blanco" ? "#fff" : getComputedStyle(btns.find((b) => b.dataset.pinta === c)).getPropertyValue("--c"));
      el.classList.add("pintando");
      const t0 = performance.now();
      const paso = (n) => {
        const k = Math.max(0, Math.min(1, (n - t0) / ms)), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        car.style.setProperty("--p", -12 + 124 * e + "%");
        if (k < 1) raf = requestAnimationFrame(paso); else fin();
      };
      raf = requestAnimationFrame(paso);
    }
    let elegido = false;
    btns.forEach((b) => b.addEventListener("click", () => {
      const c = b.dataset.pinta, n = b.getAttribute("aria-label");
      elegido = true;
      btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      txt.textContent = `${n}. ¿Así quieres el tuyo?`;
      if (wsp) { wsp.dataset.wa = `Hola CEAUTOS, quiero cotizar la pintura de mi carro en color ${n.toLowerCase()}.`; wsp.href = wa(wsp.dataset.wa); }
      if (el.dataset.color !== c) pintar(c, 700);
    }));
    if (phone.matches) {
      const resto = () => btns.forEach((b) => listo(b.dataset.pinta));   // los demás colores se bajan después
      if (calm.matches) resto();
      else {
        el.dataset.color = "gris"; base.src = src("gris"); el.classList.add("espera");
        const entrar = () => {
          el.classList.remove("espera");
          setTimeout(() => { if (!elegido) pintar("naranja", 1100); resto(); }, 800);
        };
        const ya = () => listo("gris").then(() => requestAnimationFrame(() => requestAnimationFrame(entrar)));
        document.documentElement.classList.contains("intro") ? document.addEventListener("intro:fin", ya, { once: true }) : ya();
      }
    }
    // mientras el botón de la portada está a la vista, el botón flotante de WhatsApp no estorba
    if (wsp && "IntersectionObserver" in window) {
      document.body.classList.add("en-portada");
      new IntersectionObserver(([en]) => document.body.classList.toggle("en-portada", en.isIntersecting), { rootMargin: "-60px 0px 0px" }).observe(wsp);
    }
  }

  /* ---------- Antes y después: sección del choque ---------- */
  function beforeAfter(box) {
    const range = $(".ba__range", box);
    const HOME = 50;                              // donde descansa la línea
    let p = HOME, raf = 0;
    const set = (v) => {                          // v: en qué % del ancho va la línea
      p = Math.max(0, Math.min(100, v));
      box.style.setProperty("--p", p + "%");
      box.style.setProperty("--ta", Math.max(0, Math.min(1, (p - 22) / 10)));
      box.style.setProperty("--td", Math.max(0, Math.min(1, (72 - p) / 10)));
      range.value = Math.round(p);
      range.setAttribute("aria-valuetext", `${Math.round(100 - p)} % del después a la vista`);
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    function to(v, ms, next) {
      stop();
      if (calm.matches) { set(v); return; }
      const a = p, t0 = performance.now();
      const step = (t) => {
        const k = Math.max(0, Math.min(1, (t - t0) / ms)), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        set(a + (v - a) * e);
        if (k < 1) raf = requestAnimationFrame(step); else { raf = 0; if (next) next(); }
      };
      raf = requestAnimationFrame(step);
    }
    // entrada: se ve dañado, la línea lo barre hasta dejarlo terminado y vuelve a su sitio
    if (!calm.matches && "IntersectionObserver" in window) {
      set(112);
      let touched = false, wait = 0;
      const run = () => { wait = setTimeout(() => { if (!touched) to(0, 1300, () => { wait = setTimeout(() => { if (!touched) to(HOME, 750); }, 650); }); }, 450); };
      const off = () => { touched = true; clearTimeout(wait); };
      box.addEventListener("pointerdown", off, { once: true });
      range.addEventListener("input", off, { once: true });
      // espera a que la sección se vea casi completa
      const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { io.disconnect(); if (!touched) run(); } }, { threshold: 0.7 });
      io.observe(box);
    } else set(HOME);

    // arrastrar mueve la línea; un toque la lleva hasta ese punto. Deslizar hacia abajo sigue moviendo la página
    let id = null, x0 = 0, y0 = 0, moved = false;
    const at = (e) => { const r = box.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
    box.addEventListener("pointerdown", (e) => {
      if (id !== null || e.button) return;
      id = e.pointerId; x0 = e.clientX; y0 = e.clientY; moved = false; stop();
      try { box.setPointerCapture(id); } catch {}
    });
    box.addEventListener("pointermove", (e) => {
      if (e.pointerId !== id) return;
      if (!moved && Math.abs(e.clientX - x0) < 4) return;
      moved = true; set(at(e));
    });
    box.addEventListener("pointerup", (e) => { if (e.pointerId !== id) return; id = null; if (!moved && Math.abs(e.clientY - y0) < 10) to(at(e), 420); else if (p > 100) to(HOME, 420); });
    box.addEventListener("pointercancel", (e) => { if (e.pointerId !== id) return; id = null; if (p > 100) to(HOME, 420); });
    range.addEventListener("input", () => { stop(); set(+range.value); });
  }

  /* ---------- Videos del hero ---------- */
  function heroVideos() {
    const vids = $$(".hero__v"), btn = $("#heroPause"), hero = $(".hero");
    if (!vids.length || !btn) return;
    const bars = $$(".hero__bars i"), rail = $("#heroVids"), cards = $$(".hero__card");
    const wide = matchMedia("(min-width: 640px)");
    const conn = navigator.connection || {};
    // sin movimiento o con ahorro de datos: quedan las portadas hasta que la persona pulse reproducir
    let paused = matchMedia("(prefers-reduced-motion: reduce)").matches || !!conn.saveData;
    let visible = true, i = 0;
    const load = (v) => { if (!v.getAttribute("src")) { v.src = v.dataset.src; v.load(); } };
    const play = (v) => { load(v); const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    function apply() {
      const run = !paused && visible;
      vids.forEach((v, k) => {
        if (wide.matches) {                       // tres columnas: todos en bucle
          v.loop = true; v.classList.add("on");
          run ? play(v) : v.pause();
        } else {                                  // celular: uno tras otro
          v.loop = false; v.classList.toggle("on", k === i);
          if (cards[k]) cards[k].classList.toggle("on", k === i);
          k === i && run ? play(v) : v.pause();
        }
      });
      btn.setAttribute("aria-pressed", String(paused));
      btn.setAttribute("aria-label", paused ? "Reproducir videos" : "Pausar videos");
      btn.innerHTML = icon(paused ? "play" : "pause");
    }
    vids.forEach((v, k) => {
      v.addEventListener("ended", () => {
        if (wide.matches || k !== i) return;
        go(k + 1, true);
      });
      v.addEventListener("timeupdate", () => {
        if (!wide.matches && k === i && v.duration && bars[k]) bars[k].style.transform = `scaleX(${Math.min(1, v.currentTime / v.duration)})`;
      });
      // cuando uno ya está andando, se adelanta la descarga del siguiente
      v.addEventListener("playing", () => { if (!wide.matches) load(vids[(k + 1) % vids.length]); }, { once: true });
    });
    btn.addEventListener("click", () => { paused = !paused; apply(); });
    wide.addEventListener("change", apply);
    // celular: los videos van en un carrusel; suena el que está al frente
    let lock = 0;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    function show(k) {
      i = (k + vids.length) % vids.length;
      bars.forEach((b, n) => (b.style.transform = `scaleX(${n < i ? 1 : 0})`));
      try { vids[i].currentTime = 0; } catch {}
      apply();
    }
    function go(k, auto) {
      show(k);
      if (wide.matches || !rail || !cards[i]) return;
      // al pasar solo de video no se mueve la página si la portada ya no está a la vista
      if (auto && !visible) return;
      lock = Date.now() + 700;
      const c = cards[i], left = c.offsetLeft - rail.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft || 0);
      rail.scrollTo({ left: Math.max(0, left), behavior: calm.matches ? "auto" : "smooth" });
    }
    $$("[data-hv]").forEach((b) => b.addEventListener("click", () => go(+b.dataset.hv)));
    cards.forEach((c, k) => c.addEventListener("click", () => { if (!wide.matches && k !== i) go(k); }));
    if (rail) {
      let tick = 0;
      rail.addEventListener("scroll", () => {
        if (wide.matches || tick || Date.now() < lock) return;
        tick = setTimeout(() => {
          tick = 0;
          const r = rail.getBoundingClientRect();
          let best = i, area = 0;
          cards.forEach((c, k) => {
            const b = c.getBoundingClientRect(), w = Math.min(b.right, r.right) - Math.max(b.left, r.left);
            if (w > area + 1) { area = w; best = k; }
          });
          if (best !== i) show(best);
        }, 80);
      }, { passive: true });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; apply(); }, { threshold: 0.1 }).observe(rail || hero);
    }
    document.addEventListener("visibilitychange", () => { visible = !document.hidden; apply(); });
    apply();
  }

  /* ---------- Marcas ---------- */
  function renderBrands() {
    const el = $("#marcasLista");
    if (!el || typeof MARCAS === "undefined") return;
    if (!MARCAS.length) { el.closest("section").hidden = true; return; }
    el.innerHTML = MARCAS.map((m) => `
      <li class="brand-c reveal">
        <img src="${esc(m.logo)}" alt="${esc(m.nombre)}" loading="lazy" translate="no">
        ${m.tipo ? `<small>${esc(m.tipo)}</small>` : ""}
      </li>`).join("");
  }

  /* ---------- Barra de avance de lectura ---------- */
  function progress() {
    const bar = $("#progreso");
    if (!bar) return;
    let tick = false;
    const upd = () => { tick = false; const max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`; };
    window.addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  /* ---------- Página de servicios: el índice marca dónde vas ---------- */
  function serviceSpy() {
    const idx = $("#serviciosIndice");
    if (!idx || !("IntersectionObserver" in window)) return;
    const links = $$("a", idx);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => {
          const on = a.getAttribute("href") === "#" + en.target.id;
          a.classList.toggle("on", on);
          if (on) idx.scrollTo({ left: a.offsetLeft - idx.offsetLeft - 16, behavior: "smooth" });
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    $$(".svcfull").forEach((s) => io.observe(s));
  }

  /* ---------- Copiar dirección ---------- */
  function copyAddress() {
    const b = $("#copiarDir");
    if (b) b.addEventListener("click", () => copyText(`${NEGOCIO.direccion}, ${NEGOCIO.barrio}, ${NEGOCIO.ciudad}`).then((ok) => toast(ok ? "Dirección copiada" : "No se pudo copiar la dirección")));
  }

  /* ---------- Arranque ---------- */
  renderServices();
  renderChips();
  renderProducts();
  renderBrands();
  fillBusiness();
  paintIcons();
  renderCart();
  bindCatalog();
  bindNav();
  bindReveal();
  rotator();
  pinta();
  $$("[data-ba]").forEach(beforeAfter);
  heroVideos();
  progress();
  serviceSpy();
  copyAddress();
})();
