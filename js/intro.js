/* Animación del logo: sale al entrar y cada vez que se cambia de pestaña.
   La primera de la visita va completa; las siguientes, en versión corta.
   Va justo después de <body> para tapar la página antes de que se pinte. */
(function () {
  var root = document.documentElement;
  var calma = matchMedia("(prefers-reduced-motion: reduce)");
  var evs = ["pointerdown", "wheel", "keydown"], actual = null;
  var HTML =
    '<div class="splash__o"></div><div class="splash__w"><div class="splash__logo">' +
    '<div class="splash__n">' +
    '<img class="splash__base" src="assets/img/intro-nombre.webp" alt="" width="900" height="98">' +
    '<img class="splash__c1" src="assets/img/intro-nombre-naranja.webp" alt="" width="900" height="98">' +
    '<img class="splash__c2" src="assets/img/intro-nombre.webp" alt="" width="900" height="98"></div>' +
    '<div class="splash__t"><img src="assets/img/intro-lema.webp" alt="" width="900" height="49"></div></div></div>';

  function mostrar(corta) {
    if (calma.matches || actual) return;      // respeta "reducir movimiento"
    var el = document.createElement("div"), fuera = false;
    actual = el;
    el.className = "splash" + (corta ? " splash--corta" : "");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = HTML;
    root.classList.add("intro");
    document.body.appendChild(el);
    function salir() {
      if (fuera) return;
      fuera = true;
      evs.forEach(function (n) { removeEventListener(n, salir); });
      el.classList.add("out");
      root.classList.remove("intro");
      document.dispatchEvent(new Event("intro:fin"));   // la portada arranca su animación
      actual = null;
      setTimeout(function () { el.remove(); }, 900);
    }
    function empezar() {
      if (fuera || el.classList.contains("go")) return;
      el.classList.add("go");
      setTimeout(salir, corta ? 950 : 1950);
    }
    // tocar, deslizar o cualquier tecla la salta
    evs.forEach(function (n) { addEventListener(n, salir, { passive: true }); });
    // arranca cuando el logo está listo; si la red está lenta no espera más de 1 segundo
    Promise.all([].map.call(el.querySelectorAll("img"), function (i) { return i.decode(); })).then(empezar, empezar);
    setTimeout(empezar, 1000);
  }

  var vista = false;
  try { vista = !!sessionStorage.getItem("ceautos_intro"); sessionStorage.setItem("ceautos_intro", "1"); } catch (e) {}
  mostrar(vista);

  // "Ubicación" es una sección del inicio: si ya se está ahí no hay cambio de página, así que se lanza a mano
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".tabbar a, .nav a");
    if (a && a.hash && a.pathname === location.pathname && !e.ctrlKey && !e.metaKey && !e.shiftKey) mostrar(true);
  });
  // al volver con "atrás" el navegador restaura la página sin recargarla
  addEventListener("pageshow", function (e) { if (e.persisted) mostrar(true); });
})();
