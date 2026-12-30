/* Idiomas de la web y de los pedidos: español (por defecto), inglés y catalán.
   Los textos se siguen escribiendo en español en cada página; las traducciones están en
   idiomas.js (se baja solo si alguien elige EN o CAT). Este archivo reemplaza en pantalla cada
   texto en español por el del idioma elegido, también los que aparecen después (carta, avisos…).
   Si un texto no tiene traducción, se ve en español.
   Se puede compartir un enlace directo: terrysburgers.com/?idioma=en (o ca, o es). */
(() => {
  const CLAVE = "terrys-idioma", IDIOMAS = ["es", "en", "ca"], ATRIB = ["aria-label", "title", "placeholder", "alt", "label"];
  const raiz = document.documentElement;
  const base = document.currentScript.src;
  const valido = x => { x = String(x || "").toLowerCase(); if (x === "cat") x = "ca"; return IDIOMAS.includes(x) ? x : ""; };
  const guardar = x => { try { localStorage.setItem(CLAVE, x); } catch {} };
  let idioma = "";
  const pedido = valido(new URLSearchParams(location.search).get("idioma"));
  if (pedido){ idioma = pedido; guardar(pedido); }
  else try { idioma = valido(localStorage.getItem(CLAVE)); } catch {}
  idioma = idioma || "es";

  /* ---- Traducir un texto ------------------------------------------- */
  const norm = s => s.replace(/\s+/g, " ").trim().replace(/[’´]/g, "'").replace(/[“”]/g, '"');
  let exacto = null, sinMay = null, vuelta = null, reglas = [], fechas = null, cache = new Map();
  const col = () => (idioma === "en" ? 1 : 2);

  function preparar(){
    const T = window.TERRYS_TEXTOS, c = col();
    exacto = new Map(); sinMay = new Map(); vuelta = new Map(); cache = new Map();
    for (const f of T.textos){
      const k = norm(f[0]);
      exacto.set(k, f[c]);
      if (k.length > 1) sinMay.set(k.toLowerCase(), f[c]);
      if (!vuelta.has(norm(f[c]))) vuelta.set(norm(f[c]), f[0]);
    }
    reglas = T.reglas; fechas = T.fechas;
  }
  function fecha(k){
    const F = fechas, c = col() - 1, x = k.toLowerCase();
    const mes = m => F.meses[m]?.[c], de = m => (/^[aeiou]/.test(mes(m)) ? "d'" : "de ") + mes(m);
    let m;
    if (F.dias[x]) return F.dias[x][c];
    if (F.mesesC[x]) return F.mesesC[x][c];
    if ((m = x.match(/^(\S+?),? (\d+) de (\S+)$/)) && F.dias[m[1]] && mes(m[3]))
      return c ? `${F.dias[m[1]][c]} ${m[2]} ${de(m[3])}` : `${F.dias[m[1]][c]} ${m[2]} ${mes(m[3])}`;
    if ((m = x.match(/^(\S+?),? (\d+) (\S+)$/)) && F.diasC[m[1]] && F.mesesC[m[3]]) return `${F.diasC[m[1]][c]} ${m[2]} ${F.mesesC[m[3]][c]}`;
    if ((m = x.match(/^(\d+) (\S+)$/)) && F.mesesC[m[2]]) return `${m[1]} ${F.mesesC[m[2]][c]}`;
    if ((m = x.match(/^(\S+) de (\d{4})$/)) && mes(m[1])) return `${mes(m[1])} ${c ? "del " : ""}${m[2]}`;
    return null;
  }
  // Devuelve la traducción, o null si no hay.
  function buscar(k){
    if (!/\p{L}/u.test(k)) return null;
    if (exacto.has(k)) return exacto.get(k);
    const s = sinMay.get(k.toLowerCase());
    if (s) return k[0] === k[0].toLowerCase() ? s[0].toLowerCase() + s.slice(1) : s[0].toUpperCase() + s.slice(1);
    const f = fecha(k);
    if (f) return f;
    for (const [re, en, ca] of reglas){
      const m = k.match(re);
      if (!m) continue;
      const plantilla = idioma === "en" ? en : ca;
      return typeof plantilla === "function" ? plantilla(m, tr) : plantilla.replace(/\$(\d)/g, (_, n) => tr(m[n] || ""));
    }
    for (const sep of [" · ", ", "]) if (k.includes(sep)){
      const partes = k.split(sep), t = partes.map(p => buscar(p));
      if (t.some(x => x !== null)) return t.map((x, i) => x ?? partes[i]).join(sep);
    }
    if (k.length > 1 && k.endsWith(".")){ const t = buscar(k.slice(0, -1)); if (t !== null) return t + "."; }
    return null;
  }
  const tr = s => { const k = norm(s); if (!cache.has(k)) cache.set(k, buscar(k)); return cache.get(k) ?? s; };

  /* ---- Aplicarlo a la página ---------------------------------------- */
  const textos = new WeakMap(), atributos = new WeakMap();   // guardan el español de cada texto
  const fuera = el => !el || el.closest("script, style, textarea, [translate=no]");
  function traducido(es){                                    // → [español, traducción]
    const k = norm(es);
    if (!k) return [es, es];
    if (!cache.has(k)) cache.set(k, buscar(k));
    let t = cache.get(k);
    if (t === null && vuelta.has(k)){ es = es.replace(es.trim(), vuelta.get(k)); t = tr(es); }   // ya estaba traducido
    if (t === null) return [es, es];
    return [es, es.match(/^\s*/)[0] + t + es.match(/\s*$/)[0]];
  }
  function texto(n){
    const g = textos.get(n);
    if (g && g[1] === n.data && g[2] === idioma) return;
    if (fuera(n.parentElement)) return;
    const es = g && g[1] === n.data ? g[0] : n.data;
    const [o, t] = idioma === "es" ? [es, es] : traducido(es);
    textos.set(n, [o, t, idioma]);
    if (n.data !== t) n.data = t;
  }
  function atributo(el, a){
    if (!el.hasAttribute(a) || el.closest("[translate=no]")) return;
    const v = el.getAttribute(a);
    let g = atributos.get(el); if (!g) atributos.set(el, g = {});
    const x = g[a];
    if (x && x[1] === v && x[2] === idioma) return;
    const es = x && x[1] === v ? x[0] : v;
    const [o, t] = idioma === "es" ? [es, es] : traducido(es);
    g[a] = [o, t, idioma];
    if (v !== t) el.setAttribute(a, t);
  }
  const conAtrib = ATRIB.map(a => `[${a}]`).join(",");
  function recorrer(n){
    if (n.nodeType === 3) return texto(n);
    if (n.nodeType !== 1) return;
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) texto(w.currentNode);
    if (n.matches(conAtrib)) ATRIB.forEach(a => atributo(n, a));
    n.querySelectorAll(conAtrib).forEach(el => ATRIB.forEach(a => atributo(el, a)));
  }
  const mirar = new MutationObserver(ms => ms.forEach(m => {
    if (m.type === "childList") m.addedNodes.forEach(recorrer);
    else if (m.type === "characterData") texto(m.target);
    else atributo(m.target, m.attributeName);
  }));

  function botones(){
    document.querySelectorAll("[data-idioma]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.idioma === idioma)));
  }
  function aplicar(){
    mirar.disconnect();
    raiz.lang = idioma;
    if (idioma !== "es") preparar();
    recorrer(raiz);
    if (idioma !== "es") mirar.observe(raiz, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATRIB });
    botones();
  }
  let bajando = null;
  function bajar(){                                          // idiomas.js, con la misma ?v= que este archivo
    if (window.TERRYS_TEXTOS) return Promise.resolve();
    return bajando ||= new Promise((ok, mal) => {
      const s = document.createElement("script");
      s.src = base.replace("idioma.js", "idiomas.js"); s.onload = ok;
      s.onerror = () => { bajando = null; s.remove(); mal(); };
      document.head.append(s);
    });
  }
  let turno = 0;
  async function cambiar(x){
    x = valido(x); if (!x) return;
    const mio = ++turno;
    if (x !== "es") try { await bajar(); } catch { return; }   // sin conexión: queda como estaba
    if (mio !== turno) return;
    idioma = x; guardar(x); aplicar();
  }
  document.addEventListener("click", e => { const b = e.target.closest?.("[data-idioma]"); if (b) cambiar(b.dataset.idioma); });

  /* ---- Al abrir ------------------------------------------------------ */
  const lista = new Promise(ok => document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", ok) : ok());
  if (idioma === "es") lista.then(botones);
  else {
    raiz.style.visibility = "hidden";                        // para que no se vea primero en español
    const mostrar = () => { raiz.style.visibility = ""; };
    setTimeout(mostrar, 2500);
    const x = idioma, mio = turno;
    Promise.all([bajar(), lista]).then(() => { if (mio === turno) aplicar(); }, () => { if (mio === turno){ idioma = "es"; botones(); } }).finally(mostrar);
  }
  window.TerrysIdioma = { get actual(){ return idioma; }, cambiar, t: s => (idioma === "es" || !exacto ? s : tr(s)), falta: s => idioma !== "es" && /\p{L}/u.test(s) && buscar(norm(s)) === null };
})();
