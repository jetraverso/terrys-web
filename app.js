// Terry's Burgers SPA interactions (no frameworks)
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];

/* ------------------------------------------------------------------ */
/* DATA – Burgers & Personajes                                          */
/* Editá aquí los nombres, descripciones, ingredientes e historias     */
/* ------------------------------------------------------------------ */
const data = {
  burgers: [
    {
      id: "terry",
      name: "Terry",
      tag: "El clásico que no falla",
      img: "assets/img/burgers/terry.jpg",
      desc: "Elaborada con pan brioche suave y ligeramente dulce que realza cada bocado. En su interior nuestro blend de carne smasheado con doble queso cheddar.",
      bullets: [
        { name: "Pan brioche",  img: "assets/img/ingredientes/pan-brioche-top.png" },
        { name: "Cheddar x2",   img: "assets/img/ingredientes/cheddar.png" },
        { name: "Carne smash",  img: "assets/img/ingredientes/carne-smash.png" },
        { name: "Pan brioche",  img: "assets/img/ingredientes/pan-brioche-bottom.png" }
      ],
      character: {
        name: "Terry",
        img: "assets/img/personajes/terry.webp",
        story: "El personaje nace como un homenaje a los dos hermanos que dieron vida a la marca: Matías y Clara, fundadores y creadores de Terry’s Burgers. Desde pequeños, solían llamarse de manera cariñosa “Ter” o “Terry”, un apodo que con el tiempo se convirtió en su seña de identidad."
      }
    },
    {
      id: "torch",
      name: "Torch",
      tag: "El clásico potenciado",
      img: "assets/img/burgers/torch.jpg",
      desc: "Elaborada con pan brioche y nuestro blend de carne smasheado con doble queso cheddar y panceta crujiente.",
      bullets: [
        { name: "Pan brioche",  img: "assets/img/ingredientes/pan-brioche-top.png" },
        { name: "Bacon",        img: "assets/img/ingredientes/bacon.png" },
        { name: "Cheddar x2",   img: "assets/img/ingredientes/cheddar.png" },
        { name: "Carne smash",  img: "assets/img/ingredientes/carne-smash.png" },
        { name: "Pan brioche",  img: "assets/img/ingredientes/pan-brioche-bottom.png" }
      ],
      character: {
        name: "Torch",
        img: "assets/img/personajes/torch.webp",
        story: "El nombre nace de una variante cariñosa del apodo con el que Matías suele llamar a Clara, y este personaje refleja su esencia. Como cofundadora de Terry’s, Clara es la mente estratégica: organizada, precisa y siempre enfocada en los números. Representa el equilibrio perfecto entre pasión y planificación, entre sabor y estructura."
      }
    },
    {
      id: "russel",
      name: "Russel",
      tag: "La más fresquita",
      img: "assets/img/burgers/russel.jpg",
      desc: "Elaborada con pan brioche, cheddar y nuestro blend de carne smasheado. Con Tomate fresco, lechuga crujiente y una salsa mil islas que le aporta un sabor cremoso, ligeramente dulce y ácido.",
      bullets: [
        { name: "Pan brioche",    img: "assets/img/ingredientes/pan-brioche-top.png" },
        { name: "Salsa mil isla", img: "assets/img/ingredientes/salsa-mil-isla.png" },
        { name: "Lechuga",        img: "assets/img/ingredientes/lechuga.png" },
        { name: "Tomate",         img: "assets/img/ingredientes/tomate.png" },
        { name: "Cheddar",        img: "assets/img/ingredientes/cheddar.png" },
        { name: "Carne smash",    img: "assets/img/ingredientes/carne-smash.png" },
        { name: "Pan brioche",    img: "assets/img/ingredientes/pan-brioche-bottom.png" }
      ],
      character: {
        name: "Russel",
        img: "assets/img/personajes/russel.webp",
        story: "El personaje encarna la personalidad de Matías: alegre, creativo y siempre con una sonrisa. Como cofundador, Matias es el chef que se atreve a innovar, combinar sabores y a sorprender con su toque especial que convierte cada hamburguesa en una experiencia única. Russel representa la pasión y la energía."
      }
    },
    {
      id: "zulma",
      name: "Zulma",
      tag: "La abuela",
      img: "assets/img/burgers/zulma.jpg",
      desc: "La receta de casa de toda la vida. Hecha con el cariño y la sazón que solo la experiencia da.",
      bullets: [
        { name: "Pan brioche", img: "assets/img/ingredientes/pan-brioche-top.png" },
        { name: "Cheddar",     img: "assets/img/ingredientes/cheddar.png" },
        { name: "Carne smash", img: "assets/img/ingredientes/carne-smash.png" },
        { name: "Cebolla",     img: "assets/img/ingredientes/cebolla.png" },
        { name: "Mostaza",     img: "assets/img/ingredientes/mostaza.png" },
        { name: "Ketchup",     img: "assets/img/ingredientes/ketchup.png" },
        { name: "Pan brioche", img: "assets/img/ingredientes/pan-brioche-bottom.png" }
      ],
      character: {
        name: "Zulma",
        img: "assets/img/personajes/zulma.webp",
        story: "El personaje nació en representación de la madre de Matías y Clara, el pilar que impulsó y acompaño a los hermanos en sus primeros pasos. Su apoyo fue fundamental en los inicios, cuando el proyecto nació en su casa y sigue siendo una guía constante."
      }
    },
    {
      id: "rumpy",
      name: "Rumpy",
      tag: "Homenaje a la Fried Onion",
      img: "assets/img/burgers/rumpy.jpg",
      desc: "Elaborada con pan brioche, cheddar y nuestro blend de carne de 100g smasheado con cebolla cortada en tiras finitas, que se carameliza en la plancha con sus propios jugos.",
      bullets: [
        { name: "Pan brioche",      img: "assets/img/ingredientes/pan-brioche-top.png" },
        { name: "Cheddar",          img: "assets/img/ingredientes/cheddar.png" },
        { name: "Carne smash",      img: "assets/img/ingredientes/carne-smash.png" },
        { name: "Cebolla smashada", img: "assets/img/ingredientes/cebolla-smashada.png" },
        { name: "Pan brioche",      img: "assets/img/ingredientes/pan-brioche-bottom.png" }
      ],
      character: {
        name: "Rumpy",
        img: "assets/img/personajes/rumpy.webp",
        story: "Rumpi es el fiel compañero de Matías y Clara, un adorable golden retriever que siempre ha formado parte de la familia. Un perro humanizado, de carácter alegre y leal que representa la buena vibra y calidez de Terry´s."
      }
    },
    {
      id: "buba",
      name: "Buba",
      tag: "La bomba",
      img: "assets/img/burgers/buba.jpg",
      desc: "Elaborada con pan brioche, cheddar y nuestro blend de carne smasheado. Con dos bastones de muzarela fritos que le aportan una explosión de sabor y con salsa barbacoa que le da un contraste dulce.",
      bullets: [
        { name: "Pan brioche",          img: "assets/img/ingredientes/pan-brioche-top.png" },
        { name: "Salsa barbacoa",       img: "assets/img/ingredientes/salsa-barbacoa.png" },
        { name: "Stick de mozzarellas x2", img: "assets/img/ingredientes/stick-mozzarella.png" },
        { name: "Cheddar",              img: "assets/img/ingredientes/cheddar.png" },
        { name: "Carne smash",          img: "assets/img/ingredientes/carne-smash.png" },
        { name: "Pan brioche",          img: "assets/img/ingredientes/pan-brioche-bottom.png" }
      ],
      character: {
        name: "Buba",
        img: "assets/img/personajes/buba.webp",
        story: "Esta burger nació como una edición especial en honor a la abuela paterna de los hermanos que falleció al poco tiempo de abrir la hamburguesería. El apodo fue inventado por Clara cuando era chiquita y quedo como su identidad. Ahora es un sello distintivo que nos acompaña siempre."
      }
    }
  ]
};

/* ------------------------------------------------------------------ */
/* IMAGEN con fallback                                                  */
/* ------------------------------------------------------------------ */
/* Fotos que se cargan cuando la persona se acerca (no todas al abrir la página).
   El scroll está en <body>, por eso se lo pasa como raíz: si no, el margen no cuenta. */
function cuandoSeAcerque(el, fn, margen = 600){
  if (!("IntersectionObserver" in window)) return fn();
  const io = new IntersectionObserver(vistas => {
    if (vistas.some(v => v.isIntersecting)){ io.disconnect(); fn(); }
  }, { root: desplazable() === document.body ? document.body : null, rootMargin: `${margen}px 0px` });
  io.observe(el);
}
function setupFotosCerca(){
  $$("main section").forEach(s => {
    const fotos = $$("img[loading='lazy']", s);
    if (fotos.length) cuandoSeAcerque(s, () => fotos.forEach(f => { f.loading = "eager"; }), 900);
  });
}

function safeImg(imgEl, fallbackText){
  imgEl.onerror = () => {
    imgEl.style.display = "none";
    const ph = document.createElement("div");
    ph.className = "imgPlaceholder";
    ph.textContent = fallbackText || "Falta imagen";
    imgEl.parentElement?.appendChild(ph);
  };
}

/* ------------------------------------------------------------------ */
/* PRODUCTOS – tabs + stage con sliding cards                          */
/* ------------------------------------------------------------------ */
function setupProductos(){
  const tabsEl    = document.getElementById("prodTabs");
  const stage     = document.getElementById("prodStage");
  const cardBurger = document.getElementById("cardBurger");

  if (!tabsEl || !stage) return;

  const prodRight = cardBurger.querySelector(".prod-right");

  let currentIdx = 0;

  /* -- Build tabs -------------------------------------------------- */
  data.burgers.forEach((b, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "prod-tab";
    btn.setAttribute("role", "tab");
    btn.dataset.idx = i;
    btn.innerHTML = `<span>${b.name}</span>`;
    btn.addEventListener("click", () => tocarPestana(i));
    tabsEl.appendChild(btn);
  });

  function getTabs(){
    return Array.from(tabsEl.querySelectorAll(".prod-tab"));
  }

  /* -- Fill burger data -------------------------------------------- */
  function populateBurger(b){
    document.getElementById("prodTag").textContent  = b.tag;
    document.getElementById("prodName").textContent = b.name;
    document.getElementById("prodDesc").textContent = b.desc;
    document.getElementById("prodCharHint").textContent = b.character.name;

    const ul = document.getElementById("prodIngList");
    ul.innerHTML = "";
    b.bullets.forEach((item, n) => {
      const li = document.createElement("li");
      li.className = "prod-ing-item";
      li.style.setProperty("--i", n);

      const img = document.createElement("img");
      img.src   = item.img;
      img.alt   = item.name;
      img.className = "prod-ing-img";
      img.onerror = () => { img.style.visibility = "hidden"; };

      const arrow = document.createElement("span");
      arrow.className = "prod-ing-arrow";
      arrow.textContent = "→";

      const label = document.createElement("span");
      label.className = "prod-ing-name";
      label.textContent = item.name;

      li.appendChild(img);
      li.appendChild(arrow);
      li.appendChild(label);
      ul.appendChild(li);
    });

    // Character card
    document.getElementById("prodCharName").textContent  = b.character.name;
    document.getElementById("prodCharStory").textContent = b.character.story;
  }

  /* -- Modo: burger o personaje -------------------------------------
     Se mantiene al pasar de una burger a otra. En modo personaje las
     pestañas de arriba se ponen blancas con letra negra. */
  const enPersonaje = () => stage.classList.contains("showChar");
  function setModo(personaje){
    if (personaje) verIngredientes(false);
    stage.classList.toggle("showChar", personaje);
    tabsEl.classList.toggle("isChar", personaje);
  }
  function tocarPestana(i){
    if (i === currentIdx) setModo(!enPersonaje());   // la misma: burger ↔ personaje
    else selectBurger(i);                            // otra: misma vista, otra burger
  }

  /* -- Fotos de las burgers: las 6 cargadas una encima de la otra ----
     Cambiar de burger = apagar una y prender otra (fundido + leve acercamiento).
     No se copia nada ni se cambia la imagen en el momento: no hay saltos. */
  const fotoBtn = document.getElementById("prodImgBtn");
  const fotoBase = document.getElementById("prodBurgerImg");
  const fotos = data.burgers.map((b, i) => {
    const f = i === 0 ? fotoBase : document.createElement("img");
    f.classList.add("prod-photo");
    cuandoSeAcerque(stage, () => { f.src = b.img; });
    f.alt = `Hamburguesa ${b.name}`;
    f.decoding = "async";
    if (i > 0){ f.setAttribute("aria-hidden", "true"); fotoBase.after(f); }
    safeImg(f, b.name);
    return f;
  });
  const charBase = document.getElementById("prodCharImg");
  const charFotos = data.burgers.map((b, i) => {
    const f = i === 0 ? charBase : document.createElement("img");
    f.classList.add("prod-photo");
    cuandoSeAcerque(stage, () => { f.src = b.character.img; }, 0);   // recién con Productos a la vista
    f.alt = `Personaje ${b.character.name}`;
    f.decoding = "async";
    if (i > 0){ f.setAttribute("aria-hidden", "true"); charBase.parentElement.appendChild(f); }
    safeImg(f, b.character.name);
    return f;
  });
  const charRight = document.querySelector("#cardChar .prod-right");

  /* -- Select a burger by index ------------------------------------
     modo: true = personaje, false = burger, sin pasar = el que se está viendo. */
  let sliding = false, cambio = 0;
  function selectBurger(idx, animate = true, modo){
    const personaje = modo ?? enPersonaje();
    if (animate && idx === currentIdx && personaje === enPersonaje()) return;
    const b = data.burgers[idx];

    getTabs().forEach((t, i) => {
      t.classList.toggle("isActive", i === idx);
      t.setAttribute("aria-selected", i === idx ? "true" : "false");
    });
    const tab = getTabs()[idx];
    if (tab) tabsEl.scrollTo({ left: tab.offsetLeft - (tabsEl.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    currentIdx = idx;

    // fotos de burger y de personaje: se prende la de esta burger
    const todas = fotos.concat(charFotos);
    if (!animate) todas.forEach(f => (f.style.transition = "none"));   // al cargar: sin fundido desde negro
    [fotos, charFotos].forEach(lista => lista.forEach((f, i) => {
      f.classList.toggle("isOn", i === idx);
      if (i === idx) f.removeAttribute("aria-hidden"); else f.setAttribute("aria-hidden", "true");
    }));
    if (!animate){ void fotoBtn.offsetWidth; todas.forEach(f => (f.style.transition = "")); }

    const token = ++cambio;
    const cambiaModo = personaje !== enPersonaje();
    if (!animate || REDUCED_MOTION || !prodRight.animate || cambiaModo){
      // el recuadro que está oculto se actualiza directo y después se cruzan con su fundido
      verIngredientes(false); populateBurger(b); setModo(personaje); sliding = false; return;
    }

    // Texto de la vista actual: se apaga en el lugar, cambia mientras no se ve y vuelve.
    const col = personaje ? charRight : prodRight;
    sliding = true;
    [prodRight, charRight].forEach(c => c.getAnimations().forEach(a => a.cancel()));
    const fuera = col.animate([{ opacity: 1, filter: "blur(0)" }, { opacity: 0, filter: "blur(3px)" }],
      { duration: 260, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" });
    let hecho = false;
    const cambiarTexto = () => {
      if (hecho || token !== cambio) return;      // llegó otro clic: manda el último
      hecho = true;
      const paneles = prodRight.querySelectorAll(".prod-panel");
      paneles.forEach(p => (p.style.transition = "none"));   // a la descripción sin verse deslizar
      verIngredientes(false);
      populateBurger(b);
      void prodRight.offsetWidth;
      paneles.forEach(p => (p.style.transition = ""));
      fuera.cancel();
      const dentro = col.animate(
        [{ opacity: 0, filter: "blur(3px)", translate: "0 10px" }, { opacity: 1, filter: "blur(0)", translate: "0 0" }],
        { duration: 520, easing: "cubic-bezier(0,0,.2,1)" });
      const fin = () => { if (token === cambio) sliding = false; };
      dentro.onfinish = fin;
      setTimeout(fin, 700);
    };
    fuera.onfinish = cambiarTexto;
    setTimeout(cambiarTexto, 320);                  // por si la pestaña quedó en segundo plano
  }

  /* -- Deslizar con el dedo / flechas del teclado ------------------- */
  let x0 = null, y0 = null;
  stage.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    const n = data.burgers.length;
    selectBurger((currentIdx + (dx < 0 ? 1 : -1) + n) % n);
  }, { passive: true });
  tabsEl.addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = data.burgers.length, i = (currentIdx + (e.key === "ArrowRight" ? 1 : -1) + n) % n;
    selectBurger(i); getTabs()[i]?.focus();
  });

  /* -- Ingredientes: un clic en la burger los abre, otro los cierra -- */
  const imgBtn = document.getElementById("prodImgBtn");
  const imgLabel = imgBtn?.querySelector(".prod-img-label");
  function verIngredientes(si){
    prodRight.classList.toggle("showIng", si);
    if (imgLabel) imgLabel.textContent = si ? "Ocultar ingredientes" : "Ver ingredientes";
    imgBtn?.setAttribute("aria-label", si ? "Ocultar ingredientes" : "Ver ingredientes");
    imgBtn?.setAttribute("aria-expanded", si ? "true" : "false");
  }
  imgBtn?.addEventListener("click", () => verIngredientes(!prodRight.classList.contains("showIng")));
  document.getElementById("prodIngClose")?.addEventListener("click", () => verIngredientes(false));

  /* -- Character card switch --------------------------------------- */
  document.getElementById("prodToChar")?.addEventListener("click", () => setModo(true));
  document.getElementById("prodToBurger")?.addEventListener("click", () => setModo(false));

  /* -- Carrusel automático ------------------------------------------
     Si nadie toca nada pasa a la siguiente burger (solo la foto de la burger; ingredientes
     y personaje se ven solo si alguien los toca).
     Se frena con el mouse encima, al tocar algo (vuelve a los 12 s de no tocar),
     si la sección no está en pantalla o la pestaña está en segundo plano. */
  const PASO = 6500, QUIETO = 12000;
  const bar = document.createElement("div");
  bar.className = "prod-progress isPaused";
  bar.innerHTML = "<span></span>";
  stage.appendChild(bar);
  let encima = false, quietoHasta = 0, timer = null;

  function puedeAvanzar(){
    if (REDUCED_MOTION || document.hidden || encima || sliding || Date.now() < quietoHasta) return false;
    const r = stage.getBoundingClientRect();
    const visible = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
    return visible > r.height * .6;
  }
  function avanzar(){
    verIngredientes(false);
    selectBurger((currentIdx + 1) % data.burgers.length, true, false);
  }
  function programar(){
    clearTimeout(timer);
    if (!puedeAvanzar()){
      bar.classList.remove("isRun"); bar.classList.add("isPaused");
      timer = setTimeout(programar, 600);
      return;
    }
    bar.classList.remove("isPaused", "isRun");
    void bar.offsetWidth;                       // reinicia la barra
    bar.style.setProperty("--dur", PASO + "ms");
    bar.classList.add("isRun");
    timer = setTimeout(() => { if (puedeAvanzar()) avanzar(); programar(); }, PASO);
  }
  function tocar(){ quietoHasta = Date.now() + QUIETO; programar(); }
  [stage, tabsEl].forEach(el => {
    el.addEventListener("pointerdown", tocar);
    el.addEventListener("keydown", tocar);
    el.addEventListener("pointerenter", e => { if (e.pointerType === "mouse"){ encima = true; programar(); } });
    el.addEventListener("pointerleave", e => { if (e.pointerType === "mouse"){ encima = false; programar(); } });
  });
  document.addEventListener("visibilitychange", programar);

  /* -- Init -------------------------------------------------------- */
  selectBurger(0, false, false);
  if (!REDUCED_MOTION) programar();
}

/* ------------------------------------------------------------------ */
/* MODAL CARTA                                                          */
/* ------------------------------------------------------------------ */
function modal(open){
  const m = $("#modal");
  if (!m) return;
  if (open){
    m.hidden = false;
    m.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  } else {
    m.hidden = true;
    m.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
}

/* ------------------------------------------------------------------ */
/* MOBILE MENU                                                          */
/* ------------------------------------------------------------------ */
function setupMobileMenu(){
  const btn  = $("#burgerBtn");
  const menu = $("#mobileMenu");
  if (!btn || !menu) return;

  const close = () => {
    btn.setAttribute("aria-expanded", "false");
    menu.hidden = true;
  };

  btn.addEventListener("click", () => {
    const isOpen = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
    menu.hidden = isOpen;
  });

  $$(".mLink").forEach(a => a.addEventListener("click", close));
  window.addEventListener("hashchange", close);
  window.addEventListener("scroll", () => close(), { passive: true });
}

/* ------------------------------------------------------------------ */
/* ACCIONES GENÉRICAS                                                   */
/* ------------------------------------------------------------------ */
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE_IN_OUT = "cubic-bezier(.65,0,.35,1)";            // lento → rápido → lento
const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/* Desplazamiento entre secciones: arranca suave, acelera y frena al llegar.
   La duración crece con la distancia (0,7 s a 1,4 s). Si la persona mueve la
   rueda o toca la pantalla, se corta y la deja seguir a ella. */
let scrollAnim = null;
// En esta página el que se desplaza es el <body> (html y body miden 100% de alto);
// si algún día pasa a ser la ventana, se usa esa.
function desplazable(){
  const b = document.body;
  return (b.scrollHeight > b.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(b).overflowY))
    ? b : document.scrollingElement;
}
function irA(el, hash){
  if (!el) return;
  const sc = desplazable();
  const margen = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const top0 = sc === document.scrollingElement ? 0 : sc.getBoundingClientRect().top;
  const destino = Math.max(0, Math.min(
    el.getBoundingClientRect().top - top0 + sc.scrollTop - margen,
    sc.scrollHeight - sc.clientHeight));
  if (hash && location.hash !== hash) history.pushState(null, "", hash);
  if (REDUCED_MOTION){ sc.scrollTop = destino; return; }
  cancelAnimationFrame(scrollAnim);
  const desde = sc.scrollTop, dist = destino - desde;
  if (Math.abs(dist) < 2) return;
  const dur = Math.min(1400, Math.max(700, 450 + Math.abs(dist) * .22));
  const t0 = performance.now();
  const paso = now => {
    const t = Math.min(1, (now - t0) / dur);
    sc.scrollTop = desde + dist * easeInOut(t);
    if (t < 1) scrollAnim = requestAnimationFrame(paso);
  };
  scrollAnim = requestAnimationFrame(paso);
}
["wheel", "touchstart", "keydown"].forEach(ev =>
  window.addEventListener(ev, () => cancelAnimationFrame(scrollAnim), { passive: true }));

function setupScrollSuave(){
  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute("href");
    const el = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return;
    e.preventDefault();
    // cerrar el menú del celular si el link estaba ahí
    const menu = $("#mobileMenu");
    if (menu && !menu.hidden && menu.contains(a)){ menu.hidden = true; $("#burgerBtn")?.setAttribute("aria-expanded", "false"); }
    irA(el, hash);
  });
  llegarAlHash();
}

/* Al entrar con un link a una sección (terrysburgers.com/#reservas, /reservas…)
   el navegador salta antes de que carguen fotos y carta, y después todo se corre.
   Se vuelve a ubicar la sección mientras la página termina de armarse
   (hasta que la persona toque o mueva algo, o pasen unos segundos). */
function llegarAlHash(){
  const id = decodeURIComponent(location.hash.slice(1));
  const el = id && document.getElementById(id);
  if (!el) return;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const sc = desplazable();
  let activo = true;
  const ubicar = () => {
    if (!activo) return;
    const margen = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    const top0 = sc === document.scrollingElement ? 0 : sc.getBoundingClientRect().top;
    sc.scrollTop = Math.max(0, el.getBoundingClientRect().top - top0 + sc.scrollTop - margen);
  };
  const soltar = () => { activo = false; };
  ["wheel", "touchstart", "keydown", "mousedown"].forEach(ev => window.addEventListener(ev, soltar, { once: true, passive: true }));
  ubicar();
  requestAnimationFrame(ubicar);
  window.addEventListener("load", ubicar);
  document.fonts?.ready.then(ubicar);
  if ("ResizeObserver" in window){
    const ro = new ResizeObserver(ubicar);
    ro.observe(document.getElementById("app") || document.body);
    setTimeout(() => ro.disconnect(), 4000);
  }
  setTimeout(soltar, 4000);
}

/* Cada sección aparece con un fundido suave la primera vez que entra en pantalla.
   Se revisa en cada movimiento del scroll (son pocos bloques), así nunca queda nada oculto. */
function setupAparecer(){
  if (REDUCED_MOTION) return;
  let pendientes = $$("main > section:not(.hero) > .wrap, main > section:not(.hero) > .hist-wrap")
    .filter(b => b.getBoundingClientRect().top > window.innerHeight * .88);   // lo que ya se ve al cargar no se anima
  pendientes.forEach(b => b.classList.add("reveal"));
  let pedido = false;
  const revisar = () => {
    pedido = false;
    const limite = window.innerHeight * .9;
    pendientes = pendientes.filter(b => {
      if (b.getBoundingClientRect().top < limite){ b.classList.add("isIn"); return false; }
      return true;
    });
  };
  const alMover = () => { if (!pedido && pendientes.length){ pedido = true; setTimeout(revisar, 40); } };
  document.body.addEventListener("scroll", alMover, { passive: true });
  window.addEventListener("scroll", alMover, { passive: true });
  window.addEventListener("resize", alMover);
}

function setupActions(){
  $$("[data-action='scrollTo']").forEach(btn => {
    btn.addEventListener("click", () => irA(document.querySelector(btn.dataset.target)));
  });

  $("#openMenu")?.addEventListener("click",  () => modal(true));
  $("#closeMenu")?.addEventListener("click", () => modal(false));
  $("#modalOverlay")?.addEventListener("click", () => modal(false));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modal(false);
  });

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* ------------------------------------------------------------------ */
/* CARRUSEL HISTORIA – genérico                                         */
/* ------------------------------------------------------------------ */
function makeCarousel(carouselId, trackId, dotsId, intervalMs = 5000){
  const carousel = document.getElementById(carouselId);
  const track    = document.getElementById(trackId);
  const dotsWrap = document.getElementById(dotsId);
  if (!carousel || !track || !dotsWrap) return;

  const slides = Array.from(track.querySelectorAll(".histSlide"));
  const total  = slides.length;
  if (total === 0) return;

  let idx   = 0;
  let timer = null;

  track.style.width = `${total * 100}%`;
  slides.forEach(s => (s.style.width = `${100 / total}%`));

  function renderDots(){
    dotsWrap.innerHTML = "";
    for (let i = 0; i < total; i++){
      const b = document.createElement("button");
      b.type = "button";
      b.className = "histDot";
      b.setAttribute("aria-label", `Foto ${i + 1}`);
      const fill = document.createElement("span");
      fill.className = "fill";
      b.appendChild(fill);
      b.addEventListener("click", () => goTo(i, true));
      dotsWrap.appendChild(b);
    }
  }

  function restartDotAnimation(){
    dotsWrap.querySelectorAll(".histDot").forEach((d, i) => {
      d.classList.toggle("isActive", i === idx);
      if (i === idx){
        const fill = d.querySelector(".fill");
        if (fill){ fill.style.animation = "none"; void fill.offsetWidth; fill.style.animation = ""; }
      }
    });
  }

  function update(){
    track.style.transform = `translateX(${-(idx * (100 / total))}%)`;
    restartDotAnimation();
  }

  function start(){ stop(); timer = setInterval(() => { idx = (idx + 1) % total; update(); }, intervalMs); }
  function stop(){ if (timer){ clearInterval(timer); timer = null; } }
  function goTo(i, restart = true){ idx = i; update(); if (restart) start(); }

  renderDots();
  update();
  start();

  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop(); else start();
  });

  let startX = null;
  carousel.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  carousel.addEventListener("touchend", e => {
    if (startX === null) return;
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? (idx + 1) % total : (idx - 1 + total) % total, true);
    startX = null;
  }, { passive: true });
}

function initHistoriaCarousel(){
  makeCarousel("histCarouselA", "histTrackA", "histDotsA", 5000);
  makeCarousel("histCarouselB", "histTrackB", "histDotsB", 6000);
}

/* ------------------------------------------------------------------ */
/* FORMULARIO TRABAJA CON NOSOTROS → abre un mail armado                */
/* ------------------------------------------------------------------ */
function setupJoinForm(){
  const form = $("#joinFormEl");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = n => (form.elements[n]?.value || "").trim();
    if (!marcarFaltantes(form)) return;
    const puesto = form.elements.puesto.selectedOptions[0]?.text || "";
    const cuerpo = [
      `Nombre: ${v("nombre")}`,
      `Email: ${v("email")}`,
      `Posición: ${v("puesto") ? puesto : "-"}`,
      "", v("mensaje"), "", "(Adjunto mi CV)"
    ].join("\n");
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Candidatura · " + v("nombre"))}&body=${encodeURIComponent(cuerpo)}`;
    $("#joinFormWrap").hidden = true;
    $("#joinSuccess").hidden = false;
  });
}

/* ------------------------------------------------------------------ */
/* QR CODE – Take Away                                                  */
/* ------------------------------------------------------------------ */
function setupQR(){
  const container = document.getElementById("qrCanvas");
  if (!container || typeof QRCode === "undefined") return;
  new QRCode(container, {
    text: "https://terrysburgers.com/pedido/",   // la página de pedidos take away propia
    width: 110,
    height: 110,
    colorDark: "#0a0a0a",
    colorLight: "#f5f5f5",
    correctLevel: QRCode.CorrectLevel.M
  });
}

/* ------------------------------------------------------------------ */
/* CONFIGURACIÓN                                                        */
/* ------------------------------------------------------------------ */
// Mismo proyecto de Supabase que admin.terrysburgers.com. La clave es la
// pública ("publishable"): la web solo puede llamar a web_reservar(),
// web_consulta_evento() y leer la agenda publicada (ver schema.sql de administración).
const CONFIG = {
  supabaseUrl: "https://cgkpklimplpedgxbgzvu.supabase.co",
  supabaseKey: "sb_publishable_yG1hrdoynoxBBYh9LX7QpA_we_bb_qC",
  email: "info@terrysburgers.com",
  telefono: "615 35 11 31",
  // Turnos con reserva (cada 15 min). Si cambian, cambiarlo también en web_reservar().
  turnos: [["13:00", "15:00"], ["20:00", "22:30"]],
  maxPersonas: 30,   // si cambia, cambiarlo también en web_reservar() y en la tabla reservas
  diasAdelante: 90,
  // Página para pedir take away (cuando esté armada). Vacío = el botón "Hacer pedido" baja a Delivery & Take away.
  pedidoUrl: "pedido/",
};

async function rpc(fn, body){
  const r = await fetch(`${CONFIG.supabaseUrl}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: CONFIG.supabaseKey, Authorization: `Bearer ${CONFIG.supabaseKey}` },
    body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => null);
  if (!r.ok) throw new Error(data?.message || `Error ${r.status}`);
  return data;
}

// Fecha/hora "de Barcelona", sin importar dónde esté el que mira la web.
function ahoraBcn(){
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const p = Object.fromEntries(f.formatToParts(new Date()).map(x => [x.type, x.value]));
  return { dia: `${p.year}-${p.month}-${p.day}`, min: (+p.hour) * 60 + (+p.minute) };
}
const aMin = hhmm => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
const aHHMM = m => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
function sumarDias(iso, n){ const d = new Date(iso + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function fechaLarga(iso){
  return new Date(iso + "T12:00:00Z").toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).replace(",", "");
}

function marcarFaltantes(form){
  let ok = true;
  form.querySelectorAll("[required]").forEach(el => {
    const vacio = el.type === "checkbox" ? !el.checked : !String(el.value).trim();
    const malo = vacio || (el.type === "email" && el.value && !el.checkValidity());
    el.closest(".check, .formGroup")?.classList.toggle("isError", malo);
    if (malo){ ok = false; el.addEventListener(el.type === "checkbox" ? "change" : "input", () => el.closest(".check, .formGroup")?.classList.remove("isError"), { once: true }); }
  });
  form.querySelectorAll("input[type=email]:not([required])").forEach(el => {
    const malo = el.value && !el.checkValidity();
    el.closest(".formGroup")?.classList.toggle("isError", malo);
    if (malo) ok = false;
  });
  if (!ok) form.querySelector(".isError input, .isError select, .isError textarea")?.focus();
  return ok;
}

function datosForm(form){
  const o = {};
  new FormData(form).forEach((v, k) => { if (k !== "acepto") o[k] = String(v).trim(); });
  return o;
}

const visita = k => dispatchEvent(new CustomEvent("terrys-visita", { detail: k }));   // para visitas.js
// Envío común de reservas y consultas.
function setupEnvio(form, fn, alOk){
  const card = form.parentElement;
  const msg = $(".formMsg", form);
  const btn = $("button[type=submit]", form);
  const exito = $("[data-success]", card);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.textContent = "";
    if (!marcarFaltantes(form)) { msg.textContent = "Completá los campos marcados."; return; }
    const datos = datosForm(form);
    btn.disabled = true; const txt = btn.textContent; btn.textContent = "Enviando…";
    try {
      await rpc(fn, { p: datos });
      alOk?.(datos, exito);
      visita(fn === "web_reservar" ? "reserva" : "consulta");
      form.hidden = true; exito.hidden = false;
      exito.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (err){
      const m = String(err.message || "");
      msg.textContent =
        m.includes("demasiadas") ? `Ya recibimos varias solicitudes desde ese teléfono. Llamanos al ${CONFIG.telefono}.` :
        m.includes("teléfono") ? "Revisá el teléfono." :
        m.includes("turno cerrado") ? "En ese turno estamos cerrados. Elegí otro día u otra hora." :
        m.includes("turno completo") ? "Ese turno ya está completo. Elegí otro día u otra hora." :
        m.includes("sin lugar") ? `En ese turno quedan ${(m.match(/\d+/) || ["pocos"])[0]} lugares. Elegí menos personas u otro turno.` :
        m.includes("horario") ? "Ese horario ya no está disponible, elegí otro." :
        m.includes("fecha") ? "Elegí una fecha dentro de los próximos 3 meses." :
        `No pudimos enviarlo. Probá de nuevo o llamanos al ${CONFIG.telefono}.`;
      form.dispatchEvent(new Event("envio-error"));
    } finally {
      btn.disabled = false; btn.textContent = txt;
    }
  });
  $("[data-otra]", card)?.addEventListener("click", () => {
    form.reset(); exito.hidden = true; form.hidden = false; form.dispatchEvent(new Event("reset-ok"));
  });
}

/* ------------------------------------------------------------------ */
/* RESERVAS                                                             */
/* ------------------------------------------------------------------ */
// Países para el teléfono: España primero (por defecto), después el resto.
const PAISES = [
  ["ES", "España", "34"], ["AR", "Argentina", "54"], ["UY", "Uruguay", "598"], ["CL", "Chile", "56"],
  ["PY", "Paraguay", "595"], ["BO", "Bolivia", "591"], ["PE", "Perú", "51"], ["EC", "Ecuador", "593"],
  ["CO", "Colombia", "57"], ["VE", "Venezuela", "58"], ["MX", "México", "52"], ["CU", "Cuba", "53"],
  ["DO", "Rep. Dominicana", "1"], ["BR", "Brasil", "55"], ["US", "Estados Unidos", "1"], ["CA", "Canadá", "1"],
  ["PT", "Portugal", "351"], ["FR", "Francia", "33"], ["IT", "Italia", "39"], ["AD", "Andorra", "376"],
  ["GB", "Reino Unido", "44"], ["IE", "Irlanda", "353"], ["DE", "Alemania", "49"], ["NL", "Países Bajos", "31"],
  ["BE", "Bélgica", "32"], ["CH", "Suiza", "41"], ["AT", "Austria", "43"], ["SE", "Suecia", "46"],
  ["NO", "Noruega", "47"], ["DK", "Dinamarca", "45"], ["FI", "Finlandia", "358"], ["PL", "Polonia", "48"],
  ["RO", "Rumanía", "40"], ["UA", "Ucrania", "380"], ["RU", "Rusia", "7"], ["GR", "Grecia", "30"],
  ["MA", "Marruecos", "212"], ["IL", "Israel", "972"], ["TR", "Turquía", "90"], ["IN", "India", "91"],
  ["CN", "China", "86"], ["JP", "Japón", "81"], ["AU", "Australia", "61"],
];
const bandera = cc => String.fromCodePoint(...[...cc].map(c => 0x1F1A5 + c.charCodeAt(0)));

function setupTelefono(form){
  const pais = $("#resPais", form), num = $("#resTel", form), oculto = form.elements.telefono;
  // En la lista se ve "🇪🇸 +34  España"; con el desplegable cerrado, solo "🇪🇸 +34".
  pais.innerHTML = PAISES.map(([cc, nombre, cod]) =>
    `<option value="${cod}" data-cc="${cc}">${bandera(cc)} +${cod}  ${nombre}</option>`).join("");
  const txt = $(".telPaisTxt", form);
  const sync = () => {
    const o = pais.selectedOptions[0];
    txt.textContent = `${bandera(o.dataset.cc)} +${o.value}`;
    let n = num.value.replace(/[^0-9 +().-]/g, "").trim();
    if (n.startsWith("00")) n = "+" + n.slice(2);
    oculto.value = !n ? "" : n.startsWith("+") ? n : `+${pais.value} ${n}`;   // si ya puso +xx, se respeta
  };
  pais.addEventListener("change", sync);
  num.addEventListener("input", sync);
  form.addEventListener("reset-ok", () => { pais.selectedIndex = 0; sync(); });
  sync();
}

function setupReservas(){
  const form = $("#resForm");
  if (!form) return;
  const fecha = form.elements.fecha, hora = form.elements.hora, pers = form.elements.personas;
  const btnDia = $("#resFechaBtn"), cal = $("#resCal"), aviso = $("#resAviso");

  setupTelefono(form);
  pers.innerHTML = Array.from({ length: CONFIG.maxPersonas }, (_, i) =>
    `<option value="${i + 1}"${i === 1 ? " selected" : ""}>${i + 1} ${i ? "personas" : "persona"}</option>`).join("");

  /* Días marcados desde el admin (cerrado, completo o con cupo). Si no se pueden
     leer, el formulario funciona igual: el control final lo hace web_reservar(). */
  let marcas = new Map();
  let mesVisto = "", elegido = false;
  const ABIERTO = { e: "abierto", libres: null };
  const TURNOS = [["m", "Mediodía"], ["n", "Noche"]];
  const turnoDe = hhmm => (hhmm >= "17:00" ? "n" : "m");
  const estadoTurno = (iso, t) => marcas.get(iso)?.[t] || ABIERTO;

  function horasDe(iso, t){
    const { dia, min } = ahoraBcn(), l = [];
    for (const [a, b] of CONFIG.turnos)
      for (let m = aMin(a); m <= aMin(b); m += 15)
        if (turnoDe(aHHMM(m)) === t && (iso !== dia || m > min + 30)) l.push(aHHMM(m));
    return l;
  }
  // "" = se puede reservar; si no, por qué no.
  function motivoNo(iso){
    const turnos = TURNOS.map(([t]) => ({ e: estadoTurno(iso, t).e, quedan: horasDe(iso, t).length }));
    if (turnos.some(t => t.e === "abierto" && t.quedan)) return "";
    if (turnos.every(t => t.e === "cerrado")) return "cerrado";
    if (turnos.some(t => t.e === "lleno")) return "completo";
    return turnos.some(t => t.e === "cerrado" && t.quedan) ? "cerrado" : "pasado";
  }
  const limites = () => { const { dia } = ahoraBcn(); return [dia, sumarDias(dia, CONFIG.diasAdelante)]; };
  function primerLibre(){
    const [a, b] = limites();
    for (let d = a; d <= b; d = sumarDias(d, 1)) if (!motivoNo(d)) return d;
    return "";
  }

  function ponerDia(iso){
    fecha.value = iso;
    btnDia.textContent = iso
      ? new Date(iso + "T12:00:00Z").toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).replace(",", "")
      : "Sin días libres";
    llenarHoras();
  }
  function llenarHoras(){
    const iso = fecha.value, antes = hora.value;
    if (!iso){ hora.innerHTML = `<option value="">Elegí el día</option>`; ajustarPersonas(); return; }
    let h = `<option value="">Elegí la hora</option>`;
    for (const [t, nombre] of TURNOS){
      const { e } = estadoTurno(iso, t), l = horasDe(iso, t);
      if (!l.length) continue;
      h += e === "abierto"
        ? `<optgroup label="${nombre}">${l.map(x => `<option${x === antes ? " selected" : ""}>${x}</option>`).join("")}</optgroup>`
        : `<optgroup label="${nombre}: ${e === "lleno" ? "completo" : "cerrado"}" disabled></optgroup>`;
    }
    hora.innerHTML = h;
    ajustarPersonas();
  }
  // Con cupo, no deja elegir más personas que los lugares que quedan en ese turno.
  function ajustarPersonas(){
    const iso = fecha.value, partes = [];
    const libres = iso && hora.value ? estadoTurno(iso, turnoDe(hora.value)).libres : null;
    [...pers.options].forEach(o => { o.disabled = libres != null && +o.value > libres; });
    if (libres != null && +pers.value > libres) pers.value = String(libres);
    if (iso) for (const [t, nombre] of TURNOS){
      const { e } = estadoTurno(iso, t);
      if (e !== "abierto" && horasDe(iso, t).length) partes.push(`${nombre} ${e === "lleno" ? "completo" : "cerrado"}`);
    }
    if (libres != null && libres < CONFIG.maxPersonas) partes.push(libres === 1 ? "Queda 1 lugar en ese turno" : `Quedan ${libres} lugares en ese turno`);
    aviso.textContent = partes.length ? partes.join(" · ") + "." : "";
    aviso.hidden = !partes.length;
  }

  /* -- Calendario ---------------------------------------------------- */
  function pintarCal(){
    const [ini, fin] = limites();
    const [y, m] = mesVisto.split("-").map(Number);
    const dias = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const hueco = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;   // la semana empieza el lunes
    const titulo = new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("es-ES", { month: "long", year: "numeric", timeZone: "UTC" });
    let c = "<i></i>".repeat(hueco); const notas = new Set();
    for (let d = 1; d <= dias; d++){
      const iso = `${mesVisto}-${String(d).padStart(2, "0")}`;
      const no = iso < ini || iso > fin ? "pasado" : motivoNo(iso);
      const cartel = no === "cerrado" || no === "completo" ? no : "";
      if (cartel && marcas.get(iso)?.motivo) notas.add(`Día ${d}: ${marcas.get(iso).motivo}`);
      c += `<button type="button" data-dia="${iso}" class="${cartel ? `es-${cartel}` : ""}${iso === fecha.value ? " isOn" : ""}"${no ? " disabled" : ""}`
        + ` aria-label="${fechaLarga(iso)}${cartel ? `, ${cartel}` : ""}"${iso === fecha.value ? ' aria-current="date"' : ""}>${d}${cartel ? `<small>${cartel}</small>` : ""}</button>`;
    }
    cal.innerHTML = `<div class="resCal-h"><button type="button" data-mes="-1" aria-label="Mes anterior"${mesVisto <= ini.slice(0, 7) ? " disabled" : ""}>‹</button>
        <b>${titulo}</b><button type="button" data-mes="1" aria-label="Mes siguiente"${mesVisto >= fin.slice(0, 7) ? " disabled" : ""}>›</button></div>
      <div class="resCal-s" aria-hidden="true"><span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span></div>
      <div class="resCal-g">${c}</div><p class="resCal-n"></p>`;
    const n = $(".resCal-n", cal);
    n.textContent = [...notas].join(" · "); n.hidden = !notas.size;
  }
  function abrirCal(si){
    cal.hidden = !si; btnDia.setAttribute("aria-expanded", String(si));
    if (!si) return;
    mesVisto = (fecha.value || ahoraBcn().dia).slice(0, 7);
    pintarCal();
    leerMarcas();                                  // por si cambió algo desde que se abrió la página
  }
  btnDia.addEventListener("click", () => abrirCal(cal.hidden));
  cal.addEventListener("click", e => {
    const mes = e.target.closest("[data-mes]"), dia = e.target.closest("[data-dia]");
    if (mes){
      const [y, m] = mesVisto.split("-").map(Number);
      mesVisto = new Date(Date.UTC(y, m - 1 + +mes.dataset.mes, 1)).toISOString().slice(0, 7);
      pintarCal();
      const mismo = $(`[data-mes="${mes.dataset.mes}"]`, cal);
      (mismo.disabled ? $("[data-mes]:not(:disabled)", cal) : mismo)?.focus({ preventScroll: true });
    } else if (dia){ elegido = true; ponerDia(dia.dataset.dia); abrirCal(false); btnDia.focus({ preventScroll: true }); }
  });
  document.addEventListener("pointerdown", e => { if (!cal.hidden && !e.target.closest(".resDia")) abrirCal(false); });
  form.addEventListener("keydown", e => { if (e.key === "Escape" && !cal.hidden){ abrirCal(false); btnDia.focus({ preventScroll: true }); } });

  async function leerMarcas(){
    try {
      const l = await rpc("web_reservas_dias", {});
      marcas = new Map((l || []).map(x => [x.dia, x]));
    } catch { return; }                            // sin conexión: todo abierto
    if (!fecha.value || motivoNo(fecha.value)){
      if (elegido && fecha.value) hora.value = "";
      ponerDia(primerLibre());
    } else llenarHoras();
    if (!cal.hidden) pintarCal();
  }

  const preparar = () => { elegido = false; ponerDia(primerLibre()); leerMarcas(); };
  hora.addEventListener("change", ajustarPersonas);
  form.addEventListener("reset-ok", preparar);
  form.addEventListener("envio-error", leerMarcas);
  preparar();

  setupEnvio(form, "web_reservar", (d, exito) => {
    $("[data-resumen]", exito).textContent =
      `${d.nombre}, ${fechaLarga(d.fecha)} a las ${d.hora} · ${d.personas} ${d.personas === "1" ? "persona" : "personas"}.`;
  });
}

/* ------------------------------------------------------------------ */
/* EVENTOS: tarjetas, agenda y consultas                                */
/* ------------------------------------------------------------------ */
function setupEventos(){
  const form = $("#evForm");
  if (!form) return;
  $$("[data-ev]").forEach(b => b.addEventListener("click", () => {
    form.elements.tipo.value = b.dataset.ev;
    irA($("#evFormCard"));
    setTimeout(() => form.elements.nombre.focus({ preventScroll: true }), 500);
  }));
  form.elements.fecha.min = ahoraBcn().dia;
  setupEnvio(form, "web_consulta_evento");
  cargarAgenda();
}

async function cargarAgenda(){
  const ul = $("#agendaList");
  if (!ul) return;
  const vacio = `<li class="agendaEmpty muted">Pronto anunciamos nuevas fechas. Seguinos en <a class="mailLink" href="https://www.instagram.com/terrysburgers.bcn/" target="_blank" rel="noopener">Instagram</a> para enterarte primero.</li>`;
  try {
    const desde = ahoraBcn().dia;
    const r = await fetch(`${CONFIG.supabaseUrl}/rest/v1/agenda?select=fecha,hora,titulo,descripcion,imagen_url&fecha=gte.${desde}&order=fecha.asc&limit=8`,
      { headers: { apikey: CONFIG.supabaseKey, Authorization: `Bearer ${CONFIG.supabaseKey}` } });
    if (!r.ok) throw new Error(r.status);
    const filas = await r.json();
    if (!filas.length){ ul.innerHTML = vacio; return; }
    const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    ul.innerHTML = filas.map(f => {
      const d = new Date(f.fecha + "T12:00:00Z");
      const dia = d.toLocaleDateString("es-ES", { day: "2-digit", timeZone: "UTC" });
      const mes = d.toLocaleDateString("es-ES", { month: "short", timeZone: "UTC" }).replace(".", "");
      const sem = d.toLocaleDateString("es-ES", { weekday: "long", timeZone: "UTC" });
      return `<li class="agendaItem">
        <div class="agendaDate"><span class="agendaDay">${dia}</span><span class="agendaMon">${esc(mes)}</span></div>
        <div class="agendaBody">
          <div class="agendaTitle">${esc(f.titulo)}</div>
          <div class="small">${esc(sem)}${f.hora ? " · " + esc(f.hora) : ""}</div>
          ${f.descripcion ? `<p class="muted">${esc(f.descripcion)}</p>` : ""}
        </div>
        ${f.imagen_url && /^https:\/\//.test(f.imagen_url) ? `<img class="agendaImg" src="${esc(f.imagen_url)}" alt="" loading="lazy" />` : ""}
      </li>`;
    }).join("");
  } catch {
    ul.innerHTML = vacio;
  }
}

/* ------------------------------------------------------------------ */
/* BOTONES FIJOS: Hacer pedido + Reservar                               */
/* ------------------------------------------------------------------ */
// Aparecen cuando ya no se ven los botones del inicio y se esconden en Reservas
// (ahí ya está el formulario) para no tapar nada.
function setupFab(){
  const fab = $("#fab"), hero = $(".heroBtns"), res = $("#reservas");
  if (!fab || !hero || !res) return;
  if (CONFIG.pedidoUrl) [$("#fabPedido"), $("#heroPedido")].forEach(b => { if (b) b.href = CONFIG.pedidoUrl; });
  let visto = null;
  const revisar = () => {
    const alto = window.innerHeight;
    // cuando los botones del inicio ya se fueron por arriba (si no, quedarían repetidos)
    const pasoHero = hero.getBoundingClientRect().bottom < 74;
    const enReservas = res.getBoundingClientRect().top < alto * .65;        // Reservas ocupa la pantalla
    const ver = pasoHero && !enReservas;
    if (ver === visto) return;
    visto = ver;
    fab.classList.toggle("isOn", ver);
    fab.inert = !ver;
  };
  document.body.addEventListener("scroll", revisar, { passive: true });
  window.addEventListener("scroll", revisar, { passive: true });
  window.addEventListener("resize", revisar);
  revisar();
}

/* ------------------------------------------------------------------ */
/* PORTADA: las hamburguesas se turnan y la foto se apaga al bajar      */
/* ------------------------------------------------------------------ */
const PORTADA_FOTOS = ["buba", "zulma", "rumpy", "russel", "terry"];   // la primera (torch) está en index.html
const PORTADA_CADA = 4500;                                             // milisegundos que se ve cada una

function setupPortada(){
  const caja = $("#heroFoto");
  if (!caja) return;

  // Al bajar, la foto queda quieta y se va fundiendo a negro
  let opacidad = 1, pedido = false;
  const apagar = () => {
    pedido = false;
    const tramo = window.matchMedia("(max-width: 920px)").matches ? caja.offsetHeight : window.innerHeight * .8;
    opacidad = Math.max(0, Math.min(1, 1 - desplazable().scrollTop / tramo));
    caja.style.opacity = opacidad;
    caja.style.visibility = opacidad ? "" : "hidden";
  };
  const alMover = () => { if (!pedido){ pedido = true; requestAnimationFrame(apagar); } };
  document.body.addEventListener("scroll", alMover, { passive: true });
  window.addEventListener("scroll", alMover, { passive: true });
  window.addEventListener("resize", alMover);
  apagar();

  if (REDUCED_MOTION) return;
  // Las demás fotos se cargan recién cuando la página ya está lista
  const arrancar = () => {
    const fotos = [$("img", caja), ...PORTADA_FOTOS.map(n => {
      const img = new Image(1200, 800);
      img.alt = "";
      img.src = `assets/img/burgers/portada/${n}.webp`;   // alineadas con fotos/alinear_portada.py
      caja.append(img);
      return img;
    })];
    let actual = 0;
    setInterval(async () => {
      if (document.hidden || opacidad < .3) return;      // nadie la está viendo
      const sig = (actual + 1) % fotos.length, antes = fotos[actual], nueva = fotos[sig];
      try { await nueva.decode(); } catch { return; }    // lista para dibujarse: el fundido no arranca a los tirones
      actual = sig;
      // la nueva aparece encima; la anterior se va, también con fundido, recién cuando quedó tapada
      fotos.forEach(f => { f.style.zIndex = f === nueva ? 2 : f === antes ? 1 : 0; });
      nueva.addEventListener("transitionend", () => { antes.style.opacity = "0"; }, { once: true });
      nueva.style.opacity = "1";
    }, PORTADA_CADA);
  };
  if (document.readyState === "complete") arrancar(); else window.addEventListener("load", arrancar);
}

/* Contacto: el mapa de Google se pone recién cuando lo piden (privacidad y menos peso) */
function setupMapa(){
  const btn = $("#mapVer");
  btn?.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.className = "mapIframe";
    f.title = "Terry's Burgers en Google Maps";
    f.src = "https://maps.google.com/maps?q=41.3899569,2.1390489&hl=es&z=17&output=embed";
    f.allowFullscreen = true;
    f.referrerPolicy = "no-referrer-when-downgrade";
    btn.replaceWith(f);
    f.focus();
  });
}

/* ------------------------------------------------------------------ */
/* INIT                                                                 */
/* ------------------------------------------------------------------ */
function init(){
  setupProductos();
  setupActions();
  setupMobileMenu();
  initHistoriaCarousel();
  setupJoinForm();
  setupQR();
  setupReservas();
  setupEventos();
  setupScrollSuave();
  setupAparecer();
  setupFab();
  setupPortada();
  setupFotosCerca();
  setupMapa();
}

document.addEventListener("DOMContentLoaded", init);
