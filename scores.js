/* =====================================================================
   scores.js — Top 5 en ligne commun à tous les jeux de Jonathan
   (scores stockés dans records.json sur GitHub, via le Worker Cloudflare)
   ---------------------------------------------------------------------
   Dans chaque jeu :
     <script src="scores.js"></script>
     <script>
       HighScore.init({ jeu: "yetisport", titre: "YetiSport", unite: " m" });
       // ... en fin de partie :
       HighScore.envoyer("Jonathan", 1234).then(rang => {
         if (rang === 1) alert("Nouveau record !");
         else if (rang > 0) alert("Bravo, tu es " + rang + "e du top 5 !");
       });
     </script>
   Pour un temps (plus petit = mieux) :
     HighScore.init({ jeu: "luge", titre: "Schuss !", plusGrandEstMieux: false, unite: " s", decimales: 2 });

   Avec un mode (un top 5 séparé par mode : difficulté, personnage, objet…) :
     HighScore.init({ jeu: "fronde-furax", mode: "Normal" });
     HighScore.setMode("Difficile");                 // change le top 5 affiché
     HighScore.envoyer("Jonathan", 4200, "Facile");  // ou mode donné à l'envoi

   Avec une remarque (texte libre affiché à côté du score, 80 caractères max) :
     HighScore.envoyer("Jonathan", 4200, "Facile", "batte enflammée");
     HighScore.envoyer("Jonathan", 4200, { mode: "Facile", remarque: "3 joueurs" });

   Options de init : jeu (obligatoire : minuscules, chiffres, - et _), mode, titre, unite,
     plusGrandEstMieux (true par défaut), decimales, position ("haut" | "bas" | "aucun"),
     cible (id d'un élément où afficher le record au lieu du badge flottant).
   Le badge est cliquable : il déplie le top 5.
   ===================================================================== */
(function () {
  // ---- À REMPLIR une seule fois : l'adresse de ton Worker Cloudflare ----
  const WORKER_URL = "https://records-jeux.johnmooz.workers.dev";
  // -----------------------------------------------------------------------

  // records.json est à côté de scores.js (secours si le Worker ne répond pas)
  const FICHIER_SECOURS = (function () {
    try { return new URL("records.json", document.currentScript.src).href; } catch (e) { return "records.json"; }
  })();
  const workerConfigure = !/VOTRE-NOM/.test(WORKER_URL);
  const TAILLE_TOP = 5;

  const cfg = { jeu: null, mode: "", titre: "", page: "", unite: "", plusGrandEstMieux: true,
                decimales: null, position: "haut", cible: null, format: null };
  let badge = null, ouvert = false;
  let entree = null;          // { jeu, titre, page, unite, plusGrandEstMieux, scores: [...] }
  let enLigne = true;

  /* ---------- outils ---------- */
  function echapper(t) {
    return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function formatNombre(s, decimales) {
    const n = Number(s);
    if (decimales != null) return n.toLocaleString("fr-FR", { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
    return n.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
  }
  // unité spéciale "#m-n" : un niveau codé monde*100 + niveau (402 -> "4-2")
  function formatScore(s, unite, decimales) {
    if (unite === "#m-n") { const n = Math.round(Number(s)); return Math.floor(n / 100) + "-" + (n % 100); }
    return formatNombre(s, decimales) + (unite || "");
  }
  // "2026-12-18" -> "18/12/2026" ; "2026-12-18 18:58" -> "18/12/2026 à 18h58"
  function formatDate(d) {
    if (!d) return "";
    const t = String(d), p = t.slice(0, 10).split("-");
    const h = /^\d{2}:\d{2}/.test(t.slice(11, 16)) ? " à " + t.slice(11, 13) + "h" + t.slice(14, 16) : "";
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] + h : t;
  }
  function maintenant() {
    const d = new Date(), z = n => String(n).padStart(2, "0");
    return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()) + " " + z(d.getHours()) + ":" + z(d.getMinutes());
  }
  function meilleur(a, b, plusGrand) { return plusGrand ? a > b : a < b; }
  function rangPour(score, e) {
    const s = (e && e.scores) || [];
    let pos = s.findIndex(x => meilleur(score, x.score, cfg.plusGrandEstMieux));
    if (pos < 0) pos = s.length;
    return pos < TAILLE_TOP ? pos + 1 : 0;
  }
  // accepte l'ancien format (un seul record)
  function normaliser(r) {
    if (!r) return null;
    if (!Array.isArray(r.scores)) {
      r.scores = r.joueur != null ? [{ joueur: r.joueur, score: r.score, date: r.date || r.date_record || "" }] : [];
    }
    return r;
  }

  /* ---------- cache local ---------- */
  function lireCache() {
    try { return normaliser(JSON.parse(localStorage.getItem(cleCache()))); } catch (e) { return null; }
  }
  function ecrireCache(e) {
    try { localStorage.setItem(cleCache(), JSON.stringify(e)); } catch (err) {}
  }
  function cleCache() { return "top5_" + cfg.jeu + (cfg.mode ? "_" + cfg.mode : ""); }
  function nettoyerMode(m) { return String(m == null ? "" : m).replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 40); }

  /* ---------- badge ---------- */
  function creerBadge() {
    if (cfg.position === "aucun" && !cfg.cible) return;
    if (cfg.cible) {
      badge = typeof cfg.cible === "string" ? document.getElementById(cfg.cible) : cfg.cible;
      if (badge) { badge.style.cursor = "pointer"; badge.addEventListener("click", basculer); return; }
    }
    badge = document.createElement("div");
    badge.id = "highscore-badge";
    badge.style.cssText =
      "position:fixed;left:50%;transform:translateX(-50%);z-index:99999;" +
      (cfg.position === "bas" ? "bottom:8px;" : "top:8px;") +
      "background:rgba(15,23,42,.88);color:#ffd84d;font:600 14px system-ui,sans-serif;" +
      "padding:6px 14px;border-radius:16px;box-shadow:0 2px 10px rgba(0,0,0,.45);" +
      "border:1px solid rgba(255,216,77,.25);cursor:pointer;user-select:none;max-width:94vw;";
    badge.title = "Voir le top 5";
    badge.addEventListener("click", basculer);
    document.body.appendChild(badge);
  }
  function basculer(ev) { if (ev) ev.stopPropagation(); ouvert = !ouvert; afficher(); }

  function afficher() {
    if (!badge) return;
    const scores = (entree && entree.scores) || [];
    const hl = enLigne ? "" : " <span style='opacity:.6;font-weight:400'>· hors ligne</span>";
    const lm = cfg.mode ? " <span style='color:#a5b4fc;font-weight:700'>[" + echapper(cfg.mode) + "]</span>" : "";
    if (!scores.length) { badge.innerHTML = "🏆 Pas encore de record" + lm + hl; return; }
    const r = scores[0];
    let html = "<div style='white-space:nowrap;overflow:hidden;text-overflow:ellipsis'>🏆 Record" + lm + " : <b>" +
      echapper(r.joueur) + "</b> — " + echapper(formatScore(r.score, cfg.unite, cfg.decimales)) +
      " <span style='opacity:.65;font-weight:400'>(" + formatDate(r.date) + ")</span>" + hl +
      " <span style='opacity:.6'>" + (ouvert ? "▲" : "▼") + "</span></div>";
    if (ouvert) {
      const med = ["🥇", "🥈", "🥉", "4.", "5."];
      html += "<table style='margin-top:6px;border-collapse:collapse;font-weight:500;color:#e2e8f0;width:100%'>";
      scores.forEach((s, i) => {
        html += "<tr><td style='padding:2px 8px 2px 0;text-align:center'>" + med[i] + "</td>" +
          "<td style='padding:2px 10px 2px 0;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'>" + echapper(s.joueur) +
            (s.remarque ? "<div style='font-size:11px;opacity:.6;overflow:hidden;text-overflow:ellipsis'>" + echapper(s.remarque) + "</div>" : "") + "</td>" +
          "<td style='padding:2px 10px 2px 0;text-align:right;color:#ffd84d'>" + echapper(formatScore(s.score, cfg.unite, cfg.decimales)) + "</td>" +
          "<td style='padding:2px 0;opacity:.6;font-size:12px'>" + formatDate(s.date) + "</td></tr>";
      });
      html += "</table>";
    }
    badge.innerHTML = html;
  }

  /* ---------- lecture ---------- */
  async function chargerTout() {
    if (workerConfigure) {
      try {
        const rep = await fetch(WORKER_URL + "/records", { cache: "no-store" });
        if (rep.ok) return (await rep.json()).map(normaliser);
      } catch (e) { /* on passe au secours */ }
    }
    const rep = await fetch(FICHIER_SECOURS + "?t=" + Date.now(), { cache: "no-store" });
    if (!rep.ok) throw new Error("records.json introuvable (" + rep.status + ")");
    const liste = await rep.json();
    return (Array.isArray(liste) ? liste : []).map(normaliser);
  }

  async function chargerJeu() {
    if (workerConfigure) {
      try {
        const rep = await fetch(WORKER_URL + "/records?jeu=" + encodeURIComponent(cfg.jeu) +
                                "&mode=" + encodeURIComponent(cfg.mode), { cache: "no-store" });
        if (rep.ok) return normaliser(await rep.json());
      } catch (e) { /* secours */ }
    }
    const tout = await chargerTout();
    return tout.find(r => r.jeu === cfg.jeu && (r.mode || "") === cfg.mode) || null;
  }

  async function rafraichir() {
    const modeDemande = cfg.mode;
    try {
      const e = await chargerJeu();
      if (modeDemande !== cfg.mode) return entree;   // le mode a changé entre-temps
      entree = e;
      enLigne = true;
      ecrireCache(entree);
    } catch (e) {
      console.warn("[HighScore]", e);
      entree = lireCache();
      enLigne = false;
    }
    afficher();
    return entree;
  }

  /* ---------- API publique ---------- */
  window.HighScore = {
    /** Démarre l'affichage du record pour ce jeu */
    init(options) {
      Object.assign(cfg, options || {});
      cfg.jeu = String(cfg.jeu || "").trim().toLowerCase();
      cfg.mode = nettoyerMode(cfg.mode);
      if (!/^[a-z0-9_-]{1,60}$/.test(cfg.jeu)) {
        console.error("[HighScore] nom de jeu invalide : minuscules, chiffres, - et _ uniquement");
        return;
      }
      if (!cfg.titre) cfg.titre = document.title || cfg.jeu;
      if (!cfg.page) cfg.page = decodeURIComponent(location.pathname.split("/").pop() || "");
      const go = () => { creerBadge(); entree = lireCache(); afficher(); rafraichir(); };
      if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
    },

    /** Envoie un score en fin de partie.
        Renvoie le rang obtenu (1 = nouveau record, 2 à 5 = dans le top 5, 0 = pas classé). */
    async envoyer(joueur, score, mode, remarque) {
      if (mode && typeof mode === "object") { remarque = mode.remarque; mode = mode.mode; }
      remarque = String(remarque == null ? "" : remarque).replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 80);
      score = Number(score);
      if (!cfg.jeu || !isFinite(score)) return 0;
      if (mode !== undefined && nettoyerMode(mode) !== cfg.mode) await HighScore.setMode(mode);
      joueur = String(joueur || "Anonyme").trim().slice(0, 30) || "Anonyme";

      // inutile de déranger le serveur si ce score n'entre pas dans le top 5 connu
      if (entree && enLigne && rangPour(score, entree) === 0) return 0;

      if (workerConfigure) {
        try {
          const rep = await fetch(WORKER_URL + "/score", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ jeu: cfg.jeu, mode: cfg.mode, joueur, score, remarque, plusGrandEstMieux: cfg.plusGrandEstMieux,
                                   titre: cfg.titre, page: cfg.page, unite: cfg.unite })
          });
          const res = await rep.json();
          if (!rep.ok) throw new Error((res && res.erreur) || ("Worker " + rep.status));
          entree = normaliser(res.entree); enLigne = true;
          ecrireCache(entree); afficher();
          return res.rang || 0;
        } catch (e) { console.warn("[HighScore]", e); }
      }

      // hors ligne (ou Worker pas encore configuré) : top 5 gardé sur cet appareil
      const e = entree || { jeu: cfg.jeu, mode: cfg.mode, titre: cfg.titre, page: cfg.page, unite: cfg.unite,
                            plusGrandEstMieux: cfg.plusGrandEstMieux, scores: [] };
      const rang = rangPour(score, e);
      if (rang) {
        const ligne = { joueur, score, date: maintenant() };
        if (remarque) ligne.remarque = remarque;
        e.scores.splice(rang - 1, 0, ligne);
        e.scores = e.scores.slice(0, TAILLE_TOP);
        entree = e; enLigne = false; ecrireCache(e); afficher();
      }
      return rang;
    },

    /** Change de mode (top 5 séparé) et recharge son top 5 */
    async setMode(mode) {
      cfg.mode = nettoyerMode(mode);
      entree = lireCache(); afficher();
      return rafraichir();
    },

    /** Change l'unité, le sens du classement, les décimales et/ou le mode (ex. un jeu avec des modes au chrono et d'autres à la distance) */
    async regler(options) {
      const o = options || {};
      ["unite", "plusGrandEstMieux", "decimales"].forEach(k => { if (k in o) cfg[k] = o[k]; });
      return HighScore.setMode(o.mode !== undefined ? o.mode : cfg.mode);
    },

    /** Le mode actuel ("" = sans mode) */
    getMode() { return cfg.mode; },

    /** Le top 5 connu de ce jeu (dans le mode actuel) (tableau de { joueur, score, date }) */
    top5() { return ((entree && entree.scores) || []).slice(); },

    /** Le meilleur score connu (ou null) */
    get() { return (entree && entree.scores && entree.scores[0]) || null; },

    /** Recharge le top 5 */
    rafraichir,

    /** Montre / masque le badge (ex. pendant le mode VR) */
    afficherBadge(visible) { if (badge) badge.style.display = visible ? "" : "none"; },

    /** Pour le tableau des records : tous les jeux avec leur top 5 */
    tousLesRecords: chargerTout,

    /** Mise en forme d'un score */
    formatScore,
    formatDate
  };
})();
