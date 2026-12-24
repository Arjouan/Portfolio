/* My journey, playable: a small platform game where you play as me.
   Two levels so far, Marseille and Montréal. Each project you walk past stamps the passport,
   and the blocks in Montréal are my real weeks on GitHub. The drawings are in journey-art.js. */
"use strict";
const $ = (id) => document.getElementById(id);
const LIVE = "https://raw.githubusercontent.com/Arjouan/Arjouan/main/assets/level/year.json";

/* ---------- Text ---------- */
const TEXT = {
  en: {
    page: "Arnaud Jouan | Play my journey", home: "Portfolio", sound: "Sound", pause: "Pause", jump: "Jump", left: "Left", right: "Right",
    months: "JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC", team: "TEAM", contrib: "CONTRIBUTIONS", stamp: "STAMP!", more: "Read more",
    startTitle: "Play my journey", start: "Run from Marseille to Montréal as me. Every project you pass stamps the passport.", go: "Start in Marseille", alt: "Skip to Montréal", note: "About two minutes",
    keys: [["Move", "Arrow keys or A and D"], ["Jump", "Space or up arrow"]], touch: [["Move", "Arrow buttons"], ["Jump", "Hold it to jump higher"]],
    pausedTitle: "Paused", paused: "Take your time.", resume: "Resume", restart: "Restart this level",
    midTitle: "Next stop: Montréal", mid: (n) => n >= 11 ? "The whole team of 11 made it to the plane. The Marseille branch is in good hands." : `${n} of the 11 made it to the plane. The Marseille branch is in good hands.`, board: "Board the plane", again: "Play Marseille again",
    endTitle: "Next stop: your team?", end: (n, all) => `You collected ${n} of my ${all} contributions this year.`, replay: "Play again",
    contact: `<a href="mailto:arnaud.jouan@epitech.eu">Email me</a> or <a href="assets/CV/CV%20Arnaud%20Jouan%20-%20EN.pdf">read my CV</a>`, label: "Pixel-art platform game about my journey from Marseille to Montréal.",
  },
  fr: {
    page: "Arnaud Jouan | Jouer mon parcours", home: "Portfolio", sound: "Son", pause: "Pause", jump: "Saut", left: "Gauche", right: "Droite",
    months: "JANV FÉVR MARS AVR MAI JUIN JUIL AOÛT SEPT OCT NOV DÉC", team: "ÉQUIPE", contrib: "CONTRIBUTIONS", stamp: "TAMPON !", more: "En savoir plus",
    startTitle: "Jouez mon parcours", start: "Courez de Marseille à Montréal dans ma peau. Chaque projet croisé tamponne le passeport.", go: "Partir de Marseille", alt: "Aller à Montréal", note: "Environ deux minutes",
    keys: [["Bouger", "Flèches ou A et D"], ["Sauter", "Espace ou flèche haut"]], touch: [["Bouger", "Boutons fléchés"], ["Sauter", "Maintenez pour sauter plus haut"]],
    pausedTitle: "Pause", paused: "Prenez votre temps.", resume: "Reprendre", restart: "Recommencer le niveau",
    midTitle: "Prochaine étape\u00a0: Montréal", mid: (n) => n >= 11 ? "L'équipe de 11 est au complet devant l'avion. L'antenne de Marseille est entre de bonnes mains." : `${n} membres sur 11 sont arrivés à l'avion. L'antenne de Marseille est entre de bonnes mains.`, board: "Embarquer", again: "Rejouer Marseille",
    endTitle: "Prochaine étape\u00a0: votre équipe\u00a0?", end: (n, all) => `Vous avez ramassé ${n} de mes ${all} contributions de l'année.`, replay: "Rejouer",
    contact: `<a href="mailto:arnaud.jouan@epitech.eu">Écrivez-moi</a> ou <a href="assets/CV/CV%20Arnaud%20Jouan.pdf">lisez mon CV</a>`, label: "Jeu de plateforme en pixel art sur mon parcours, de Marseille à Montréal.",
  },
};
const STOPS = {
  taker: { link: "profile.html#community", en: ["Junior Conseil Taker", "I founded the Marseille branch from scratch and grew it to a team of 11. Pick up the team on your way."], fr: ["Junior Conseil Taker", "J'ai créé l'antenne de Marseille et je l'ai fait grandir jusqu'à 11 membres. Récupérez l'équipe en chemin."] },
  rtype: { link: "projects.html#rtype", en: ["R-Type", "The 1987 arcade game remade in C++20. I built two bosses, the kamikaze enemies, and the laser and rocket weapons."], fr: ["R-Type", "Le jeu d'arcade de 1987 refait en C++20. J'ai créé deux boss, les ennemis kamikazes, le laser et les roquettes."] },
  jeb: { link: "projects.html#jeb", en: ["JEB Incubator", "A web platform for a client simulated by EPITECH, delivered in 21 days and graded A."], fr: ["JEB Incubator", "Une plateforme web pour un client simulé par EPITECH, livrée en 21 jours et notée A."] },
  cobra: { link: "profile.html#community", en: ["Coding Clubs", "As the Cobra Keeper, I organised 34 workshops for more than 901 participants. The cobra gives you a boost."], fr: ["Coding Clubs", "En tant que Cobra Keeper, j'ai organisé 34 ateliers pour plus de 901 participants. Le cobra vous fait rebondir."] },
  reactis: { link: "profile.html#internships", en: ["REACTIS internship", "Six months of Java on a critical application for aircraft maintenance. This plane is ready."], fr: ["Stage chez REACTIS", "Six mois de Java sur une application critique de maintenance aéronautique. Cet avion est prêt."] },
  mcgill: { link: "profile.html", en: ["McGill University", "I'm here on a management exchange until summer 2027, as an EPITECH ambassador and the CNJE's emissary in Canada."], fr: ["Université McGill", "J'y suis en échange en management jusqu'à l'été 2027, comme ambassadeur EPITECH et émissaire de la CNJE au Canada."] },
  year: { link: "https://github.com/Arjouan", en: ["My year on GitHub", "Each step is a real week. The higher it is, the more I contributed."], fr: ["Mon année sur GitHub", "Chaque marche est une vraie semaine. Plus elle est haute, plus j'ai contribué."] },
  meridian: { link: "https://arjouan.github.io/Meridian/", en: ["Meridian", "My solo project: a vessel and container management system for small shipping carriers. You're climbing its containers."], fr: ["Meridian", "Mon projet solo : un système de gestion de navires et de conteneurs pour petits armateurs. Vous grimpez sur ses conteneurs."] },
  nexum: { link: "projects.html#nexum", en: ["Nexum", "One click sets up your whole PC, lights included. I'm Product Owner and developer in a team of five."], fr: ["Nexum", "Un clic règle tout votre PC, lumières comprises. Je suis Product Owner et développeur dans une équipe de cinq."] },
};
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
let lang = store.get("siteLang") || (navigator.language || "en").slice(0, 2); if (!TEXT[lang]) lang = "en";
const t = () => TEXT[lang];
const coarse = matchMedia("(pointer: coarse)"), calm = matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Pixel letters, the same font as play.js ---------- */
const FONT = Object.fromEntries("A7E1111117E B7F49494936 C3E41414122 D7F4141221C E7F49494941 F7F09090901 G3E41415132 H7F0808087F I00417F4100 J2040413F01 K7F08142241 L7F40404040 M7F020C027F N7F0408107F O3E4141413E P7F09090906 Q3E4151215E R7F09192946 S4649494931 T01017F0101 U3F4040403F V1F2040201F W3F4038403F X6314081463 Y0708700807 Z6151494543 03E5149453E 100427F4000 24261514946 32141454B31 41814127F10 52745454539 63C4A494930 70171090503 83649494936 9064949291E :0036360000 +08083E0808 /2010080402 ?0201510906 !00005F0000".split(" ").map((s) => [s[0], s.slice(1).match(/../g).map((h) => parseInt(h, 16))]));
function letters(g, text, x, y, color, size = 1) {
  g.fillStyle = color; x = Math.round(x); y = Math.round(y);
  for (const ch of text) {
    const [base, accent] = ch.normalize("NFD"), dot = (i, j) => g.fillRect(x + i * size, y + j * size, size, size);
    (FONT[base] || []).forEach((bits, i) => { for (let j = 0; j < 7; j++) if (bits >> j & 1) dot(i, j); });
    if (accent === "\u0301") { dot(2, -2); dot(3, -3); } if (accent === "\u0302") { dot(1, -2); dot(2, -3); dot(3, -2); }
    x += 6 * size;
  }
}
const wide = (text, size = 1) => (text.length * 6 - 1) * size;

/* ---------- Sound: tiny synth, off until asked ---------- */
let audio = null, loud = false;
function beep(from, to, time, kind = "square", gain = 0.04) {
  if (!loud || !audio) return;
  const o = audio.createOscillator(), v = audio.createGain(), now = audio.currentTime;
  o.type = kind; o.frequency.setValueAtTime(from, now); o.frequency.exponentialRampToValueAtTime(to, now + time);
  v.gain.setValueAtTime(gain, now); v.gain.exponentialRampToValueAtTime(0.0001, now + time);
  o.connect(v).connect(audio.destination); o.start(); o.stop(now + time);
}
$("sound").addEventListener("click", () => { loud = !loud; $("sound").setAttribute("aria-pressed", loud); if (loud) { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); beep(440, 880, 0.12); } $("sound").blur(); });

/* ---------- Building a level: a grid of 16-pixel tiles, 14 rows high ---------- */
const T = 16, ROWS = 14, FLOOR = 11, TALL = ROWS * T;
const AIR = 0, GROUND = 1, THIN = 2, CELL = 3, BOX = 7, HULL = 13; // THIN can be jumped through from below; 3-6 GitHub squares; 7-12 containers
function level(name, w, look) {
  const L = { name, w, look, tiles: new Uint8Array(w * ROWS), boats: [], foes: [], ice: [], springs: [], mates: [], coins: [], stops: [], labels: [], scenery: [], start: 3 * T, goal: 0, mode: 0 };
  L.at = (x, y) => x < 0 ? GROUND : x >= w || y < 0 || y >= ROWS ? AIR : L.tiles[y * w + x];
  L.fill = (x, y, n, h, type) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + n; i++) L.tiles[j * w + i] = type; };
  L.ground = (a, b, row = FLOOR) => L.fill(a, row, b - a, ROWS - row, GROUND);
  L.add = (paint) => L.scenery.push(paint);
  L.stop = (id, x) => L.stops.push({ id, x: x * T });
  return L;
}
const Y = FLOOR * T;

function marseille() {
  const L = level("MARSEILLE", 176, LOOK);
  L.ground(0, 18); L.ground(42, 108); L.ground(108, 113, 10); L.ground(116, 120, 8); L.ground(123, 127, 6); L.ground(130, 134, 8); L.ground(137, 176);
  [21.5, 27, 32.5, 38].forEach((x, i) => L.boats.push({ x0: x * T, w: 52, top: Y - 3, amp: i % 2 ? 12 : 16, rate: 0.9 + i * 0.13, art: ART.boats[i], lift: 22 }));
  L.add((g) => {
    PIECE.house(g, 5 * T, Y, 104, 96, "#f2d9a8", "#3f7f9c"); PIECE.sign(g, "TAKER", 5 * T + 52, Y - 92, "#17130c", "#ffb224", 2); PIECE.lamp(g, 13.5 * T, Y); PIECE.pine(g, 16 * T, Y); PIECE.pine(g, 1.5 * T, Y, 64);
    PIECE.house(g, 44 * T, Y, 80, 104, "#f0b98a", "#4a8a72"); PIECE.awning(g, 45 * T, 8 * T, 64, "#c8323a"); PIECE.house(g, 49 * T + 4, Y, 76, 124, "#f7e2b8", "#7a5da8"); PIECE.awning(g, 50 * T, 6 * T, 64, "#2f7fa8");
    PIECE.house(g, 54 * T + 4, Y, 104, 7 * T - 4, "#e89a7a", "#3f7f9c"); PIECE.lamp(g, 62.5 * T, Y); PIECE.pine(g, 64 * T, Y, 70);
    PIECE.epitech(g, 66 * T, Y); PIECE.cabinet(g, 71 * T + 4, Y);
    box(g, "#6b4a30", 81 * T, Y - 30, 3, 30); box(g, "#6b4a30", 83 * T + 10, Y - 30, 3, 30); box(g, "#fff", 80 * T + 8, Y - 62, 60, 38); box(g, "#e0607a", 80 * T + 8, Y - 62, 60, 9); letters(g, "JEB", 81 * T + 14, Y - 61, "#fff"); letters(g, "21", 81 * T + 11, Y - 47, "#17130c", 2); PIECE.pine(g, 78.5 * T, Y); PIECE.lamp(g, 86 * T, Y);
    PIECE.club(g, 92 * T, Y, 160, 6 * T); PIECE.pine(g, 104.5 * T, Y, 74); PIECE.pine(g, 111 * T, 10 * T, 44); PIECE.pine(g, 125 * T, 6 * T, 40); PIECE.pine(g, 139 * T, Y); PIECE.lamp(g, 142 * T, Y); PIECE.hangar(g, 146 * T, Y, 352);
  });
  L.fill(45, 8, 4, 1, THIN); L.fill(50, 6, 4, 1, THIN); L.fill(54, 4, 7, 1, THIN); L.fill(92, 5, 10, 1, THIN);
  L.springs.push({ x: 89.5 * T, y: Y, hit: 0 });
  [[13, 11], [27, 8.6], [38, 8.6], [51.5, 6], [58, 4], [76, 11], [96, 5], [100, 5], [125, 6], [143, 11]].forEach(([x, y], i) => L.mates.push({ x: x * T, y: y * T, look: MATES[i], got: false, boat: { 1: L.boats[1], 2: L.boats[3] }[i] }));
  [[47, 9.2, 40], [64, 8.6, 40], [105, 8.4, 44], [118.5, 5.8, 34], [132, 5.6, 34]].forEach(([x, y, r]) => L.foes.push({ x0: x * T, y0: y * T, r, x: 0, y: 0 }));
  L.stop("taker", 8.2); L.stop("rtype", 72.2); L.stop("jeb", 82.3); L.stop("cobra", 88.6); L.stop("reactis", 149); L.goal = 158 * T; L.plane = 157 * T;
  L.sky = ["#3a86c0", "#6db4d8", "#b9dbd8", "#ffe0ae", "#ffc58a"]; L.sea = ["#1f7f9f", "#2f9ab5", "#8fdce0"]; L.deep = "#175f7a"; L.sun = "#fff0b8";
  L.back = [[BACK.calanques, 0.12, 176, 300], [BACK.garde, 0.3, 190, 0], [BACK.basilica, 0.3, 190, 0, true]];
  return L;
}

function montreal(data) {
  const weeks = data.weeks, X0 = 78, X1 = X0 + weeks.length * 2, S = X1 + 9, E = S + 30, w = E + 44, L = level("MONTRÉAL", w, WINTER);
  L.total = data.total; L.snow = true;
  L.ground(0, 57); L.ground(71, S - 3); L.ground(E, w);
  // One pair of blocks per week. Steps up are never higher than a jump.
  let h = 0; weeks.forEach((k, i) => {
    h = Math.min(h + 3, k.sum > 60 ? 5 : k.sum > 25 ? 4 : k.sum > 10 ? 3 : k.sum > 4 ? 2 : k.sum ? 1 : 0); if (h) L.fill(X0 + i * 2, FLOOR - h, 2, h, CELL + Math.min(3, h - 1));
    if (k.sum) L.coins.push({ x: (X0 + i * 2 + 1) * T, y: (FLOOR - h) * T - 14, n: k.sum }); if (k.month !== undefined) L.labels.push({ x: (X0 + i * 2) * T + 2, month: k.month });
  });
  // Meridian's ship
  L.fill(S, 10, 26, 1, HULL); [[2, 1], [6, 2], [10, 3], [14, 1], [17, 2]].forEach(([x, n], i) => { for (let r = 0; r < n; r++) for (let j = 0; j < (i === 3 ? 3 : 4); j += 2) L.fill(S + x + j, 9 - r, 2, 1, BOX + (i * 2 + r + j) % 6); });
  [60, 64, 68].forEach((x, i) => L.boats.push({ x0: x * T, w: 46, top: Y + 1, amp: 9, rate: 0.8 + i * 0.2, art: ART.floe, lift: 0, sink: true }));
  L.add((g) => {
    PIECE.sign(g, "MONTRÉAL", 11 * T, Y - 56, "#1f7a4d", "#fff", 1); box(g, "#7d8799", 11 * T - 1, Y - 43, 3, 43); PIECE.lamp(g, 13.4 * T, Y);
    PIECE.plex(g, 15 * T, Y, 100, "#a5503f"); PIECE.plex(g, 21.5 * T, Y, 100, "#6f7f95"); PIECE.plex(g, 28 * T, Y, 100, "#c07a4a"); PIECE.lamp(g, 35.5 * T, Y); PIECE.mcgill(g, 38 * T, Y); PIECE.lamp(g, 36.8 * T, Y); PIECE.lamp(g, 54 * T, Y);
    PIECE.lamp(g, 72 * T, Y); PIECE.lamp(g, (X1 + 3) * T, Y); PIECE.bridge(g, (S + 22) * T + 8, 10 * T); letters(g, "MERIDIAN", (S + 1) * T, 10 * T + 5, "#fff"); PIECE.lamp(g, (E + 2) * T, Y); PIECE.flat(g, (E + 5) * T, Y); PIECE.lamp(g, (E + 21) * T, Y); PIECE.gate(g, (E + 26) * T, Y);
  });
  for (const x of [16, 22, 29]) { L.fill(x, 8, 5, 1, THIN); L.fill(x + 1, 5, 4, 1, THIN); }
  [18.5, 24.5, 31.5].forEach((x) => L.ice.push({ x: x * T, y0: 9 * T, y: 9 * T, state: 0, clock: 0 }));
  [[18.5, 8], [24.5, 5], [31, 5]].forEach(([x, y]) => L.coins.push({ x: x * T, y: y * T - 14, n: 0 }));
  L.stop("mcgill", 45.5); L.stop("year", 74.5); L.stop("meridian", S + 1.5); L.stop("nexum", E + 12); L.goal = (E + 30) * T; L.desk = (E + 5) * T; L.parked = 2 * T;
  L.sky = ["#1a2146", "#3a3a72", "#75609a", "#d58a93", "#ffc194"]; L.other = ["#150a33", "#33186b", "#6a3fb8", "#b06ae0", "#ff9fd0"]; L.sea = ["#2b5b8c", "#3f77a8", "#b9dcf0"]; L.deep = "#1f456e"; L.sun = "#ffe3c0";
  L.back = [[BACK.royal, 0.14, 186, 0], [BACK.cross, 0.14, 186, 0, true], [BACK.downtown, 0.3, 190, 0]];
  return L;
}

/* Paints the fixed part of a level once */
function paint(L) {
  L.img = sheet(L.w * T, TALL, (g) => {
    L.scenery.forEach((f) => f(g)); const r = seeded(9);
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < L.w; x++) {
      const c = L.at(x, y), X = x * T, V = y * T, top = L.at(x, y - 1) === AIR || L.at(x, y - 1) === THIN; if (!c) continue;
      if (c === GROUND) {
        const [a, b, d] = L.snow ? ["#7e7f9e", "#67688a", "#4e4f70"] : ["#e2cba2", "#cdb083", "#a98a5f"]; box(g, a, X, V, T, T); box(g, b, X, V + 7, T, 1); box(g, b, X + (y % 2 ? 4 : 11), V, 1, 7); box(g, b, X + (y % 2 ? 12 : 3), V + 8, 1, 8); box(g, b, X, V + 15, T, 1); if (r() < 0.3) box(g, b, X + 2 + r() * 8, V + 3 + r() * 8, 4, 2);
        if (L.at(x - 1, y) !== GROUND) box(g, d, X, V, 2, T); if (L.at(x + 1, y) !== GROUND) box(g, d, X + 14, V, 2, T);
        if (top) { if (L.snow) { box(g, "#f4f9ff", X, V, T, 5); box(g, "#cfe0f5", X, V + 5, T, 2); box(g, "#f4f9ff", X + r() * 10, V + 5, 5, 2); } else { box(g, "#fff1cf", X, V, T, 3); box(g, "#b99a6c", X, V + 3, T, 1); } }
      } else if (c === THIN) { if (L.snow) { box(g, "#f4f9ff", X, V, T, 3); box(g, "#26304f", X, V + 3, T, 3); box(g, "#26304f", X + 3, V - 9, 1, 9); box(g, "#26304f", X + 11, V - 9, 1, 9); box(g, "#26304f", X, V - 10, T, 1); } else if (y > 5 || x > 90) box(g, "#fff1cf", X, V, T, 2); }
      else if (c < BOX) { const m = ["#9be9a8", "#40c463", "#30a14e", "#216e39"][c - CELL]; box(g, m, X, V, T, T); box(g, mix(m, "#ffffff", 0.35), X + 1, V + 1, 14, 2); box(g, mix(m, "#000000", 0.28), X, V + 14, T, 2); box(g, mix(m, "#000000", 0.28), X + 15, V, 1, T); if (top) box(g, "#f4f9ff", X, V, T, 3); }
      else if (c < HULL) { const m = ["#c8323a", "#2f7fa8", "#ffb224", "#2e8f6b", "#8a5fc8", "#e07a3a"][c - BOX]; box(g, m, X, V, T, T); for (let i = 1; i < T; i += 4) box(g, mix(m, "#000000", 0.2), X + i, V + 2, 1, 12); box(g, mix(m, "#ffffff", 0.3), X, V, T, 2); box(g, mix(m, "#000000", 0.45), X, V + 14, T, 2); }
    }
    if (L.desk !== undefined) { // the hull, under the containers
      const a = L.tiles.indexOf(HULL) % L.w * T; for (let i = 0; i < 40; i++) box(g, i < 3 ? "#e9edf5" : i < 24 ? "#15294c" : i < 27 ? "#f5efe4" : "#8f1d2c", a - 10 + i * 0.6, 160 + i, 26 * T + 22 - i * 1.2, 1); letters(g, "MERIDIAN", a + 14, 169, "#fff", 1);
    }
  });
  L.backs = L.back.map(([make, f, base, off, once]) => ({ img: make(), f, base, off, once }));
}

/* ---------- Screen ---------- */
const canvas = $("screen"), ctx = canvas.getContext("2d");
let W = 400, H = TALL, DROP = 0;
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
  const s = Math.min(h / TALL, w / 215); W = Math.ceil(w / s); H = Math.ceil(h / s); canvas.width = W; canvas.height = H;
  DROP = Math.round((H - TALL) * 0.62); if (game.state !== "play") draw();
}
const FLAKES = Array.from({ length: 80 }, () => [Math.random(), Math.random(), Math.random()]);

/* ---------- Game ---------- */
const game = { state: "start", place: 0, L: null, x: 0, y: 0, vx: 0, vy: 0, face: 1, ground: false, ride: null, cam: 0, time: 0, coyote: 0, want: 0, stun: 0, safe: [0, 0], trail: [], found: new Set(), sum: 0, bits: [], tags: [], leave: 0, near: null, joined: 0 };
const held = new Set();
let year = { weeks: [], total: 0 };
function load(data) {
  const all = data.days.filter(([d, n]) => /^\d{4}-\d\d-\d\d$/.test(d) && n > 0).sort((a, b) => a[0] < b[0] ? -1 : 1); if (!all.length) throw new Error("no contributions");
  const DAY = 864e5, first = Date.parse(all[0][0]), start = first - new Date(first).getUTCDay() * DAY, weeks = []; let seen = -1;
  all.forEach(([d, n]) => { const k = Math.floor((Date.parse(d) - start) / DAY / 7); (weeks[k] ??= { sum: 0 }).sum += +n; });
  for (let i = 0; i < weeks.length; i++) { weeks[i] ??= { sum: 0 }; const m = new Date(start + (i * 7 + 6) * DAY).getUTCMonth(); if (m !== seen) weeks[i].month = seen = m; }
  year = { weeks, total: all.reduce((s, d) => s + +d[1], 0) };
}
function enter(place) {
  const L = place ? montreal(year) : marseille(); paint(L);
  Object.assign(game, { place, L, x: place ? 8 * T : L.start, y: Y, vx: 0, vy: 0, face: 1, ground: true, ride: null, cam: 0, coyote: 0, want: 0, stun: 0, safe: [L.start, Y], trail: [], sum: 0, bits: [], tags: [], leave: 0, near: null, joined: 0 });
  if (place) game.safe = [8 * T, Y];
}
const say = (text, x, y, color = "#fff27a") => game.tags.push({ text, x, y, color, life: 1.1 });
function puff(x, y, n, colors) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = 15 + Math.random() * 60; game.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, life: 0.3 + Math.random() * 0.4, c: colors[i % colors.length] }); } }
function knock(from) { const g = game; if (g.stun > 0) return; g.stun = 1.1; g.vx = g.x < from ? -150 : 150; g.vy = -190; g.ride = null; g.ground = false; puff(g.x, g.y - 12, 10, ["#fff", "#ffe08a"]); beep(260, 90, 0.2, "sawtooth"); }
function splash() { const g = game; puff(g.x, Y + 12, 24, g.L.sea); beep(400, 70, 0.35, "sine", 0.08); [g.x, g.y] = g.safe; g.vx = g.vy = 0; g.stun = 0.6; g.ride = null; g.trail = []; }

const solid = (x, y) => { const c = game.L.at(Math.floor(x / T), Math.floor(y / T)); return c !== AIR && c !== THIN; };
const HALF = 5, UP = 22;
function step(s) {
  const g = game, L = g.L; g.time += s; if (g.leave) return depart(s);
  g.stun = Math.max(0, g.stun - s); g.want = Math.max(0, g.want - s);

  /* Moving boats carry whoever stands on them */
  L.boats.forEach((b) => { const x = b.x0 + Math.sin(g.time * b.rate) * b.amp; b.dx = x - (b.x ?? x); b.x = x; b.load = (b.load || 0) + ((g.ride === b ? 1 : 0) - (b.load || 0)) * Math.min(1, s * 5); const y = b.top + Math.sin(g.time * 1.9 + b.x0) * 1.5 + b.load * (b.sink ? 6 : 2); b.dy = y - (b.y ?? y); b.y = y; });
  if (g.ride) { g.x += g.ride.dx; g.y = g.ride.y; }

  /* Run and jump */
  const dir = g.stun > 0.75 ? 0 : (held.has("right") ? 1 : 0) - (held.has("left") ? 1 : 0), pull = (dir ? 900 : 1100) * (g.ground ? 1 : 0.7) * s;
  if (dir) g.face = dir; const goal = dir * 122; g.vx += Math.max(-pull, Math.min(pull, goal - g.vx));
  g.coyote = g.ground ? 0.1 : Math.max(0, g.coyote - s);
  if (g.want && g.coyote) { g.vy = -338; g.want = g.coyote = 0; g.ground = false; g.ride = null; puff(g.x, g.y, 4, ["#fff"]); beep(280, 560, 0.12); }
  g.vy = Math.min(420, g.vy + (g.vy < 0 && held.has("jump") ? 880 : g.boost && g.vy < 0 ? 880 : 1500) * s); if (g.vy >= 0) g.boost = false;

  /* Walls */
  let nx = Math.max(HALF, Math.min(L.w * T - HALF, g.x + g.vx * s)); const side = nx + Math.sign(g.vx) * HALF;
  if (g.vx && [g.y - 1, g.y - 11, g.y - UP].some((y) => solid(side, y))) { nx = g.vx > 0 ? Math.floor(side / T) * T - HALF - 0.01 : (Math.floor(side / T) + 1) * T + HALF + 0.01; g.vx = 0; } g.x = nx;
  /* Floors, ceilings and boats */
  const was = g.y, ny = g.y + g.vy * s; g.ground = false; const rode = g.ride; g.ride = null;
  if (g.vy >= 0) {
    const row = Math.floor(ny / T), under = [g.x - HALF + 1, g.x + HALF - 1].some((x) => { const c = L.at(Math.floor(x / T), row); return c !== AIR && (c !== THIN || was <= row * T + 0.5) && was <= row * T + 6; });
    const boat = L.boats.find((b) => Math.abs(g.x - b.x) < b.w / 2 + 3 && ny >= b.y - 0.5 && (was <= b.y + 3 || rode === b));
    if (boat) { g.y = boat.y; g.vy = 0; g.ground = true; g.ride = boat; }
    else if (under) { g.y = row * T; g.vy = 0; g.ground = true; }
    else g.y = ny;
  } else if ([g.x - HALF + 1, g.x + HALF - 1].some((x) => solid(x, ny - UP))) { g.vy = 0; } else g.y = ny;
  if (g.ground && !g.ride && solid(g.x - 20, g.y + 3) && solid(g.x + 20, g.y + 3)) g.safe = [g.x, g.y];
  if (g.y > TALL + 10) return splash();

  /* The team follows in my footsteps */
  g.trail.push([g.x, g.y, g.face, g.ground ? Math.abs(g.vx) > 12 ? "run" : "idle" : "jump"]); if (g.trail.length > 1300) g.trail.shift();
  const near = (o, dx = 14, dy = 26) => Math.abs(o.x - g.x) < dx && Math.abs(o.y - g.y) < dy;
  L.mates.forEach((m) => { if (m.boat) { m.x = m.boat.x + 8; m.y = m.boat.y; } if (!m.got && near(m, 16, 30)) { m.got = true; m.rank = ++g.joined; say(`${g.joined + 1}/11`, m.x, m.y - 30); puff(m.x, m.y - 14, 10, ["#ffb224", "#fff"]); beep(520, 1040, 0.16); } });
  L.coins.forEach((c) => { if (!c.got && near({ x: c.x, y: c.y + 12 }, 13, 24)) { c.got = true; g.sum += c.n; if (c.n) say(`+${c.n}`, c.x, c.y - 6, "#9be9a8"); puff(c.x, c.y, 6, ["#9be9a8", "#fff"]); beep(700, 1200, 0.08); } });
  L.springs.forEach((p) => { p.hit = Math.max(0, p.hit - s); if (g.vy >= 0 && Math.abs(p.x - g.x) < 17 && g.y > p.y - 24 && g.y <= p.y + 1 && (was < p.y - 14 || Math.abs(p.x - g.x) < 10)) { g.y = Math.min(g.y, p.y - 24); g.vy = -455; g.boost = true; g.ground = false; g.coyote = 0; p.hit = 0.25; beep(200, 900, 0.25); } });
  L.foes.forEach((f) => { f.x = f.x0 + Math.sin(g.time * 0.9 + f.x0) * f.r; f.y = f.y0 + Math.sin(g.time * 2.1 + f.x0) * 7; f.left = Math.cos(g.time * 0.9 + f.x0) < 0; if (Math.abs(f.x - g.x) < 13 && Math.abs(f.y - (g.y - 12)) < 16) { if (g.vy > 40 && g.y < f.y + 4) { g.vy = -300; beep(600, 300, 0.12); } else knock(f.x); } });
  L.ice.forEach((c) => {
    if (c.state === 0 && Math.abs(c.x - g.x) < 34 && g.y > c.y0) { c.state = 1; c.clock = 0.45; } else if (c.state === 1 && (c.clock -= s) <= 0) { c.state = 2; c.v = 0; }
    else if (c.state === 2) { c.v += 700 * s; c.y += c.v * s; if (Math.abs(c.x - g.x) < 9 && c.y + 14 > g.y - UP && c.y < g.y) { knock(c.x); c.state = 3; c.clock = 3; puff(c.x, c.y + 8, 10, ["#e6f5ff", "#a4d4f0"]); } else if (c.y > Y - 14) { c.state = 3; c.clock = 3; puff(c.x, Y - 4, 10, ["#e6f5ff", "#a4d4f0"]); } }
    else if (c.state === 3 && (c.clock -= s) <= 0) { c.state = 0; c.y = c.y0; }
  });
  g.bits.forEach((b) => { b.life -= s; b.vy += 240 * s; b.x += b.vx * s; b.y += b.vy * s; }); g.bits = g.bits.filter((b) => b.life > 0);
  g.tags.forEach((b) => { b.life -= s; b.y -= 16 * s; }); g.tags = g.tags.filter((b) => b.life > 0);

  /* Projects */
  const stop = L.stops.find((p) => Math.abs(p.x - g.x) < (g.near === p ? 86 : 26)) || null;
  if (stop !== g.near) { g.near = stop; card(); if (stop && !g.found.has(stop.id)) { g.found.add(stop.id); say(t().stamp, stop.x, Y - 46, "#ffb224"); puff(stop.x, Y - 60, 18, ["#ffb224", "#fff27a", "#e5383b"]); beep(660, 1320, 0.3, "triangle", 0.08); } }
  const lit = L.desk !== undefined && g.x > L.desk + 100 ? 1 : 0; if (lit && !L.on) { L.on = true; beep(300, 900, 0.5, "triangle", 0.08); } L.mode += ((L.on ? 1 : 0) - L.mode) * Math.min(1, s * 2.2);
  if (g.x > L.goal) { g.leave = 0.001; g.vx = 0; g.near = null; card(); beep(330, 990, 0.6, "triangle", 0.08); }
  look(s);
}
function look(s) { const g = game, want = Math.max(0, Math.min(g.L.w * T - W, g.x - W * 0.42 + g.face * W * 0.05)); g.cam += (want - g.cam) * (s ? 1 - Math.exp(-s * 6) : 1); }
function depart(s) { // the plane takes off, or the gate opens
  const g = game; g.leave += s; g.L.mode += ((g.L.on ? 1 : 0) - g.L.mode) * Math.min(1, s * 2);
  look(s); if (g.leave > (g.place ? 1.4 : 3.2)) finish();
}

/* ---------- Drawing ---------- */
const SKY = new Map();
const sky = (colours) => { const key = colours[0] + H; if (!SKY.has(key)) { if (SKY.size > 6) SKY.clear(); SKY.set(key, sheet(1, H, (g) => bands(g, colours, 1, TALL + DROP - 20))); } return SKY.get(key); };
function draw() {
  const g = game, L = g.L; if (!L) return; const cam = Math.round(g.cam), m = L.mode, time = calm.matches ? 0 : g.time;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(sky(L.sky), 0, 0, W, H);
  if (L.other && m > 0.01) { ctx.globalAlpha = m; ctx.drawImage(sky(L.other), 0, 0, W, H); FLAKES.forEach(([a, b, c]) => { ctx.fillStyle = "#fff"; ctx.fillRect(Math.round(a * W), Math.round(b * (DROP + 110)), c > 0.7 ? 2 : 1, c > 0.7 ? 2 : 1); }); ctx.globalAlpha = 1; }
  const sx = Math.round(W * 0.74 - cam * 0.03), sy = DROP + 62; for (const [r, a] of [[26, 0.25], [19, 1]]) { ctx.globalAlpha = a * (1 - m); ctx.fillStyle = L.sun; for (let j = -r; j <= r; j += 2) { const k = Math.round(Math.sqrt(r * r - j * j)); ctx.fillRect(sx - k, sy + j, k * 2, 2); } } ctx.globalAlpha = 1;
  if (!L.snow) for (let i = 0; i < 5; i++) { const x = ((i * 170 - cam * 0.08 - time * 3) % (W + 90) + W + 90) % (W + 90) - 80; ctx.drawImage(CLOUD, Math.round(x), DROP + 18 + (i * 37) % 60); }
  ctx.save(); ctx.translate(0, DROP);
  if (!L.snow) { ctx.fillStyle = "#4fb0c6"; ctx.fillRect(0, 142, W, 90); ctx.fillStyle = "#a6e0e2"; for (let i = 0; i < 26; i++) ctx.fillRect(Math.round(((i * 53 - cam * 0.1 + Math.sin(time + i) * 4) % (W + 20) + W + 20) % (W + 20) - 12), 146 + (i * 17) % 34, 9, 1); }
  L.backs.forEach((b) => { const n = b.img.width, from = Math.round(b.off - cam * b.f); if (b.once) return ctx.drawImage(b.img, from, b.base - b.img.height); for (let x = ((from % n) + n) % n - n; x < W; x += n) ctx.drawImage(b.img, x, b.base - b.img.height); });
  const shade = L.sea[0]; ctx.fillStyle = shade; ctx.fillRect(0, Y + 12, W, H); ctx.fillStyle = L.sea[1]; ctx.fillRect(0, Y + 12, W, 6);
  ctx.translate(-cam, 0);
  if (L.parked !== undefined) ctx.drawImage(ART.plane, L.parked - 60, Y - 50);
  const a = Math.max(0, cam), n = Math.min(W, L.img.width - a); ctx.drawImage(L.img, a, 0, n, TALL, a, 0, n, TALL);
  if (H - DROP > TALL) for (let x = Math.floor(cam / T); x <= (cam + W) / T; x++) if (L.at(x, ROWS - 1) === GROUND) { ctx.fillStyle = L.snow ? "#5d5e80" : "#b99a6c"; ctx.fillRect(x * T, TALL, T, H); }
  if (L.desk !== undefined) desk(L, time, m);
  L.labels.forEach((q) => { if (q.x > cam - 30 && q.x < cam + W) letters(ctx, t().months.split(" ")[q.month], q.x, Y + 20, "#e9edf5"); });
  if (L.place !== 0 && L.snow) { const x = L.goal - 4 * T; const [one, two] = lang === "fr" ? ["PROCHAINE ÉTAPE :", "VOTRE ÉQUIPE ?"] : ["NEXT STOP:", "YOUR TEAM?"]; letters(ctx, one, x + 64 - wide(one) / 2, Y - 102, "#ffb224"); letters(ctx, two, x + 64 - wide(two) / 2, Y - 86, "#fff"); }
  L.stops.forEach((p) => { const got = g.found.has(p.id), y = Y - 74 + Math.sin(time * 3 + p.x) * 2; if (!got) { box(ctx, "#17130c", p.x - 6, y - 1, 13, 15); box(ctx, "#ffb224", p.x - 5, y, 11, 13); letters(ctx, "!", p.x - 2, y + 3, "#17130c"); } });
  L.coins.forEach((c) => { if (c.got) return; const y = Math.round(c.y + Math.sin(time * 4 + c.x) * 2); box(ctx, "#0e3b20", c.x - 5, y - 5, 10, 10); box(ctx, c.n ? "#40c463" : "#ffb224", c.x - 4, y - 4, 8, 8); box(ctx, c.n ? "#c6f7cf" : "#fff27a", c.x - 3, y - 3, 3, 3); });
  L.springs.forEach((p) => ctx.drawImage(ART.cobra[p.hit > 0.08 ? 1 : 0], Math.round(p.x - 15), p.y - 34));
  L.boats.forEach((b) => ctx.drawImage(b.art, Math.round(b.x - b.art.width / 2), Math.round(b.y - b.lift)));
  const flying = g.leave && !g.place, climb = flying ? Math.max(0, g.leave - 0.7) : 0;
  if (L.plane) ctx.drawImage(ART.plane, Math.round(L.plane + climb * climb * 70), Math.round(Y - 51 - Math.max(0, climb - 0.6) ** 2 * 42));
  L.mates.forEach((q) => { if (!q.got) person(ctx, q.x, q.y, q.look, { face: g.x < q.x ? -1 : 1, clock: time + q.x, wave: true }); });
  L.mates.filter((q) => q.got).sort((p, q) => q.rank - p.rank).forEach((q) => { const e = g.trail[Math.max(0, g.trail.length - 1 - q.rank * TRAIL)] || [g.x, g.y, 1, "idle"]; const still = flying || (g.ground && Math.abs(g.vx) < 12 && e[3] === "run"); person(ctx, e[0], e[1], q.look, { face: flying ? 1 : e[2], pose: still ? "idle" : e[3], clock: time + q.rank * 0.13, wave: flying }); });
  const blink = g.stun > 0 && Math.floor(g.stun * 14) % 2; if (!g.leave && !blink) person(ctx, g.x, g.y, L.look, { face: g.face, pose: g.ground ? Math.abs(g.vx) > 12 ? "run" : "idle" : "jump", clock: g.time });
  L.foes.forEach((f) => { if (!Number.isFinite(f.x)) return; ctx.save(); ctx.translate(Math.round(f.x), Math.round(f.y)); if (!f.left) ctx.scale(-1, 1); ctx.drawImage(ART.gull[Math.floor(time * 6 + f.x0) % 2], -11, -7); ctx.restore(); });
  L.ice.forEach((c) => { if (c.state < 3) ctx.drawImage(ART.icicle, Math.round(c.x - 3 + (c.state === 1 ? Math.sin(g.time * 60) : 0)), Math.round(c.y) - 10); });
  for (let x = Math.floor(cam / 12) * 12; x < cam + W; x += 12) { const c = L.at(Math.floor(x / T), ROWS - 1); if (c === GROUND) continue; const y = Y + 14 + Math.round(Math.sin(time * 2 + x * 0.09) * 1.5); ctx.fillStyle = L.sea[2]; ctx.fillRect(x, y, 7, 1); ctx.fillRect(x + 5, y + 12, 5, 1); }
  g.bits.forEach((b) => box(ctx, b.c, b.x, b.y, 2, 2)); g.tags.forEach((b) => { const w = wide(b.text); box(ctx, "#17130c", b.x - w / 2 - 3, b.y - 3, w + 6, 13); letters(ctx, b.text, b.x - w / 2, b.y, b.color); });
  ctx.restore();
  if (L.snow) FLAKES.forEach(([p, q, r]) => { const v = 14 + r * 22; ctx.fillStyle = r > 0.6 ? "#fff" : "#c9d4f0"; ctx.fillRect(Math.round(((p * W + Math.sin(time + q * 9) * 8 - cam * (0.3 + r * 0.6)) % W + W) % W), Math.round((q * H + time * v) % H), r > 0.6 ? 2 : 1, r > 0.6 ? 2 : 1); });
  if (g.state === "start") return;
  /* Counter and passport */
  const label = g.place ? `${W < 260 ? "" : t().contrib + " "}${g.sum}/${L.total}` : `${t().team} ${g.joined + 1}/11`; const w = wide(label); box(ctx, "#17130c", W - w - 14, 5, w + 9, 15); letters(ctx, label, W - w - 9, 9, "#ffb224");
  const ids = Object.keys(STOPS); box(ctx, "#17130c", 5, 5, ids.length * 9 + 5, 15); ids.forEach((id, i) => { box(ctx, g.found.has(id) ? "#ffb224" : "#4a3f2b", 9 + i * 9, 9, 7, 7); if (g.found.has(id)) box(ctx, "#8f1d2c", 11 + i * 9, 11, 3, 3); });
}
/* Nexum's screen: one click changes the room and the sky */
function desk(L, time, m) {
  const x = L.desk, y = Y; if (x > game.cam + W || x + 208 < game.cam) return; ctx.globalAlpha = 0.34 * m; box(ctx, "#a06bff", x, y - 107, 208, 102); ctx.globalAlpha = 1;
  box(ctx, m > 0.4 ? "#5a35a8" : "#2f3b52", x + 100, y - 72, 48, 32); if (m > 0.4) for (let i = 0; i < 14; i++) box(ctx, i % 2 ? "#a06bff" : "#d58af0", x + 102 + (i * 17) % 44, y - 71 + (i * 11) % 29, 3, 2); box(ctx, "#f5efe4", x + 121, y - 67, 6, 22); box(ctx, "#f5efe4", x + 113, y - 59, 22, 6);
  for (const q of [70, 168]) { box(ctx, "#26304f", x + q, y - 88, 3, 60); box(ctx, m > 0.4 ? "#ff9fd0" : "#8a7f70", x + q - 5, y - 94, 13, 9); }
}
const TRAIL = 14, CLOUD = BACK.cloud();

/* ---------- Card, panel and flow ---------- */
function card() {
  const p = game.near, box = $("card"); box.hidden = !p || game.state !== "play"; if (!p) return; const [title, text] = STOPS[p.id][lang];
  box.querySelector("h2").textContent = title; box.querySelector("p").textContent = text; const a = box.querySelector("a"); a.href = STOPS[p.id].link; a.textContent = t().more;
}
let last = 0, frame = 0, rest = 0;
function tick(now) {
  frame = 0; if (game.state !== "play") return; rest += Math.min(0.05, (now - last) / 1000); last = now;
  while (rest >= 1 / 120 && game.state === "play") { step(1 / 120); rest -= 1 / 120; }
  if (game.state !== "play") return; draw(); frame = requestAnimationFrame(tick);
}
function play() { game.state = "play"; $("panel").hidden = true; $("pause").hidden = false; $("pad").hidden = !coarse.matches; document.body.classList.add("playing"); document.activeElement?.blur(); card(); last = performance.now(); rest = 0; if (!frame) frame = requestAnimationFrame(tick); }
function stop(state) { game.state = state; held.clear(); document.querySelectorAll("#pad .down").forEach((b) => b.classList.remove("down")); $("card").hidden = $("pause").hidden = $("pad").hidden = true; document.body.classList.remove("playing"); panel(); $("panel").hidden = false; draw(); $("go").focus({ preventScroll: true }); }
const finish = () => stop(game.place ? "end" : "mid");
function panel() {
  const m = t(), g = game, s = g.state, list = s === "mid" || s === "end";
  $("title").textContent = { start: m.startTitle, pause: m.pausedTitle, mid: m.midTitle, end: m.endTitle, play: "" }[s];
  $("text").textContent = { start: m.start, pause: m.paused, mid: m.mid(g.joined + 1), end: g.L ? m.end(g.sum, g.L.total) : "", play: "" }[s];
  $("go").textContent = { start: m.go, pause: m.resume, mid: m.board, end: m.replay, play: "" }[s];
  $("alt").hidden = s === "end"; $("alt").textContent = { start: m.alt, pause: m.restart, mid: m.again }[s] || "";
  if (s === "end") $("note").innerHTML = m.contact; else $("note").textContent = s === "start" ? m.note : ""; $("note").hidden = s === "pause" || s === "mid";
  $("keys").hidden = list; $("keys").innerHTML = (coarse.matches ? m.touch : m.keys).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("");
  $("found").hidden = !list; $("found").innerHTML = Object.entries(STOPS).map(([id, p]) => g.found.has(id) ? `<li class="got"><a href="${p.link}" target="_blank" rel="noreferrer">${p[lang][0]}</a></li>` : `<li>${p[lang][0]}</li>`).join("");
}
function speak() {
  document.documentElement.lang = lang; document.title = t().page; canvas.setAttribute("aria-label", t().label);
  document.querySelectorAll("[data-t]").forEach((e) => { e.textContent = t()[e.dataset.t]; }); document.querySelectorAll("[data-t-label]").forEach((e) => e.setAttribute("aria-label", t()[e.dataset.tLabel]));
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang)); if (game.state === "play") return card(); panel(); draw();
}
const pause = () => { if (game.state === "play" && !game.leave) stop("pause"); };
$("go").addEventListener("click", () => { const s = game.state; if (s === "end") { game.found.clear(); enter(0); } else if (s === "mid") enter(1); play(); });
$("alt").addEventListener("click", () => { enter(game.state === "start" ? 1 : game.state === "mid" ? 0 : game.place); play(); });
$("pause").addEventListener("click", pause);
document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.lang; store.set("siteLang", lang); speak(); b.blur(); }));
addEventListener("blur", pause); document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
new ResizeObserver(resize).observe(canvas);

const press = (k) => { if (k === "jump" && !held.has("jump")) game.want = 0.13; held.add(k); };
const KEYS = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "jump", Space: "jump", KeyA: "left", KeyD: "right", KeyW: "jump" };
// Letters go by what is printed on the key, so Q and Z also work on French keyboards.
const key = (e) => KEYS[e.code] || { q: "left", z: "jump" }[e.key.toLowerCase()];
addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.code === "Escape" || e.key.toLowerCase() === "p") { if (game.state === "play") pause(); else if (game.state === "pause") play(); return; }
  if (game.state !== "play" || e.target.closest?.("button, a")) return; const k = key(e); if (k) { e.preventDefault(); if (!e.repeat) press(k); }
});
addEventListener("keyup", (e) => held.delete(key(e)));
document.querySelectorAll("#pad button").forEach((b) => {
  const up = () => { held.delete(b.dataset.key); b.classList.remove("down"); };
  b.addEventListener("pointerdown", (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); press(b.dataset.key); b.classList.add("down"); }); for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(n, up);
  b.addEventListener("contextmenu", (e) => e.preventDefault());
});

/* ---------- Data ---------- */
async function read(url) { const r = await fetch(url, { signal: AbortSignal.timeout(3000) }); if (!r.ok) throw new Error(r.status); load(await r.json()); }
$("go").disabled = $("alt").disabled = true;
read(LIVE).catch(() => read("assets/year.json")).then(() => { enter(0); resize(); look(0); $("go").disabled = $("alt").disabled = false; speak(); $("go").focus({ preventScroll: true, focusVisible: false }); })
  .catch(() => { $("text").textContent = lang === "fr" ? "Le jeu n'a pas pu se charger. Rechargez la page pour réessayer." : "The game couldn't load. Reload the page to try again."; });
