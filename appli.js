/* appli.js — bouton de retour au portail, affiché seulement dans l'appli de l'écran d'accueil.
   Ajouté automatiquement aux pages par sw.js : rien à mettre dans les jeux.
   Le bouton se déplace au doigt et sa place est retenue. */
(function () {
  "use strict";
  if (window !== top || document.getElementById("retour-portail")) return;
  if (!(navigator.standalone === true || matchMedia("(display-mode: standalone)").matches)) return;
  const ACCUEIL = new URL("index.html", document.currentScript.src).href, CLE = "retour-portail-place", T = 38;
  const hote = document.createElement("div");
  hote.id = "retour-portail";
  hote.style.cssText = "all:initial;position:fixed;left:0;top:0;width:0;height:0;z-index:2147483647";
  const o = hote.attachShadow({ mode: "open" });
  o.innerHTML = `<style>
    *{box-sizing:border-box;font-family:system-ui,sans-serif;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
    #b{position:fixed;width:${T}px;height:${T}px;padding:0;border:1px solid #ffffff55;border-radius:50%;background:#0f172a99;color:#fff;opacity:.6;touch-action:none;display:grid;place-items:center}
    #v{position:fixed;inset:0;background:#020617cc;display:none;place-items:center;padding:24px}
    #v.on{display:grid}
    #p{width:min(320px,100%);background:#1e293b;border-radius:20px;padding:22px;text-align:center;color:#f1f5f9;font-size:18px;font-weight:700}
    #p button{display:block;width:100%;margin-top:14px;padding:15px;border:0;border-radius:14px;font-size:17px;font-weight:700;color:#fff;background:#6366f1}
    #p button+button{background:#475569}
  </style>
  <button id="b" aria-label="Retour au portail"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5M6 9.5V20h12V9.5"/></svg></button>
  <div id="v"><div id="p" role="dialog" aria-label="Retour au portail">Quitter cette page ?<button id="oui">Retour au portail</button><button id="non">Continuer</button></div></div>`;
  const b = o.getElementById("b"), v = o.getElementById("v");
  let place = { x: 0, y: .5 };
  try { const p = JSON.parse(localStorage.getItem(CLE)); if (p && isFinite(p.x) && isFinite(p.y)) place = p; } catch (e) { }
  const borne = n => Math.min(1, Math.max(0, n));
  const poser = () => {
    b.style.left = 6 + borne(place.x) * (innerWidth - T - 12) + "px";
    b.style.top = 6 + borne(place.y) * (innerHeight - T - 12) + "px";
  };
  poser(); addEventListener("resize", poser);

  let d = null;
  b.addEventListener("pointerdown", e => { d = { x: e.clientX, y: e.clientY, bouge: false }; try { b.setPointerCapture(e.pointerId); } catch (x) { } });
  b.addEventListener("pointermove", e => {
    if (!d) return;
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) d.bouge = true;
    if (d.bouge) { place = { x: borne((e.clientX - T / 2 - 6) / (innerWidth - T - 12)), y: borne((e.clientY - T / 2 - 6) / (innerHeight - T - 12)) }; poser(); }
  });
  b.addEventListener("pointerup", () => {
    if (!d) return;
    const bouge = d.bouge; d = null;
    if (bouge) { try { localStorage.setItem(CLE, JSON.stringify(place)); } catch (e) { } }
    else setTimeout(() => v.classList.add("on"), 0);
  });
  b.addEventListener("pointercancel", () => { d = null; });
  o.getElementById("oui").addEventListener("click", () => { location.href = ACCUEIL; });
  o.getElementById("non").addEventListener("click", () => v.classList.remove("on"));

  // Les jeux écoutent tout l'écran : ils ne doivent pas recevoir ces touchers, ni bloquer le bouton.
  const types = ["pointerdown", "pointermove", "pointerup", "touchstart", "touchmove", "touchend", "mousedown", "mousemove", "mouseup", "click"];
  types.forEach(t => hote.addEventListener(t, e => e.stopPropagation(), { passive: true }));
  (document.body || document.documentElement).appendChild(hote);
})();
