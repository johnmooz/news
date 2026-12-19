/* =====================================================================
   Worker Cloudflare — Records des jeux de Jonathan stockés sur GitHub
   Garde les 5 meilleures performances de chaque jeu ET de chaque mode
   dans records.json
   ---------------------------------------------------------------------
   Variables à définir dans Cloudflare (Settings > Variables and Secrets) :
     GITHUB_TOKEN    (type SECRET)  jeton fine-grained, dépôt "news" seul,
                                    permission Contents : Read and write
     GITHUB_REPO     (texte)        johnmooz/news
     GITHUB_BRANCH   (texte)        main
     FILE_PATH       (texte)        records.json
     ALLOWED_ORIGINS (texte)        https://johnmooz.github.io
                                    (plusieurs possibles, séparées par des virgules)

   Adresses :
     GET  /records                       -> tous les jeux/modes avec leur top 5
     GET  /records?jeu=luge&mode=Petit   -> un jeu dans un mode (ou null)
     POST /score  {jeu, mode, joueur, score, remarque, plusGrandEstMieux, titre, page, unite}
                                -> { rang: 1..5 (0 = pas dans le top 5),
                                     nouveauRecord: true/false, entree: {...} }

   Format de records.json :
   [
     { "jeu": "yetisport", "mode": "Pingouin", "titre": "YetiSport", "page": "YetiSport.html",
       "unite": " m", "plusGrandEstMieux": true,
       "scores": [ { "joueur": "Jonathan", "score": 1234, "date": "2026-12-18 18:58",
                     "remarque": "batte enflammée" }, ... ] }
   Les anciens scores (sans mode ni remarque) restent valables : mode "" et pas de remarque.
   ]
   ===================================================================== */

const TAILLE_TOP = 5;
const MAX_JEUX = 2000; // nombre maximum de lignes jeu + mode

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin, env);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    if (origin && !cors["Access-Control-Allow-Origin"]) {
      return json({ erreur: "Origine non autorisée" }, 403, cors);
    }

    const url = new URL(request.url);
    try {
      if (request.method === "GET" && url.pathname === "/records") {
        const { records } = await lireFichier(env);
        const jeu = url.searchParams.get("jeu");
        if (jeu) {
          const mode = nettoyer(url.searchParams.get("mode"), 40);
          return json(records.find(r => r.jeu === jeu.toLowerCase() && r.mode === mode) || null, 200, cors);
        }
        return json(records, 200, cors);
      }

      if (request.method === "POST" && url.pathname === "/score") {
        if (!origin) return json({ erreur: "Origine manquante" }, 403, cors);
        let corps;
        try { corps = await request.json(); } catch { return json({ erreur: "JSON invalide" }, 400, cors); }

        const v = valider(corps);
        if (v.erreur) return json({ erreur: v.erreur }, 400, cors);

        // Jusqu'à 4 essais si deux joueurs écrivent en même temps
        for (let essai = 0; essai < 4; essai++) {
          const { records, sha } = await lireFichier(env);
          const trouve = r => r.jeu === v.jeu && r.mode === v.mode;
          let i = records.findIndex(trouve);

          if (i < 0) {
            if (records.length >= MAX_JEUX) return json({ erreur: "Trop de jeux enregistrés" }, 400, cors);
            records.push({ jeu: v.jeu, mode: v.mode, titre: v.titre || v.jeu, page: v.page || "", unite: v.unite || "",
                           plusGrandEstMieux: v.plusGrandEstMieux, scores: [] });
            records.sort((a, b) => a.jeu.localeCompare(b.jeu) || a.mode.localeCompare(b.mode));
            i = records.findIndex(trouve);
          }
          const entree = normaliser(records[i]);
          records[i] = entree;

          const rang = rangPour(v.score, entree);
          if (rang === 0) return json({ rang: 0, nouveauRecord: false, entree }, 200, cors);

          // on met à jour les infos d'affichage si le jeu les fournit
          if (v.titre) entree.titre = v.titre;
          if (v.page) entree.page = v.page;
          if (v.unite !== null) entree.unite = v.unite;

          const ligne = { joueur: v.joueur, score: v.score, date: maintenant() };
          if (v.remarque) ligne.remarque = v.remarque;
          entree.scores.splice(rang - 1, 0, ligne);
          entree.scores = entree.scores.slice(0, TAILLE_TOP);

          const ok = await ecrireFichier(env, records, sha,
            `Score ${entree.titre}${v.mode ? " [" + v.mode + "]" : ""} : ${v.joueur} — ${v.score} (${rang}e)`);
          if (ok) return json({ rang, nouveauRecord: rang === 1, entree }, 200, cors);
          await new Promise(r => setTimeout(r, 300 + Math.random() * 500));
        }
        return json({ erreur: "Conflit, réessayez" }, 409, cors);
      }

      return json({ erreur: "Adresse inconnue" }, 404, cors);
    } catch (e) {
      return json({ erreur: "Erreur serveur : " + e.message }, 500, cors);
    }
  }
};

/* ---------------- date et heure (heure de Paris) : "2026-12-18 18:58" ---------------- */
function maintenant() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
}

/* ---------------- règles du top 5 ---------------- */
function meilleur(a, b, plusGrand) { return plusGrand ? a > b : a < b; }

// Rang (1..5) que prendrait ce score, ou 0 s'il n'entre pas dans le top 5.
// À égalité, le score déjà enregistré reste devant.
function rangPour(score, entree) {
  const s = entree.scores;
  let pos = s.findIndex(x => meilleur(score, x.score, entree.plusGrandEstMieux));
  if (pos < 0) pos = s.length;
  return pos < TAILLE_TOP ? pos + 1 : 0;
}

// Accepte aussi l'ancien format (un seul record par jeu)
function normaliser(r) {
  if (!Array.isArray(r.scores)) {
    r.scores = (r.joueur != null && r.score != null)
      ? [{ joueur: r.joueur, score: r.score, date: r.date || "" }] : [];
    delete r.joueur; delete r.score; delete r.date;
  }
  r.mode = typeof r.mode === "string" ? r.mode : "";
  r.plusGrandEstMieux = r.plusGrandEstMieux !== false;
  if (r.titre == null) r.titre = r.jeu;
  if (r.page == null) r.page = "";
  if (r.unite == null) r.unite = "";
  return r;
}

/* ---------------- validation ---------------- */
function nettoyer(t, max) {
  return String(t == null ? "" : t).replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, max);
}
function valider(c) {
  if (!c || typeof c !== "object") return { erreur: "Données manquantes" };
  const jeu = String(c.jeu || "").trim().toLowerCase();
  if (!/^[a-z0-9_-]{1,60}$/.test(jeu)) return { erreur: "Nom de jeu invalide (lettres, chiffres, - et _)" };
  const joueur = nettoyer(c.joueur, 30) || "Anonyme";
  const score = Number(c.score);
  if (!Number.isFinite(score) || Math.abs(score) > 1e12) return { erreur: "Score invalide" };
  const plusGrandEstMieux = c.plusGrandEstMieux !== false;
  const mode = nettoyer(c.mode, 40);
  const remarque = nettoyer(c.remarque, 80);
  const titre = nettoyer(c.titre, 50);
  let page = String(c.page || "").trim();
  if (!/^[A-Za-z0-9_.\-]{1,80}\.html$/.test(page)) page = "";
  const unite = c.unite == null ? null : String(c.unite).replace(/[\u0000-\u001f<>]/g, "").slice(0, 8);
  return { jeu, mode, joueur, score, remarque, plusGrandEstMieux, titre, page, unite };
}

/* ---------------- GitHub ---------------- */
function ghHeaders(env) {
  return {
    "Authorization": "Bearer " + env.GITHUB_TOKEN,
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "records-jeux-worker"
  };
}
function ghUrl(env) {
  return `https://api.github.com/repos/${env.GITHUB_REPO}/contents/${env.FILE_PATH || "records.json"}`;
}

async function lireFichier(env) {
  const rep = await fetch(ghUrl(env) + "?ref=" + encodeURIComponent(env.GITHUB_BRANCH || "main"),
    { headers: ghHeaders(env) });
  if (rep.status === 404) return { records: [], sha: null };
  if (!rep.ok) throw new Error("lecture GitHub " + rep.status);
  const data = await rep.json();
  let records = [];
  try { records = JSON.parse(decodeBase64(data.content || "") || "[]"); } catch { records = []; }
  if (!Array.isArray(records)) records = [];
  records = records.filter(r => r && typeof r.jeu === "string").map(normaliser);
  return { records, sha: data.sha };
}

async function ecrireFichier(env, records, sha, message) {
  const corps = {
    message,
    content: encodeBase64(JSON.stringify(records, null, 2) + "\n"),
    branch: env.GITHUB_BRANCH || "main"
  };
  if (sha) corps.sha = sha;
  const rep = await fetch(ghUrl(env), {
    method: "PUT",
    headers: { ...ghHeaders(env), "Content-Type": "application/json" },
    body: JSON.stringify(corps)
  });
  if (rep.ok) return true;
  if (rep.status === 409 || rep.status === 422) return false; // fichier modifié entre-temps
  throw new Error("écriture GitHub " + rep.status);
}

/* ---------------- utilitaires ---------------- */
function decodeBase64(b64) {
  const bin = atob(b64.replace(/\s/g, ""));
  return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
}
function encodeBase64(texte) {
  const bytes = new TextEncoder().encode(texte);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

function corsHeaders(origin, env) {
  const autorisees = String(env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
  const h = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
  if (origin && autorisees.includes(origin)) h["Access-Control-Allow-Origin"] = origin;
  return h;
}

function json(data, status, extra) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra }
  });
}
