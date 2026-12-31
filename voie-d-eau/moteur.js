/* Voie d'eau : règles du jeu et joueurs ordinateur (sans affichage ni réseau).
   L'hôte garde l'état complet G ; chaque joueur ne reçoit que vue(G, siège). */
(function (root) {
  'use strict';
  const METIERS = ['moteur', 'coque', 'courant'];
  const SABOTEURS = { 4: 1, 5: 2, 6: 2, 7: 2, 8: 3, 9: 3, 10: 3 };
  const SURFACE = 5, NAUFRAGE = 4;
  // Exigence moyenne par réparateur : réglée par simulation, voir besoin()
  const DUR = { 4: 2.07, 5: 1.57, 6: 1.75, 7: 1.85, 8: 1.55, 9: 1.65, 10: 1.74 };
  let hasard = Math.random;
  const de = n => Math.floor(hasard() * n), pick = a => a[de(a.length)];
  const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = de(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };

  function carte() { // une carte sur trois est mauvaise
    const r = hasard();
    if (r < .24) return { v: -2 };
    if (r < .33) return { v: -3 };
    return { v: r < .59 ? 1 : r < .83 ? 2 : 3, t: pick(METIERS) };
  }
  const effet = (c, t) => c.v > 0 && c.t === t ? c.v + 1 : c.v;
  const actifs = G => G.pl.map((_, i) => i).filter(i => i !== G.sas);
  const besoin = (n, m, sab) => Math.max(2, Math.floor(m * (DUR[n] || 1.5) + (SABOTEURS[n] - sab) * 1.9 + hasard()) + de(3) - 1);

  function creer(joueurs, nbSab, scores) {
    const n = joueurs.length, sab = Math.min(Math.max(1, nbSab || SABOTEURS[n]), Math.floor((n - 1) / 2));
    const traitres = new Set(melange([...Array(n).keys()]).slice(0, sab));
    const G = {
      ev: 1, sab, manche: 0, haut: 0, eau: 0, sas: -1, repos: -1, chef: de(n) - 1, phase: 'role', fini: null,
      pl: joueurs.map((p, i) => ({ nom: p.nom, av: p.av, ctl: p.ctl, rid: p.rid || null, traitre: traitres.has(i), score: scores ? scores[i] || 0 : 0, gain: 0 })),
      prets: Array(n).fill(false), mains: [], jeu: [], votes: [], accus: [], sus: joueurs.map(() => Array(n).fill(0)), histo: []
    };
    return G;
  }
  function manche(G) {
    const n = G.pl.length;
    G.manche++; G.phase = 'jouer';
    do G.chef = (G.chef + 1) % n; while (G.chef === G.sas);
    G.panne = { t: pick(METIERS), x: besoin(n, actifs(G).length, G.sab) };
    G.mains = G.pl.map((_, i) => i === G.sas ? [] : [carte(), carte(), carte()]);
    G.jeu = Array(n).fill(null); G.votes = Array(n).fill(null); G.prets = Array(n).fill(false);
    G.tas = null; G.insp = null; G.verdict = null;
  }
  function reveler(G) {
    const t = G.panne.t, tas = actifs(G).map(i => ({ c: G.jeu[i].c }));
    tas.push({ c: carte(), soute: true });
    G.tas = melange(tas).map(x => ({ v: effet(x.c, t), t: x.c.t || null })); // l'origine n'est jamais envoyée
    G.somme = G.tas.reduce((s, c) => s + c.v, 0);
    G.reussi = G.somme >= G.panne.x;
    if (G.reussi) G.haut++; else G.eau++;
    G.histo.push({ m: G.manche, ok: G.reussi, somme: G.somme, x: G.panne.x });
    G.phase = 'bilan'; G.prets.fill(false);
    soupconsBilan(G);
  }
  function depouiller(G) {
    const n = G.pl.length, nb = Array(n).fill(0);
    G.votes.forEach(v => { if (v >= 0) nb[v]++; });
    const max = Math.max(...nb), tete = nb.map((x, i) => x === max ? i : -1).filter(i => i >= 0);
    const seuil = Math.max(2, Math.ceil(n / 3));
    G.repos = G.sas;                       // celui qui sort du sas ne peut pas y retourner tout de suite
    G.sas = max >= seuil && tete.length === 1 ? tete[0] : -1;
    G.verdict = { nb, seuil, sas: G.sas, egal: max >= seuil && tete.length > 1 };
    G.phase = 'verdict'; G.prets.fill(false);
  }
  function terminer(G) {
    const gagneEquipage = G.fini === 'surface', vus = Array(G.pl.length).fill(0);
    G.accus.forEach(a => vus[a]++);
    G.pl.forEach((p, i) => {
      p.gain = p.traitre === !gagneEquipage ? 2 : 0;
      if (p.traitre ? vus[i] === 0 : G.pl[G.accus[i]].traitre) p.gain++;
      p.score += p.gain;
    });
    G.phase = 'fin'; G.prets.fill(false);
  }
  const cible = (G, i, t) => Number.isInteger(t) && t >= 0 && t < G.pl.length && t !== i;

  // Sièges dont on attend une action
  function attendus(G) {
    const tous = G.pl.map((_, i) => i);
    switch (G.phase) {
      case 'role': case 'bilan': case 'verdict': return tous.filter(i => !G.prets[i]);
      case 'jouer': return actifs(G).filter(i => !G.jeu[i]);
      case 'inspecter': return [G.chef];
      case 'vote': return tous.filter(i => G.votes[i] === null);
      case 'accuser': return tous.filter(i => G.accus[i] === null);
      default: return [];
    }
  }
  const CLAIMS = [1, 2, 3, 4, -2, -3];
  function agir(G, i, a) {
    if (!a || !attendus(G).includes(i)) return false;
    const p = G.phase;
    if (p === 'role' || p === 'bilan' || p === 'verdict') {
      if (a.t !== 'ok') return false;
      G.prets[i] = true;
      if (!attendus(G).length) {
        if (p === 'role') manche(G);
        else if (p === 'bilan') {
          if (G.haut >= SURFACE || G.eau >= NAUFRAGE) { G.fini = G.haut >= SURFACE ? 'surface' : 'naufrage'; G.phase = 'accuser'; G.accus = Array(G.pl.length).fill(null); }
          else G.phase = 'inspecter';
        } else manche(G);
      }
    } else if (p === 'jouer') {
      const c = G.mains[i][a.i];
      if (a.t !== 'jouer' || !Number.isInteger(a.i) || !c || !CLAIMS.includes(a.dit)) return false;
      G.jeu[i] = { c, dit: a.dit, v: effet(c, G.panne.t) };
      if (!attendus(G).length) reveler(G);
    } else if (p === 'inspecter') {
      if (a.t === 'insp' && !G.insp) {
        if (!cible(G, i, a.c) || a.c === G.sas) return false;
        G.insp = { c: a.c, dire: null };
      } else if (a.t === 'dire' && G.insp && ['vrai', 'faux', 'rien'].includes(a.d)) {
        G.insp.dire = a.d; soupconsInsp(G); G.phase = 'vote';
      } else return false;
    } else if (p === 'vote') {
      if (a.t !== 'vote' || !(a.c === -1 || (cible(G, i, a.c) && a.c !== G.sas && a.c !== G.repos))) return false;
      G.votes[i] = a.c;
      if (!attendus(G).length) depouiller(G);
    } else if (p === 'accuser') {
      if (a.t !== 'acc' || !cible(G, i, a.c)) return false;
      G.accus[i] = a.c;
      if (!attendus(G).length) terminer(G);
    }
    G.ev++;
    return true;
  }

  // Ce que le siège i a le droit de voir (i = -1 : écran public)
  function vue(G, i) {
    const fin = G.phase === 'fin', moi = i >= 0 ? G.pl[i] : null, revele = !['role', 'jouer'].includes(G.phase);
    return {
      ev: G.ev, moi: i, n: G.pl.length, sab: G.sab, manche: G.manche, haut: G.haut, eau: G.eau, sas: G.sas, repos: G.repos, chef: G.chef, phase: G.phase, fini: G.fini,
      pl: G.pl.map(p => ({ nom: p.nom, av: p.av, ia: p.ctl === 'ia', score: p.score, gain: fin ? p.gain : 0, traitre: fin ? p.traitre : null })),
      traitre: moi ? moi.traitre : null,
      complices: moi && moi.traitre ? G.pl.map((p, k) => k).filter(k => k !== i && G.pl[k].traitre) : [],
      panne: G.panne || null, main: i >= 0 && G.phase === 'jouer' ? G.mains[i] : [],
      mien: i >= 0 && G.jeu[i] ? { v: G.jeu[i].v, dit: G.jeu[i].dit } : null,
      dits: revele && G.manche ? G.jeu.map(x => x ? x.dit : null) : [],
      tas: revele ? G.tas : null, somme: revele ? G.somme : 0, reussi: revele ? G.reussi : false,
      insp: G.insp ? { c: G.insp.c, dire: G.insp.dire, v: i === G.chef ? G.jeu[G.insp.c].v : null } : null,
      votes: ['verdict', 'fin'].includes(G.phase) ? G.votes : [], verdict: G.verdict || null,
      accus: fin ? G.accus : [], attend: attendus(G), histo: G.histo
    };
  }

  /* ---------- Joueurs ordinateur : ils n'utilisent que les informations publiques et leur propre carte ---------- */
  function soupconsBilan(G) {
    const act = actifs(G), dits = act.map(j => G.jeu[j].dit);
    G.pl.forEach((_, i) => {
      const S = G.sus[i], P = G.tas.map(c => c.v), autres = act.filter(j => j !== i);
      if (G.jeu[i]) P.splice(P.indexOf(G.jeu[i].v), 1);
      const compte = (l, v) => l.filter(x => x === v).length, d2 = autres.map(j => G.jeu[j].dit);
      let louche = 0;
      CLAIMS.forEach(v => {
        const dit = compte(d2, v), a = compte(P, v);
        if (dit > a) autres.forEach(j => { if (G.jeu[j].dit === v) S[j] += 1.3 * (dit - a) / dit; });
        if (v < 0 && a > dit) louche += a - dit;
      });
      autres.forEach(j => {
        if (G.jeu[j].dit < 0) S[j] += .5; else if (louche) S[j] += .5 * louche / autres.length;
        else S[j] *= .88;
      });
    });
  }
  function soupconsInsp(G) {
    const { c, dire } = G.insp, h = G.chef, vrai = G.jeu[c].dit === G.jeu[c].v;
    G.pl.forEach((_, i) => {
      const S = G.sus[i];
      if (i === h) S[c] += vrai ? -.8 : 4;
      else if (i === c) { if (dire === 'faux' && vrai) S[h] += 4; }
      else if (dire === 'faux') { S[c] += Math.max(.4, 1.8 - S[h] * .5); S[h] += .25; }
      else if (dire === 'vrai') S[c] -= S[h] < 1 ? .5 : 0;
      else S[h] += .2;
    });
  }
  const pire = (G, i, ok) => { let b = -1, m = -99; G.pl.forEach((_, j) => { if (j === i || !ok(j)) return; const s = G.sus[i][j] + hasard() * .35; if (s > m) { m = s; b = j; } }); return { j: b, s: m }; };
  function ia(G, i) {
    const moi = G.pl[i], ami = j => moi.traitre && G.pl[j].traitre;
    switch (G.phase) {
      case 'jouer': {
        const l = G.mains[i].map((c, k) => ({ k, v: effet(c, G.panne.t) })).sort((a, b) => a.v - b.v), haut = l[l.length - 1], bas = l[0];
        if (!moi.traitre) return { t: 'jouer', i: haut.k, dit: haut.v };
        const presse = G.eau === NAUFRAGE - 1 || G.haut === SURFACE - 1;
        const x = bas.v < 0 && hasard() > (presse ? .97 : G.manche === 1 ? .55 : .76) ? haut : bas;
        return { t: 'jouer', i: x.k, dit: x.v > 0 && hasard() < .8 ? x.v : pick([1, 2, 2, 3, 3, 4]) };
      }
      case 'inspecter': {
        if (!G.insp) return { t: 'insp', c: pire(G, i, j => j !== G.sas && !ami(j)).j };
        const vrai = G.jeu[G.insp.c].dit === G.jeu[G.insp.c].v;
        if (moi.traitre) return { t: 'dire', d: !vrai ? 'faux' : hasard() < .3 ? 'faux' : hasard() < .5 ? 'rien' : 'vrai' };
        return { t: 'dire', d: vrai ? 'vrai' : 'faux' };
      }
      case 'vote': {
        const p = pire(G, i, j => j !== G.sas && j !== G.repos && !ami(j));
        return { t: 'vote', c: p.j >= 0 && p.s > (moi.traitre ? .8 : 1.05) ? p.j : -1 };
      }
      case 'accuser': return { t: 'acc', c: pire(G, i, j => !ami(j)).j };
      default: return { t: 'ok' };
    }
  }
  root.VoieDEau = { creer, agir, vue, ia, attendus, SABOTEURS, SURFACE, NAUFRAGE, METIERS, regler: (d, h) => { if (d) Object.assign(DUR, d); if (h) hasard = h; } };
})(typeof window === 'undefined' ? globalThis : window);
