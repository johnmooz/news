/* =====================================================================
   quitter-vr.js — Menu « Quitter » commun à tous les jeux VR de Jonathan
   ---------------------------------------------------------------------
   À placer dans la page juste après <head>, avant les scripts du jeu :
     <script src="quitter-vr.js"></script>
   Rien d'autre à faire. Dans le casque, maintenir B ou Y pendant 1 seconde
   ouvre le menu : Continuer / Changer de jeu / Sortir de la VR / Quitter le jeu.
   « Changer de jeu » ouvre le menu de tous les jeux VR (dépôt apk4quest, dossier menu).
   Marche avec toutes les versions de three.js et avec les pages en WebGL pur.
   ===================================================================== */
(function () {
  "use strict";
  const DUREE = 1000;        // temps d'appui sur B ou Y, en millisecondes
  const AIDE = 7000;         // durée du rappel affiché en entrant en VR
  const FIN = "fin-vr";      // repère d'adresse de la page de fin
  const VENU = "menu-vr";    // repère d'adresse d'un jeu ouvert depuis le menu
  const MENU = location.hostname === "localhost" ? "/menu/" : "https://johnmooz.github.io/apk4quest/menu/";

  /* ---------- page de fin : le jeu et sa musique sont arrêtés ---------- */
  const adresse = new URL(location.href);
  const memoire = { lire() { try { return sessionStorage.getItem(VENU); } catch (e) { return null; } }, garder() { try { sessionStorage.setItem(VENU, "1"); } catch (e) { } } };
  if (adresse.searchParams.has(VENU)) {
    adresse.searchParams.delete(VENU); memoire.garder();
    try { history.replaceState(history.state, "", adresse.href); } catch (e) { }
  }
  if (adresse.searchParams.has(FIN)) {
    adresse.searchParams.delete(FIN);
    window.stop();
    document.documentElement.innerHTML = '<head><meta name="viewport" content="width=device-width"><title>Partie terminée</title><style>' +
      'body{margin:0;min-height:100vh;display:grid;place-items:center;background:#1b1730;color:#f3eefb;font:20px/1.5 system-ui,sans-serif;text-align:center}' +
      'main{padding:24px;max-width:560px}h1{margin:0 0 12px;font-size:38px;line-height:1.15}p{margin:0 0 26px;color:#bfb4d8}' +
      'button{display:block;width:100%;font:700 21px system-ui,sans-serif;padding:18px;margin:0 0 14px;border:0;border-radius:14px;background:#f2b566;color:#2a1a05;cursor:pointer}' +
      'button+button{background:#3f3763;color:#fff}</style></head><body><main><h1>Partie terminée</h1>' +
      '<p>Pour revenir à l’accueil du casque, ferme cette fenêtre ou appuie sur le bouton Meta de la manette droite.</p>' +
      '<button id="m">Changer de jeu</button><button id="r">Rejouer</button><button id="f">Fermer la fenêtre</button></main></body>';
    document.getElementById("m").onclick = () => location.replace(MENU);
    document.getElementById("f").onclick = e => {
      window.close(); // si le navigateur refuse, dire quoi faire
      setTimeout(() => { e.target.textContent = "Appuie sur le bouton Meta de la manette droite"; }, 400);
    };
    document.getElementById("r").onclick = () => location.replace(adresse.href);
    return;
  }
  function changerDeJeu() { location.href = MENU; }
  function quitterLeJeu() {
    window.close(); // permis quand la fenêtre a été ouverte par l'application
    setTimeout(() => { const u = new URL(location.href); u.searchParams.set(FIN, "1"); location.replace(u.href); }, 350);
  }

  /* ---------- retrouver le contexte de dessin du jeu ---------- */
  const dessins = new WeakMap(); // session -> { gl, liaison }
  for (const nom of ["XRWebGLLayer", "XRWebGLBinding"]) {
    const Base = window[nom];
    if (!Base) continue;
    window[nom] = class extends Base {
      constructor(session, gl, options) {
        super(session, gl, options);
        const d = dessins.get(session) || {};
        d.gl = gl;
        if (nom === "XRWebGLBinding") d.liaison = this;
        dessins.set(session, d);
      }
    };
    Object.defineProperty(window[nom], "name", { value: nom });
  }

  /* ---------- pendant le menu, le jeu ne voit plus les boutons ---------- */
  let masque = false;
  const desc = window.XRInputSource && Object.getOwnPropertyDescriptor(XRInputSource.prototype, "gamepad");
  const manette = s => desc && desc.get ? desc.get.call(s) : s.gamepad;
  if (desc && desc.get && desc.configurable) {
    const repos = Object.freeze({ pressed: false, touched: false, value: 0 });
    Object.defineProperty(XRInputSource.prototype, "gamepad", { ...desc, get() {
      const g = desc.get.call(this);
      if (!masque || !g) return g;
      return { id: g.id, index: g.index, connected: g.connected, mapping: g.mapping, timestamp: g.timestamp, hapticActuators: g.hapticActuators,
        vibrationActuator: g.vibrationActuator, buttons: Array.from(g.buttons, () => repos), axes: Array.from(g.axes, () => 0) };
    } });
  }

  /* ---------- petites matrices (colonnes, comme WebGL) ---------- */
  function mul(a, b) {
    const r = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let l = 0; l < 4; l++) for (let k = 0; k < 4; k++) r[c * 4 + l] += a[k * 4 + l] * b[c * 4 + k];
    return r;
  }
  const point = (m, x, y, z) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];

  /* ---------- images : le menu et le rappel ---------- */
  const L = 1024, H = 1050, LARGEUR = .95, HAUTEUR = LARGEUR * H / L;
  const BOUTONS = [
    { t: "Continuer", y: 250, f: "#f2b566", c: "#2a1a05" },
    { t: "Changer de jeu", y: 440, f: "#3f3763", c: "#ffffff" },
    { t: "Sortir de la VR", y: 630, f: "#3f3763", c: "#ffffff" },
    { t: "Quitter le jeu", y: 820, f: "#c93a3a", c: "#ffffff" }
  ].map(b => ({ ...b, x: 92, l: 840, h: 160 }));
  const POLICE = 'system-ui,"Segoe UI",Roboto,sans-serif';
  function toile(l, h) { const c = document.createElement("canvas"); c.width = l; c.height = h; return c; }
  function rond(g, x, y, l, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + l, y, x + l, y + h, r); g.arcTo(x + l, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + l, y, r); g.closePath();
  }
  function peindreMenu(c, vises) {
    const g = c.getContext("2d");
    g.clearRect(0, 0, L, H);
    rond(g, 6, 6, L - 12, H - 12, 60); g.fillStyle = "#1b1730"; g.fill();
    g.lineWidth = 6; g.strokeStyle = "#6a5f98"; g.stroke();
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = "#f3eefb"; g.font = "700 78px " + POLICE; g.fillText("Menu", L / 2, 105);
    g.fillStyle = "#bfb4d8"; g.font = "38px " + POLICE; g.fillText("Vise un bouton et appuie sur la gâchette", L / 2, 188);
    BOUTONS.forEach((b, i) => {
      rond(g, b.x, b.y, b.l, b.h, 36); g.fillStyle = b.f; g.fill();
      if (vises.includes(i)) { g.lineWidth = 12; g.strokeStyle = "#ffffff"; g.stroke(); }
      g.fillStyle = b.c; g.font = "700 64px " + POLICE; g.fillText(b.t, L / 2, b.y + b.h / 2 + 4);
    });
  }
  function peindreAide(c, avance) {
    const g = c.getContext("2d");
    g.clearRect(0, 0, 1024, 128);
    rond(g, 4, 4, 1016, 120, 58); g.fillStyle = "rgba(27,23,48,.92)"; g.fill();
    if (avance > 0) { g.save(); g.clip(); g.fillStyle = "#c93a3a"; g.fillRect(0, 0, 1024 * avance, 128); g.restore(); }
    g.fillStyle = "#ffffff"; g.font = "700 50px " + POLICE; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(avance > 0 ? "Continue d’appuyer pour le menu…" : "Menu et quitter : maintiens B ou Y", 512, 68);
  }

  /* ---------- dessin par-dessus l'image du jeu ---------- */
  function Peintre(gl) {
    const v2 = typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext;
    const ext = v2 ? null : gl.getExtension("OES_vertex_array_object");
    if (!v2 && !ext) return null;
    const nuance = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const prog = gl.createProgram();
    gl.attachShader(prog, nuance(gl.VERTEX_SHADER, "attribute vec2 p;uniform mat4 m;varying vec2 u;void main(){u=vec2(p.x+.5,.5-p.y);gl_Position=m*vec4(p,0.,1.);}"));
    gl.attachShader(prog, nuance(gl.FRAGMENT_SHADER, "precision mediump float;uniform sampler2D i;uniform vec4 c;uniform float n;varying vec2 u;" +
      "void main(){if(n<.5)gl_FragColor=texture2D(i,u);else{float a=n>1.5?1.-smoothstep(.4,.5,length(u-.5)):1.;gl_FragColor=vec4(c.rgb,c.a*a);}}"));
    gl.bindAttribLocation(prog, 0, "p"); gl.linkProgram(prog);
    const U = { m: gl.getUniformLocation(prog, "m"), i: gl.getUniformLocation(prog, "i"), c: gl.getUniformLocation(prog, "c"), n: gl.getUniformLocation(prog, "n") };
    const lier = v => v2 ? gl.bindVertexArray(v) : ext.bindVertexArrayOES(v);
    const CLE_VAO = v2 ? gl.VERTEX_ARRAY_BINDING : ext.VERTEX_ARRAY_BINDING_OES;
    const OPTIONS = [gl.BLEND, gl.DEPTH_TEST, gl.CULL_FACE, gl.SCISSOR_TEST, gl.STENCIL_TEST, gl.SAMPLE_ALPHA_TO_COVERAGE].concat(v2 ? [gl.RASTERIZER_DISCARD] : []);
    const LECTURE = [gl.UNPACK_FLIP_Y_WEBGL, gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, gl.UNPACK_ALIGNMENT].concat(v2 ? [gl.UNPACK_ROW_LENGTH, gl.UNPACK_IMAGE_HEIGHT, gl.UNPACK_SKIP_PIXELS, gl.UNPACK_SKIP_ROWS, gl.UNPACK_SKIP_IMAGES] : []);
    let vao = null, cadre = null;
    const textures = new Map();
    let garde;
    return {
      /* garde l'état du jeu, exécute f, puis remet tout comme avant */
      debut() {
        const P = c => gl.getParameter(c);
        garde = { prog: P(gl.CURRENT_PROGRAM), vao: P(CLE_VAO), tampon: P(gl.ARRAY_BUFFER_BINDING), unite: P(gl.ACTIVE_TEXTURE), vue: P(gl.VIEWPORT), masque: P(gl.COLOR_WRITEMASK), prof: P(gl.DEPTH_WRITEMASK),
          opt: OPTIONS.map(o => gl.isEnabled(o)), eq: [P(gl.BLEND_EQUATION_RGB), P(gl.BLEND_EQUATION_ALPHA)], fn: [P(gl.BLEND_SRC_RGB), P(gl.BLEND_DST_RGB), P(gl.BLEND_SRC_ALPHA), P(gl.BLEND_DST_ALPHA)],
          lect: LECTURE.map(P), fb: P(gl.FRAMEBUFFER_BINDING), fbl: v2 ? P(gl.READ_FRAMEBUFFER_BINDING) : null, pub: v2 ? P(gl.PIXEL_UNPACK_BUFFER_BINDING) : null };
        gl.activeTexture(gl.TEXTURE0);
        garde.tex = P(gl.TEXTURE_BINDING_2D);
        if (v2) { garde.ech = P(gl.SAMPLER_BINDING); gl.bindSampler(0, null); gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, null); }
        LECTURE.forEach(k => gl.pixelStorei(k, k === gl.UNPACK_ALIGNMENT ? 4 : 0));
        OPTIONS.forEach(o => gl.disable(o));
        gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.colorMask(true, true, true, true); gl.depthMask(false);
        if (!vao) {
          vao = v2 ? gl.createVertexArray() : ext.createVertexArrayOES();
          lier(vao);
          gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-.5, -.5, .5, -.5, -.5, .5, .5, .5]), gl.STATIC_DRAW);
          gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        }
        lier(vao); gl.useProgram(prog); gl.uniform1i(U.i, 0);
      },
      fin() {
        const g = garde;
        lier(g.vao); gl.useProgram(g.prog); gl.bindBuffer(gl.ARRAY_BUFFER, g.tampon);
        gl.bindTexture(gl.TEXTURE_2D, g.tex); if (v2) { gl.bindSampler(0, g.ech); gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, g.pub); }
        gl.activeTexture(g.unite); LECTURE.forEach((k, i) => gl.pixelStorei(k, g.lect[i]));
        OPTIONS.forEach((o, i) => g.opt[i] ? gl.enable(o) : gl.disable(o));
        gl.blendEquationSeparate(...g.eq); gl.blendFuncSeparate(...g.fn); gl.colorMask(...g.masque); gl.depthMask(g.prof); gl.viewport(...g.vue);
        if (v2) { gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, g.fb); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, g.fbl); } else gl.bindFramebuffer(gl.FRAMEBUFFER, g.fb);
      },
      image(c, change) {
        let t = textures.get(c);
        if (!t || change) {
          if (!t) { t = gl.createTexture(); textures.set(c, t); }
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        }
        return t;
      },
      /* choisit où dessiner pour un œil ; faux si impossible */
      oeil(session, liaison, vue) {
        const e = session.renderState, base = e.baseLayer;
        let z;
        if (base) { gl.bindFramebuffer(gl.FRAMEBUFFER, base.framebuffer); z = base.getViewport(vue); }
        else {
          const couche = e.layers && Array.from(e.layers).find(c => "ignoreDepthValues" in c);
          if (!couche || !liaison) return false;
          const s = liaison.getViewSubImage(couche, vue);
          if (!cadre) cadre = gl.createFramebuffer();
          gl.bindFramebuffer(gl.FRAMEBUFFER, cadre);
          if (v2 && couche.textureArrayLength > 1 && s.imageIndex != null) gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, s.colorTexture, 0, s.imageIndex);
          else gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, s.colorTexture, 0);
          z = s.viewport;
        }
        if (!z) return false;
        gl.viewport(z.x, z.y, z.width, z.height);
        return true;
      },
      carre(m, tex, coul, genre) {
        gl.uniformMatrix4fv(U.m, false, m); gl.uniform1f(U.n, tex ? 0 : genre);
        if (tex) gl.bindTexture(gl.TEXTURE_2D, tex); else gl.uniform4f(U.c, ...coul);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };
  }

  /* ---------- suivi d'une partie en VR ---------- */
  function suivre(session) {
    let repere = null, peintre, ouvert = false, relache = false, appui = 0, debut = 0, verrou = false, place = null, vises = [], peint = null, avancePeinte = -1, arret = false, dernier = null;
    let tMenu = null, tAide = null;
    session.requestReferenceSpace("local").catch(() => session.requestReferenceSpace("viewer")).then(r => { repere = r; }).catch(() => {});
    for (const n of ["select", "selectstart", "squeeze", "squeezestart"]) session.addEventListener(n, e => { if (masque) e.stopImmediatePropagation(); });
    session.addEventListener("end", () => { masque = false; if (!arret) apresVR(); });

    const demande = session.requestAnimationFrame.bind(session);
    session.requestAnimationFrame = f => demande((t, image) => {
      try { f(t, image); }
      finally { try { if (!arret) apres(t, image); } catch (e) { if (!apres.dit) { apres.dit = true; console.warn("quitter-vr", e); } } }
    });

    function apres(t, image) {
      if (!repere) return;
      if (!debut) debut = t;
      const sources = Array.from(session.inputSources || []).filter(s => s.targetRayMode === "tracked-pointer" && !s.hand);
      const enfonce = (s, i) => { const g = manette(s), b = g && g.buttons[i]; return !!(b && b.pressed); };
      const by = sources.some(s => enfonce(s, 5)), gachette = sources.some(s => enfonce(s, 0));

      // B ou Y maintenu : ouvre le menu ; nouvel appui : le referme
      if (!by) { appui = 0; verrou = false; }
      else if (!verrou) {
        if (ouvert) { fermer(); verrou = true; }
        else { if (!appui) appui = t; if (t - appui >= DUREE) { ouvrir(); verrou = true; } }
      }
      const avance = !ouvert && appui && !verrou ? Math.min(1, (t - appui) / DUREE) : 0;
      if (!ouvert && masque && !gachette && !by) masque = false;

      const aide = !ouvert && (avance > .25 || (sources.length && t - debut < AIDE));
      if (!ouvert && !aide) return;
      const pose = image.getViewerPose(repere);
      if (!pose || !pose.views.length) return;
      const tete = pose.transform.matrix, d = dessins.get(session);
      if (!d || !d.gl) return;
      if (peintre === undefined) peintre = Peintre(d.gl);
      if (!peintre) return;

      const formes = [];
      if (ouvert) {
        if (!place) { // devant le joueur, à hauteur des yeux, face à lui
          let x = -tete[8], z = -tete[10], n = Math.hypot(x, z);
          if (n < .2) { x = -tete[4] * Math.sign(tete[9] || 1); z = -tete[6] * Math.sign(tete[9] || 1); n = Math.hypot(x, z) || 1; }
          x /= n; z /= n;
          place = new Float32Array([-z, 0, x, 0, 0, 1, 0, 0, -x, 0, -z, 0, tete[12] + x * 1.5, tete[13] - .05, tete[14] + z * 1.5, 1]);
        }
        if (!gachette) relache = true;
        let clic = -1;
        vises = [];
        const rayons = [];
        for (const s of sources) {
          const p = image.getPose(s.targetRaySpace, repere);
          if (!p) continue;
          const m = p.transform.matrix, o = [m[12], m[13], m[14]], dir = [-m[8], -m[9], -m[10]];
          const nx = place[8], nz = place[10], den = dir[0] * nx + dir[2] * nz, dist = ((place[12] - o[0]) * nx + (place[14] - o[2]) * nz) / den;
          let bout = null;
          if (den < -.01 && dist > 0) {
            const q = [o[0] + dir[0] * dist, o[1] + dir[1] * dist, o[2] + dir[2] * dist];
            const a = (q[0] - place[12]) * place[0] + (q[2] - place[14]) * place[2], b = q[1] - place[13];
            if (Math.abs(a) < LARGEUR / 2 && Math.abs(b) < HAUTEUR / 2) {
              bout = q;
              const px = (a / LARGEUR + .5) * L, py = (.5 - b / HAUTEUR) * H;
              const i = BOUTONS.findIndex(c => px >= c.x && px <= c.x + c.l && py >= c.y && py <= c.y + c.h);
              if (i >= 0) { vises.push(i); if (relache && enfonce(s, 0)) clic = i; }
            }
          }
          rayons.push({ o, dir, bout });
        }
        if (clic >= 0) { fermer(); if (clic > 0) partir(clic); return; }
        const echelle = new Float32Array([LARGEUR, 0, 0, 0, 0, HAUTEUR, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
        formes.push({ voile: true }, { m: mul(place, echelle), menu: true });
        for (const r of rayons) {
          const long = r.bout ? Math.hypot(...r.bout.map((c, i) => c - r.o[i])) : 1.2, mil = r.o.map((c, i) => c + r.dir[i] * long / 2);
          const vers = [tete[12] - mil[0], tete[13] - mil[1], tete[14] - mil[2]]; // ruban tourné vers les yeux
          let c = [r.dir[1] * vers[2] - r.dir[2] * vers[1], r.dir[2] * vers[0] - r.dir[0] * vers[2], r.dir[0] * vers[1] - r.dir[1] * vers[0]];
          const n = Math.hypot(...c) || 1; c = c.map(k => k / n * .005);
          formes.push({ m: new Float32Array([c[0], c[1], c[2], 0, r.dir[0] * long, r.dir[1] * long, r.dir[2] * long, 0, 0, 0, 1, 0, ...mil, 1]), coul: [1, .85, .55, .9], genre: 1 });
          if (r.bout) formes.push({ m: mul(place, (() => { const a = (r.bout[0] - place[12]) * place[0] + (r.bout[2] - place[14]) * place[2]; return new Float32Array([.034, 0, 0, 0, 0, .034, 0, 0, 0, 0, 1, 0, a, r.bout[1] - place[13], .002, 1]); })()), coul: [1, 1, 1, 1], genre: 2 });
        }
      } else formes.push({ aide: true, m: mul(tete, new Float32Array([.8, 0, 0, 0, 0, .1, 0, 0, 0, 0, 1, 0, 0, -.3, -1.25, 1])) });

      peintre.debut();
      try {
        let tm, ta;
        if (ouvert) {
          const cle = vises.join(), change = cle !== peint;
          if (!tMenu) tMenu = toile(L, H);
          if (change) { peindreMenu(tMenu, vises); peint = cle; }
          tm = peintre.image(tMenu, change);
        } else {
          const a = avance > .25 ? Math.ceil(avance * 20) / 20 : 0, change = a !== avancePeinte;
          if (!tAide) tAide = toile(1024, 128);
          if (change) { peindreAide(tAide, a); avancePeinte = a; }
          ta = peintre.image(tAide, change);
        }
        for (const vue of pose.views) {
          if (!peintre.oeil(session, d.liaison, vue)) continue;
          const pv = mul(vue.projectionMatrix, vue.transform.inverse.matrix);
          for (const f of formes) {
            if (f.voile) peintre.carre(new Float32Array([2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]), null, [.03, .02, .08, .6], 1);
            else peintre.carre(mul(pv, f.m), f.menu ? tm : f.aide ? ta : null, f.coul, f.genre);
          }
        }
      } finally { peintre.fin(); }
    }
    function ouvrir() { ouvert = true; masque = true; place = null; relache = false; }
    function fermer() { ouvert = false; debut = -1e9; } // le jeu retrouve les boutons une fois tout relâché
    function partir(choix) { // 1 changer de jeu, 2 sortir de la VR, 3 quitter
      arret = true;
      session.end().catch(() => {}).then(() => { masque = false; if (choix === 1) changerDeJeu(); else if (choix === 3) quitterLeJeu(); else apresVR(); });
    }
  }

  /* ---------- sur la page à plat : changer de jeu ou quitter ---------- */
  function apresVR() { barre(true); }
  function barre(large) {
    const vieux = document.getElementById("quitter-vr"); if (vieux) vieux.remove();
    if (!document.body) return;
    const d = document.createElement("div");
    d.id = "quitter-vr";
    d.style.cssText = "position:fixed;right:14px;bottom:14px;z-index:2147483647;display:flex;gap:10px;margin:0;padding:0";
    const bouton = (texte, titre, fond, f) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = texte; b.title = titre; b.setAttribute("aria-label", titre);
      b.style.cssText = "font:700 18px system-ui,sans-serif;line-height:1.2;padding:" + (large ? "14px 20px" : "12px 15px") + ";border:2px solid #fff;border-radius:999px;color:#fff;cursor:pointer;width:auto;margin:0;opacity:" + (large ? 1 : .8) + ";background:" + fond;
      b.onclick = e => { e.stopPropagation(); f(); };
      d.append(b);
    };
    bouton(large ? "☰ Changer de jeu" : "☰", "Changer de jeu", "#3f3763", changerDeJeu);
    bouton(large ? "✕ Quitter le jeu" : "✕", "Quitter le jeu", "#c93a3a", quitterLeJeu);
    document.body.append(d);
  }
  if (memoire.lire()) { if (document.body) barre(false); else document.addEventListener("DOMContentLoaded", () => barre(false)); }

  const xr = navigator.xr;
  if (!xr || !xr.requestSession) return;
  const demander = xr.requestSession;
  const remplace = function (mode, options) {
    return demander.call(xr, mode, options).then(s => {
      if (String(mode).startsWith("immersive")) {
        const b = document.getElementById("quitter-vr"); if (b) b.remove();
        try { suivre(s); } catch (e) { console.warn("quitter-vr", e); }
      }
      return s;
    });
  };
  try { xr.requestSession = remplace; } catch (e) { }
  if (xr.requestSession !== remplace) Object.defineProperty(xr, "requestSession", { value: remplace, configurable: true, writable: true });
})();
