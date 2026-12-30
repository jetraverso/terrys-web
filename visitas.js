/* Visitas de la web, anónimas: sin cookies, sin guardar nada en el navegador de quien entra
   y sin ningún dato personal. El id se inventa al abrir la página y se pierde al cerrarla.
   Se ven en admin.terrysburgers.com → Visitas (schema.sql parte 45).
   Para no contar las visitas propias: abrir una vez terrysburgers.com/?no-contar=1 en cada
   aparato (?no-contar=0 vuelve a contar). */
(() => {
  const q = new URLSearchParams(location.search);
  const via = q.get("o");                                 // de dónde venía antes de /reservas, /carta…
  if (via !== null){
    q.delete("o");
    history.replaceState(history.state, "", location.pathname + (q.size ? "?" + q : "") + location.hash);
  }
  try {
    if (q.get("no-contar") === "1") localStorage.setItem("terrys-no-contar", "1");
    if (q.get("no-contar") === "0") localStorage.removeItem("terrys-no-contar");
    if (localStorage.getItem("terrys-no-contar")) return;
  } catch {}
  const ua = navigator.userAgent;
  if (navigator.webdriver || navigator.globalPrivacyControl || /bot|crawl|spider|headless|lighthouse|preview/i.test(ua) || !crypto.randomUUID) return;
  if (!/(^|\.)terrysburgers\.com$/.test(location.hostname) && !window.VISITAS_PRUEBA) return;   // en local no cuenta

  const URL_RPC = "https://cgkpklimplpedgxbgzvu.supabase.co/rest/v1/rpc/web_visita";
  const KEY = "sb_publishable_yG1hrdoynoxBBYh9LX7QpA_we_bb_qC";
  const pag = window.TERRAZA ? "terraza" : (location.pathname.match(/^\/(pedido|eventos|trabaja)\//) || [])[1] || "inicio";
  const PASOS = pag === "pedido" || pag === "terraza";       // el pedido va por pasos; el resto, por secciones
  const casa = h => h.replace(/^www\./, "").toLowerCase();
  function origen(){
    if (/Instagram/.test(ua)) return "instagram.com";     // las apps no siempre dicen de dónde vienen
    if (/TikTok|musical_ly|BytedanceWebview/i.test(ua)) return "tiktok.com";
    if (/FBAN|FBAV/.test(ua)) return "facebook.com";
    let h = via || "";
    if (!h) try { h = new URL(document.referrer).hostname; } catch {}
    h = casa(h);
    return !h ? "directo" : /(^|\.)terrysburgers\.com$/.test(h) ? "propia" : h;
  }
  const v = {
    id: crypto.randomUUID(), pag, ori: origen(), cam: q.get("utm_source") || q.get("utm_campaign") || "",
    dis: /iPad|Tablet/.test(ua) || (/Macintosh|Android(?!.*Mobile)/.test(ua) && navigator.maxTouchPoints > 1) ? "tablet" : /Mobi|iPhone|Android/.test(ua) ? "celular" : "compu",
    idi: (navigator.language || "").slice(0, 2).toLowerCase(), seg: 0, sec: {}, ult: "", ev: {},
  };
  // Vuelta del banco: es la misma compra, no una visita nueva al paso 1.
  if (q.has("pago")) v.ev.vuelta = 1;

  let mandado = "";
  function mandar(){
    const cuerpo = JSON.stringify({ p: v });
    if (cuerpo === mandado) return;
    mandado = cuerpo;
    try {
      fetch(URL_RPC, { method: "POST", keepalive: true, body: cuerpo,
        headers: { "Content-Type": "application/json", apikey: KEY, Authorization: `Bearer ${KEY}` } }).catch(() => { mandado = ""; });
    } catch {}
  }
  const sumar = k => { v.ev[k] = Math.min(99, (v.ev[k] || 0) + 1); };

  /* Qué sección tiene en pantalla, segundo a segundo. Si pasa 30 s sin tocar nada, no cuenta. */
  let activo = Date.now();
  ["pointerdown", "pointermove", "keydown", "touchmove", "wheel"].forEach(e => addEventListener(e, () => { activo = Date.now(); }, { passive: true }));
  document.addEventListener("scroll", () => { activo = Date.now(); }, { passive: true, capture: true });
  const bloques = [...document.querySelectorAll(PASOS ? ".step[id]" : "main > section[id]")];
  setInterval(() => {
    if (document.visibilityState !== "visible" || Date.now() - activo > 30000) return;
    v.seg++;
    const medio = innerHeight / 2;
    const b = bloques.find(x => { if (x.hidden) return false; const r = x.getBoundingClientRect(); return r.height && (PASOS || (r.top <= medio && r.bottom > medio)); });
    if (b){ v.sec[b.id] = (v.sec[b.id] || 0) + 1; v.ult = b.id; }
  }, 1000);

  /* Toques que importan */
  const LINKS = [[/^(\.\.\/)?#reservas$/, "reservar"], [/(^|\/)pedido\/?$/, "pedido"], [/glovoapp/, "glovo"], [/ubereats/, "ubereats"], [/just-eat/, "justeat"],
    [/^tel:/, "llamar"], [/^mailto:/, "mail"], [/maps\./, "mapa"], [/instagram\.com/, "instagram"], [/^(\.\.\/)?#carta$/, "ver-carta"], [/^(\.\.\/)?eventos\/$/, "ver-eventos"]];
  addEventListener("click", e => {
    const a = e.target.closest?.("a[href]"), t = e.target.closest?.(".prod-tab"), ev = e.target.closest?.("[data-ev]");
    if (a){ const h = a.getAttribute("href"), l = LINKS.find(([r]) => r.test(h)); if (l) sumar(l[1]); if (l && !h.startsWith("#")) mandar(); }
    else if (t) sumar("burger:" + t.textContent.trim().toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "").slice(0, 20));
    else if (ev) sumar("evento");
  }, { capture: true });
  // Reserva, consulta o pedido enviados, y pasos del pedido (los avisan app.js y pedido.js)
  addEventListener("terrys-visita", e => {
    const k = String(e.detail || ""); if (!k || (k.startsWith("paso:") && v.ev[k])) return;
    sumar(k); if (!k.startsWith("paso:")) mandar();
  });

  addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") mandar(); });
  addEventListener("pagehide", mandar);
  setTimeout(mandar, 2000);                               // también cuenta a quien se va enseguida
})();
