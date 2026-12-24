/* The R-Type level from my GitHub profile, playable.
   Each enemy is a day I contributed, and the two busiest days are the bosses, named after what I was building.
   The background goes from Marseille to Montréal, like I did. My profile's daily job writes the data; assets/year.json is a copy for when it can't be reached. */
"use strict";
const $ = (id) => document.getElementById(id);
const LIVE = "https://raw.githubusercontent.com/Arjouan/Arjouan/main/assets/level/year.json";

/* ---------- Text ---------- */
const TEXT = {
  en: {
    page: "Arnaud Jouan | Play my year on GitHub", home: "Portfolio", sound: "Sound", pause: "Pause", rocket: "Rocket",
    months: "JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC", boss: (n, d, name = "BOSS") => `${name}: ${n} ON ${d}`, ready: "BOSS AHEAD",
    startTitle: "Play my year on GitHub", start: "Each enemy is a day I contributed. The bosses are my two busiest days.", story: "Fly from Marseille to Montréal. Each enemy is a day I contributed, and the bosses are my two busiest days, named after what I was building.", go: "Play",
    keys: [["Move", "Mouse or arrow keys"], ["Rocket", "Click or Space"], ["Laser", "Fires by itself"]], touch: [["Move", "Drag anywhere"], ["Rocket", "Round button"], ["Laser", "Fires by itself"]],
    total: (n, d) => `${n} contributions over ${d} days`, best: (n) => `Your best: ${n}`,
    pausedTitle: "Paused", paused: (d) => `You're in ${d}.`, resume: "Resume",
    overTitle: "Ship down", over: (n, t, d) => `You cleared ${n} of my ${t} contributions and made it to ${d}.`, again: "Try again",
    winTitle: "Level clear", win: (n, t) => `You cleared ${n} of my ${t} contributions.`, replay: "Play again",
    next: `Next stop: your team? <a href="mailto:arnaud.jouan@epitech.eu">Email me</a> or <a href="https://github.com/Arjouan">see my GitHub</a>.`,
    label: "Pixel-art space shooter. Each enemy is a day of GitHub contributions.",
  },
  fr: {
    page: "Arnaud Jouan | Jouer mon année GitHub", home: "Portfolio", sound: "Son", pause: "Pause", rocket: "Roquette",
    months: "JANV FÉVR MARS AVR MAI JUIN JUIL AOÛT SEPT OCT NOV DÉC", boss: (n, d, name = "BOSS") => `${name}: ${n} LE ${d}`, ready: "BOSS EN VUE",
    startTitle: "Jouez mon année GitHub", start: "Chaque ennemi est un jour où j'ai contribué. Les boss sont mes deux jours les plus chargés.", story: "Volez de Marseille à Montréal. Chaque ennemi est un jour où j'ai contribué, et les boss sont mes deux jours les plus chargés, avec le nom de ce que je construisais.", go: "Jouer",
    keys: [["Bouger", "Souris ou flèches"], ["Roquette", "Clic ou Espace"], ["Laser", "Tire tout seul"]], touch: [["Bouger", "Glissez le doigt"], ["Roquette", "Bouton rond"], ["Laser", "Tire tout seul"]],
    total: (n, d) => `${n} contributions sur ${d} jours`, best: (n) => `Votre record : ${n}`,
    pausedTitle: "Pause", paused: (d) => `Vous êtes en ${d}.`, resume: "Reprendre",
    overTitle: "Vaisseau perdu", over: (n, t, d) => `Vous avez effacé ${n} de mes ${t} contributions et tenu jusqu'en ${d}.`, again: "Réessayer",
    winTitle: "Niveau terminé", win: (n, t) => `Vous avez effacé ${n} de mes ${t} contributions.`, replay: "Rejouer",
    next: `Prochaine étape : votre équipe ? <a href="mailto:arnaud.jouan@epitech.eu">Écrivez-moi</a> ou <a href="https://github.com/Arjouan">voyez mon GitHub</a>.`,
    label: "Jeu de tir spatial en pixel art. Chaque ennemi est un jour de contributions GitHub.",
  },
};
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
let lang = store.get("siteLang") || (navigator.language || "en").slice(0, 2); if (!TEXT[lang]) lang = "en";
const t = () => TEXT[lang];
const coarse = matchMedia("(pointer: coarse)"), calm = matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Pixel art, shared with the profile's level ---------- */
const COLORS = { w: "#e9edf5", c: "#5fe1ff", g: "#7d8799", G: "#4a5266", r: "#e5383b", R: "#8f1d2c", o: "#ff9f1c", y: "#fff27a", p: "#a06bff", P: "#5a35a8", a: "#ffb224", A: "#b06a12", t: "#38c7a0", T: "#1b6f62", k: "#17130c", 1: "#111631", 2: "#1f2750", 3: "#4a568c", 4: "#8a6a2c" };
const mirror = (rows) => [...rows, ...rows.slice(0, -1).reverse()];
const ART = {
  ship: ["....ww..........", "...wwww.........", "rr.wwwwwwcc.....", "orrwwwwwwwccww..", "orrgwwwwwwwwwwww", "rr.gggggggww....", "...ggg..........", "....g..........."],
  e1: mirror(["..TT...", ".TttT..", "TtyttTT", "TttttTo"]),
  e2: mirror(["..r....rr", ".rrr..rr.", "rrrrrrr..", "ryrrrrroo", "rrrrrrrro"]),
  e3: mirror(["...PP...PP.", "..PppPPPpP.", ".PppppppP..", "PpyyppppPoo", "PpyypppppPo"]),
  e4: mirror(["....AAA...AA.", "..AAaaaA.AaA.", ".AaaaaaaAaaA.", "AakkaaaaaaA..", "AakyyaaaaaAoo", "AakyyaaaaaaAo"]),
};
function bossArt(kind) {
  const rows = [];
  for (let j = -11; j <= 11; j++) {
    let row = "";
    for (let i = 0; i < 30; i++) {
      const y = Math.abs(j), x = i - 15;
      let c = ".";
      if (kind === 1) { // a round fortress with an eye and claws
        const d = Math.hypot(x - 2, y * 1.1), claw = Math.abs(Math.hypot(x + 3, y - 1) - 11) < 1.4 && x < 0 && y > 4;
        if (d < 10.5) c = d > 9 ? "P" : (x + y * 2) % 5 === 0 ? "P" : "p";
        if (claw) c = "g";
        if (claw && x < -8) c = "w";
        const eye = Math.hypot(x + 3, y); if (eye < 5) c = eye > 3.8 ? "k" : eye > 2 ? "r" : "y";
        if (x > 9 && x < 14 && (y === 3 || y === 4 || y === 0)) c = "o";
      } else { // a long armoured cruiser with an open core
        const half = x < -4 ? 3 + (x + 15) * 0.45 : x < 8 ? 8 : 8 - (x - 8) * 0.9;
        if (y < half) c = y > half - 1.6 ? "A" : (i % 6 === 0 ? "A" : "a");
        if (y >= 8 && y < 10 && x > -3 && x < 9) c = "g";
        if (y === 10 && x > -7 && x < 5) c = "w";
        if (y < 3 && x > -10 && x < 1) c = y === 2 ? "k" : x > -4 ? "y" : "r";
        if (x > 11 && y < 4 && y !== 2) c = "o";
      }
      row += c;
    }
    rows.push(row);
  }
  return rows;
}
function bake(rows, size = 1, flat) {
  const c = document.createElement("canvas"), g = c.getContext("2d");
  c.width = rows[0].length * size; c.height = rows.length * size;
  rows.forEach((row, y) => { for (let x = 0; x < row.length; x++) if (row[x] !== ".") { g.fillStyle = flat || COLORS[row[x]]; g.fillRect(x * size, y * size, size, size); } });
  return c;
}
const both = (rows, size) => ({ img: bake(rows, size), lit: bake(rows, size, "#fff"), w: rows[0].length * (size || 1), h: rows.length * (size || 1) });
const SPRITE = Object.fromEntries(Object.entries(ART).map(([k, rows]) => [k, both(rows)]));
const BOSS = { 2: [both(bossArt(1), 2), both(bossArt(2), 2)], 3: [both(bossArt(1), 3), both(bossArt(2), 3)] };

/* Five columns per letter, lowest bit on top */
const FONT = Object.fromEntries("A7E1111117E B7F49494936 C3E41414122 D7F4141221C E7F49494941 F7F09090901 G3E41415132 H7F0808087F I00417F4100 J2040413F01 K7F08142241 L7F40404040 M7F020C027F N7F0408107F O3E4141413E P7F09090906 Q3E4151215E R7F09192946 S4649494931 T01017F0101 U3F4040403F V1F2040201F W3F4038403F X6314081463 Y0708700807 Z6151494543 03E5149453E 100427F4000 24261514946 32141454B31 41814127F10 52745454539 63C4A494930 70171090503 83649494936 9064949291E :0036360000 +08083E0808 /2010080402"
  .split(" ").map((s) => [s[0], s.slice(1).match(/../g).map((h) => parseInt(h, 16))]));
function write(text, x, y, { size = 1, align = "left", color = "#f5efe4" } = {}) {
  const wide = (text.length * 6 - 1) * size; x = Math.round(x - (align === "right" ? wide : align === "center" ? wide / 2 : 0)); y = Math.round(y);
  ctx.fillStyle = color;
  for (const ch of text) {
    const [base, accent] = ch.normalize("NFD"), dot = (i, j) => ctx.fillRect(x + i * size, y + j * size, size, size);
    (FONT[base] || []).forEach((bits, i) => { for (let j = 0; j < 7; j++) if (bits >> j & 1) dot(i, j); });
    if (accent === "\u0301") { dot(2, -2); dot(3, -3); }
    if (accent === "\u0300") { dot(2, -2); dot(1, -3); }
    if (ch === "'") { dot(2, 0); dot(2, 1); }
    if (accent === "\u0302") { dot(1, -2); dot(2, -3); dot(3, -2); }
    x += 6 * size;
  }
}

/* ---------- Sound: tiny synth, off until asked ---------- */
let audio = null, loud = false;
function beep(from, to, time, kind = "square", gain = 0.05) {
  if (!loud || !audio) return;
  const o = audio.createOscillator(), g = audio.createGain(), now = audio.currentTime;
  o.type = kind; o.frequency.setValueAtTime(from, now); o.frequency.exponentialRampToValueAtTime(to, now + time);
  g.gain.setValueAtTime(gain, now); g.gain.exponentialRampToValueAtTime(0.0001, now + time);
  o.connect(g).connect(audio.destination); o.start(); o.stop(now + time);
}
$("sound").addEventListener("click", () => {
  loud = !loud; $("sound").setAttribute("aria-pressed", loud);
  if (loud) { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); beep(440, 880, 0.12); }
});

/* ---------- Screen ---------- */
const canvas = $("screen"), ctx = canvas.getContext("2d");
let W = 400, H = 240, SCALE = 3;
const TOP = 26, FOOT = 20, CELL = 24;
const row = (r) => TOP + (r + 0.5) * (H - TOP - FOOT) / 7;
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
  const oldW = W, oldH = H;
  SCALE = Math.max(1.4, Math.min(h / 235, w / 215)); W = Math.ceil(w / SCALE); H = Math.ceil(h / SCALE);
  canvas.width = W; canvas.height = H;
  game.x *= W / oldW; game.y *= H / oldH; game.tx = game.x; game.ty = game.y;
  game.foes.forEach((f) => { if (!f.free) { f.y = row(f.row); f.x += (W - oldW) * 0.7; } });
  if (game.state !== "play") draw();
}
const STARS = Array.from({ length: 90 }, () => [Math.random(), Math.random(), Math.random()]);

/* ---------- Game ---------- */
let year = { days: [], total: 0, bosses: [], weeks: 0, start: 0, scenes: [], captions: [] };
const HP = [0, 1, 2, 4, 6], BOSS_HP = [80, 110], SHIELDS = 4, ROCKETS = 3;
const game = { state: "start", x: 60, y: 120, tx: 60, ty: 120, foes: [], shots: [], rockets: [], hostile: [], bits: [], tags: [], boss: null, scroll: 0, time: 0, score: 0, shield: SHIELDS, ammo: ROCKETS, safe: 0, cool: 0, stage: 0, wait: 0, shake: 0, beam: null, end: 0, won: false, pace: 1 };
const held = new Set();

function load(data) {
  const all = data.days.map(([date, count, level]) => ({ date, count, level: Math.max(1, Math.min(4, level)) })).filter((d) => d.count > 0 && /^\d{4}-\d\d-\d\d$/.test(d.date)).sort((a, b) => a.date < b.date ? -1 : 1);
  if (!all.length) throw new Error("no contributions");
  const bosses = [...all].sort((a, b) => b.count - a.count || (a.date < b.date ? 1 : -1)).slice(0, 2).sort((a, b) => a.date < b.date ? -1 : 1);
  const DAY = 864e5, first = Date.parse(all[0].date), start = first - new Date(first).getUTCDay() * DAY;
  all.forEach((d) => { const n = Math.round((Date.parse(d.date) - start) / DAY); d.week = Math.floor(n / 7); d.row = n % 7; });
  year = { days: all.filter((d) => !bosses.includes(d)), active: all.length, total: all.reduce((n, d) => n + d.count, 0), bosses, weeks: all.at(-1).week + 1, start, scenes: [], captions: [], shore: Infinity };
  // What the dates mean to me. Without it, the level is the plain one.
  const story = data.story; if (!story) return;
  const weekOf = (iso) => Math.floor((Date.parse(iso) - start) / DAY / 7);
  bosses.forEach((b) => { const [name, art] = story.bosses[b.date] || []; if (story.art[art]) { b.name = name; b.look = { 2: both(story.art[art], 2), 3: both(story.art[art], 3) }; } });
  year.scenes = story.scenes.map(([date, id]) => ({ week: weekOf(date), img: bake(story.art[id], 3) })).filter((q) => q.week >= 0);
  year.captions = story.captions.map(([date, en, fr]) => ({ week: weekOf(date), en, fr })).filter((q) => q.week >= 0);
  year.shore = weekOf(story.arrival);
}
const month = (date) => t().months.split(" ")[+date.slice(5, 7) - 1];
const pretty = (date) => `${+date.slice(8)} ${month(date)}`;
const monthName = (date) => new Date(date + "T12:00Z").toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { month: "long", timeZone: "UTC" });
// The date under the middle of the screen, for the panels
const here = () => new Date(Math.min(year.start + Math.max(0, Math.min(year.weeks - 1, Math.floor((game.scroll + W * 0.5 - W * 0.62) / CELL))) * 6048e5 + 3 * 864e5, Date.now())).toISOString().slice(0, 10);

function reset() {
  Object.assign(game, { x: W * 0.15, y: H / 2, tx: W * 0.15, ty: H / 2, shots: [], rockets: [], hostile: [], bits: [], tags: [], boss: null, scroll: 0, time: 0, score: 0, shield: SHIELDS, ammo: ROCKETS, safe: 2, cool: 0, stage: 0, wait: 0, shake: 0, beam: null, end: 0, won: false });
  // Narrow screens leave less time to react, so everything there is slower.
  game.pace = Math.max(0.6, Math.min(1, W / 360));
  game.foes = year.days.map((d) => ({ ...d, x: W * 0.62 + d.week * CELL, y: row(d.row), hp: HP[d.level], lit: 0, clock: 0.6 + Math.random() * 1.4, sway: Math.random() * 6, free: false }));
}
function burst(x, y, n, speed = 60) {
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = 10 + Math.random() * speed, life = 0.25 + Math.random() * 0.4; game.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life }); }
}
const aim = (x, y, speed, turn = 0) => { const a = Math.atan2(game.y - y, game.x - x) + turn; speed *= game.pace; game.hostile.push({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed }); };
function fireRocket() {
  if (game.state !== "play" || !game.ammo || game.end) return;
  game.ammo--; game.rockets.push({ x: game.x + 8, y: game.y + 3, vx: 60, vy: 30 }); beep(180, 620, 0.25, "sawtooth"); count();
}
function hurt() {
  if (game.safe > 0 || game.end) return;
  game.shield--; game.safe = 1.8; game.shake = calm.matches ? 0 : 0.3; burst(game.x, game.y, 26, 90); beep(300, 60, 0.4, "sawtooth", 0.08);
  if (!game.shield) { burst(game.x, game.y, 60, 130); game.end = 1.3; game.won = false; }
}
function kill(f) {
  game.score += f.count; burst(f.x, f.y, 12 + f.level * 7, 50 + f.level * 15); game.tags.push({ x: f.x, y: f.y, text: f.count ? `+${f.count}` : "", life: 0.9 }); beep(500 - f.level * 60, 90, 0.16);
  if (f.level >= 3 && game.ammo < 5) { game.ammo++; count(); }
}
function strike(target, damage) { target.hp -= damage; target.lit = 0.06; if (target.hp <= 0 && !target.dead) { target.dead = true; target.boss ? fell(target) : kill(target); } }
function fell(b) {
  game.score += b.count; game.hostile = []; game.beam = null; game.shake = calm.matches ? 0 : 0.6;
  for (let i = 0; i < 6; i++) burst(b.x + (Math.random() - 0.5) * b.w, b.y + (Math.random() - 0.5) * b.h, 26, 120);
  game.tags.push({ x: b.x, y: b.y, text: `+${b.count}`, life: 1.6, size: 2 }); beep(240, 30, 0.9, "sawtooth", 0.1);
  game.foes.forEach((f) => { if (f.minion && !f.dead) { f.dead = true; burst(f.x, f.y, 12); } });
  game.boss = null; game.stage++; game.wait = 1.8; game.shield = Math.min(SHIELDS, game.shield + 1); game.ammo = Math.max(game.ammo, 3); count();
  if (game.stage >= year.bosses.length) { game.end = 1.8; game.won = true; }
}
function count() { $("rockets").textContent = game.ammo; $("rocket").disabled = !game.ammo; }

function step(s) {
  const g = game; g.time += s; g.safe -= s; g.shake = Math.max(0, g.shake - s);
  if (g.end) { g.end -= s; if (g.end <= 0) return finish(); }
  const alive = !(g.end && !g.won);

  /* Ship */
  const kx = (held.has("right") ? 1 : 0) - (held.has("left") ? 1 : 0), ky = (held.has("down") ? 1 : 0) - (held.has("up") ? 1 : 0);
  if (kx || ky) { const k = 165 * s / (kx && ky ? 1.414 : 1); g.tx = g.x + kx * k; g.ty = g.y + ky * k; g.x = g.tx; g.y = g.ty; }
  const ease = 1 - Math.exp(-s * 16); g.x += (g.tx - g.x) * ease; g.y += (g.ty - g.y) * ease;
  g.x = Math.max(10, Math.min(W * 0.8, g.x)); g.y = Math.max(TOP + 4, Math.min(H - FOOT - 2, g.y));

  /* Laser */
  g.cool -= s; if (g.cool <= 0 && alive && !g.won) { g.cool = 0.14; g.shots.push({ x: g.x + 9, y: g.y }); beep(1100, 500, 0.05, "square", 0.012); }

  /* The year scrolls by, faster through quiet weeks */
  const left = g.foes.filter((f) => !f.minion), near = left.some((f) => f.x < W + CELL && f.x > -10), rush = near ? 1 : 6;
  const roll = left.length ? 27 * g.pace * rush * s : 0; g.scroll += roll;

  g.foes.forEach((f) => {
    f.lit -= s; f.sway += s * 2.4;
    const seen = f.x < W - 4;
    if (f.level === 2 && !f.free && seen && f.x < W * 0.86) f.free = true; // kamikaze
    if (f.free) { f.vx = Math.min(125 * g.pace, (f.vx || 30) + 60 * g.pace * s); f.x -= f.vx * s; f.y += Math.max(-38 * g.pace * s, Math.min(38 * g.pace * s, g.y - f.y)); }
    else { f.x -= roll; f.y = row(f.row) + (f.level === 1 ? Math.sin(f.sway) * 4 : Math.sin(f.sway * 0.7) * 7); }
    if (f.level > 2 && seen && f.x > g.x + 40) { f.clock -= s; if (f.clock <= 0) { f.clock = (f.level === 3 ? 2.2 : 2.6) / g.pace; aim(f.x - 6, f.y, 72); if (f.level === 4) { aim(f.x - 6, f.y, 72, 0.32); aim(f.x - 6, f.y, 72, -0.32); } } }
    const box = SPRITE["e" + f.level];
    if (!f.dead && alive && Math.abs(f.x - g.x) < box.w / 2 + 5 && Math.abs(f.y - g.y) < box.h / 2 + 2) { if (g.safe <= 0) { f.dead = true; kill(f); hurt(); } }
  });

  /* Bosses, once the last week has gone by */
  if (!g.foes.length && !g.boss && g.stage < year.bosses.length && !g.end) {
    g.wait += g.stage || g.wait ? 0 : 1.6; g.wait -= s;
    if (g.wait <= 0) { const size = W < 300 ? 2 : 3, d = year.bosses[g.stage], art = d.look?.[size] || BOSS[size][g.stage]; g.boss = { ...d, boss: true, art, w: art.w, h: art.h, x: W + art.w, y: H / 2, hp: BOSS_HP[g.stage] * g.pace, full: BOSS_HP[g.stage] * g.pace, lit: 0, clock: 1.6, turn: 0, age: 0 }; }
  }
  if (g.boss) bossStep(g.boss, s);

  /* Shots */
  const targets = [...g.foes.filter((f) => !f.dead && f.x < W + 4), ...(g.boss ? [g.boss] : [])];
  const size = (q) => q.boss ? [q.w / 2 - 3, q.h / 2 - 5] : [SPRITE["e" + q.level].w / 2 + 1, SPRITE["e" + q.level].h / 2 + 2];
  g.shots = g.shots.filter((b) => {
    b.x += 330 * s;
    const hit = targets.find((q) => { const [w, h] = size(q); return !q.dead && Math.abs(q.x - b.x) < w + 5 && Math.abs(q.y - b.y) < h; });
    if (hit) { strike(hit, 1); if (!hit.dead) burst(b.x, b.y, 2, 30); return false; }
    return b.x < W + 10;
  });
  g.rockets = g.rockets.filter((r) => {
    const q = targets.filter((f) => !f.dead && f.x > r.x - 10).sort((a, b) => (b.level || 9) - (a.level || 9) || Math.hypot(a.x - r.x, a.y - r.y) - Math.hypot(b.x - r.x, b.y - r.y))[0];
    if (q) { const a = Math.atan2(q.y - r.y, q.x - r.x), k = 1 - Math.exp(-s * 7); r.vx += (Math.cos(a) * 230 - r.vx) * k; r.vy += (Math.sin(a) * 230 - r.vy) * k; } else r.vx += 300 * s;
    r.x += r.vx * s; r.y += r.vy * s; if (Math.random() < 0.6) g.bits.push({ x: r.x - 5, y: r.y, vx: -20, vy: 0, life: 0.25 });
    const hit = targets.find((f) => { const [w, h] = size(f); return !f.dead && Math.abs(f.x - r.x) < w + 4 && Math.abs(f.y - r.y) < h + 3; });
    if (hit) { burst(r.x, r.y, 24, 90); beep(160, 40, 0.3, "sawtooth"); targets.forEach((f) => { if (!f.dead && (f === hit || Math.hypot(f.x - r.x, f.y - r.y) < 30)) strike(f, 8); }); return false; }
    return r.x < W + 20 && r.y > 0 && r.y < H;
  });
  g.hostile = g.hostile.filter((b) => {
    b.x += b.vx * s; b.y += b.vy * s;
    if (alive && Math.abs(b.x - g.x) < 7 && Math.abs(b.y - g.y) < 4 && g.safe <= 0) { hurt(); return false; }
    return b.x > -5 && b.x < W + 60 && b.y > 0 && b.y < H;
  });
  g.foes = g.foes.filter((f) => !f.dead && f.x > -12);
  g.bits = g.bits.filter((b) => { b.x += b.vx * s; b.y += b.vy * s; b.life -= s; return b.life > 0; });
  g.tags = g.tags.filter((b) => { b.y -= 14 * s; b.life -= s; return b.life > 0; });
}

function bossStep(b, s) {
  const g = game, home = W - b.w / 2 - 8; b.age += s * g.pace; b.lit -= s; b.clock -= s * g.pace;
  b.x += (home - b.x) * (1 - Math.exp(-s * 2.2)); b.y = H / 2 + 3 + Math.sin(b.age * 0.9) * (H - TOP - FOOT - b.h) * 0.45;
  const angry = b.hp < b.full * 0.4, mouth = b.x - b.w * 0.36;
  if (b.clock <= 0 && !g.end) {
    b.turn++;
    if (g.stage === 0) { // fortress: aimed volleys, then a ring
      if (b.turn % 3) { [-0.26, 0, 0.26].forEach((a) => aim(mouth, b.y, 86, a)); b.clock = angry ? 0.95 : 1.25; }
      else { for (let i = 0; i < 10; i++) { const a = Math.PI * (0.55 + i * 0.1); g.hostile.push({ x: mouth, y: b.y, vx: Math.cos(a) * 58 * g.pace, vy: Math.sin(a) * 58 * g.pace }); } b.clock = 1.7; }
    } else if (b.turn % 3 === 0) { g.beam = { warm: 0.9, life: 0.6 }; b.clock = 2.5; } // cruiser: a beam with a warning, kamikazes, volleys
    else if (b.turn % 3 === 1) { for (const k of angry ? [-1, 0, 1] : [-1, 1]) g.foes.push({ minion: true, free: true, level: 2, count: 0, hp: 2, x: b.x, y: b.y + k * b.h * 0.42, lit: 0, sway: 0, clock: 9 }); b.clock = 1.9; }
    else { [-0.4, -0.14, 0.14, 0.4].forEach((a) => aim(mouth, b.y, 84, a)); b.clock = 1.4; }
  }
  if (g.beam) {
    if (g.beam.warm > 0) { g.beam.warm -= s; if (g.beam.warm <= 0) beep(90, 60, 0.6, "sawtooth", 0.09); }
    else { g.beam.life -= s; if (Math.abs(g.y - b.y) < 8 && g.x < b.x) hurt(); if (g.beam.life <= 0) g.beam = null; }
  }
  if (Math.abs(b.x - g.x) < b.w / 2 && Math.abs(b.y - g.y) < b.h / 2 - 4) hurt();
}

/* ---------- Drawing ---------- */
const stamp = (art, x, y, lit) => ctx.drawImage(lit ? art.lit : art.img, Math.round(x - art.w / 2), Math.round(y - art.h / 2));
function draw() {
  const g = game; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#04050d"; ctx.fillRect(0, 0, W, H);
  if (g.shake) ctx.translate(Math.round((Math.random() - 0.5) * g.shake * 12), Math.round((Math.random() - 0.5) * g.shake * 12));
  const drift = calm.matches ? 0 : g.time;
  STARS.forEach(([x, y, d]) => { ctx.fillStyle = d > 0.8 ? "#c9d4ff" : d > 0.5 ? "#6b78b0" : "#39406b"; const v = 6 + d * d * 70; ctx.fillRect(Math.round((((x * W - drift * v) % W) + W) % W), Math.round(y * H), d > 0.8 ? 4 : d > 0.5 ? 2 : 1, 1); });

  /* The contribution graph: one dot per day, months underneath */
  const x0 = W * 0.62 - g.scroll, from = Math.max(0, Math.floor(-x0 / CELL)), to = Math.min(year.weeks - 1, Math.ceil((W - x0) / CELL));
  if (year.scenes.length) {
    const ground = H - 17, beach = Math.round(x0 + year.shore * CELL);
    year.scenes.forEach((q) => { const x = Math.round(x0 + q.week * CELL); if (x < W && x + q.img.width > 0) ctx.drawImage(q.img, x, ground - q.img.height + 4); });
    ctx.fillStyle = "#1f2f5e"; for (let x = Math.floor(-x0 / 15), v = x0 + x * 15; v < Math.min(W, beach); x++, v += 15) ctx.fillRect(Math.round(v), ground + (x & 1) * 3, 9, 1);
    if (beach < W) { ctx.fillStyle = "#4a568c"; ctx.fillRect(Math.max(0, beach), ground, W, 2); }
  }
  for (let w = from; w <= to; w++) {
    const x = Math.round(x0 + w * CELL); ctx.fillStyle = "#262d58"; for (let r = 0; r < 7; r++) ctx.fillRect(x, Math.round(row(r)), 2, 2);
    const day = new Date(year.start + w * 6048e5); if (day.getUTCDate() < 8) write(t().months.split(" ")[day.getUTCMonth()], x - 4, H - 12, { color: "#8a93b8" });
  }
  g.foes.forEach((f) => stamp(SPRITE["e" + f.level], f.x, f.y, f.lit > 0));
  if (g.beam && g.boss) {
    const b = g.boss, x = b.x - b.w * 0.36;
    if (g.beam.warm > 0) { ctx.fillStyle = Math.floor(g.beam.warm * 12) % 2 ? "#e5383b" : "#8f1d2c"; ctx.fillRect(0, Math.round(b.y), x, 1); }
    else { ctx.fillStyle = "#ff9f1c"; ctx.fillRect(0, Math.round(b.y) - 6, x, 13); ctx.fillStyle = "#fff27a"; ctx.fillRect(0, Math.round(b.y) - 3, x, 7); }
  }
  if (g.boss) stamp(g.boss.art, g.boss.x, g.boss.y, g.boss.lit > 0);
  ctx.fillStyle = "#5fe1ff"; g.shots.forEach((b) => ctx.fillRect(Math.round(b.x), Math.round(b.y), 9, 1));
  g.rockets.forEach((r) => { ctx.save(); ctx.translate(Math.round(r.x), Math.round(r.y)); ctx.rotate(Math.atan2(r.vy, r.vx)); ctx.fillStyle = "#e9edf5"; ctx.fillRect(-4, -1, 7, 3); ctx.fillStyle = "#e5383b"; ctx.fillRect(3, 0, 2, 1); ctx.restore(); });
  g.hostile.forEach((b) => { const x = Math.round(b.x), y = Math.round(b.y); ctx.fillStyle = "#ff9f1c"; ctx.fillRect(x - 2, y - 1, 5, 3); ctx.fillRect(x - 1, y - 2, 3, 5); ctx.fillStyle = "#fff27a"; ctx.fillRect(x - 1, y - 1, 3, 3); });
  g.bits.forEach((b) => { ctx.fillStyle = b.life > 0.4 ? "#fff3b0" : b.life > 0.18 ? "#ff9f1c" : "#a4262c"; const z = b.life > 0.35 ? 2 : 1; ctx.fillRect(Math.round(b.x), Math.round(b.y), z, z); });
  const gone = g.end && !g.won, blink = g.safe > 0 && g.state === "play" && Math.floor(g.safe * 9) % 2;
  if (!gone && !blink) { stamp(SPRITE.ship, g.x, g.y); ctx.fillStyle = "#ffd24a"; ctx.fillRect(Math.round(g.x) - 11 - (calm.matches ? 0 : Math.floor(g.time * 20) % 3), Math.round(g.y) - 1, 3, 2); }
  g.tags.forEach((b) => write(b.text, b.x, b.y - 10, { align: "center", color: "#ffb224", size: b.size || 1 }));

  /* Score, shield, rockets, boss */
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (g.state === "start") return;
  write(`${g.score}/${year.total}`, 8, 8, { color: "#5fe1ff" });
  for (let i = 0; i < SHIELDS; i++) { ctx.fillStyle = i < g.shield ? "#38c7a0" : "#262d58"; ctx.fillRect(8 + i * 9, 18, 7, 3); }
  for (let i = 0; i < g.ammo; i++) { ctx.fillStyle = "#e5383b"; ctx.fillRect(52 + i * 6, 18, 4, 3); }
  if (g.boss) {
    const bar = Math.min(110, W * 0.4); write(t().boss(g.boss.count, pretty(g.boss.date), g.boss.name), W - 8, 8, { align: "right", color: "#ffb224" });
    ctx.fillStyle = "#3a2a12"; ctx.fillRect(W - 8 - bar, 18, bar, 3); ctx.fillStyle = "#e5383b"; ctx.fillRect(W - 8 - bar, 18, Math.max(0, bar * g.boss.hp / g.boss.full), 3);
  } else if (g.wait > 0 && !g.end && !g.foes.length) write(t().ready, W / 2, H / 2 - 7, { align: "center", size: 2, color: "#ffb224" });
  else if (!g.end) { const said = year.captions.filter((q) => x0 + q.week * CELL < W * 0.55).at(-1); if (said) write(said[lang], W - 8, 8, { align: "right", color: "#ffb224" }); }
}

/* ---------- Panel and flow ---------- */
let last = 0, frame = 0;
function tick(now) {
  frame = 0; if (game.state !== "play") return;
  const s = Math.min(0.034, (now - last) / 1000); last = now;
  step(s); draw(); if (game.state === "play") frame = requestAnimationFrame(tick);
}
function play() {
  game.state = "play"; $("panel").hidden = true; $("pause").hidden = false; $("rocket").hidden = !coarse.matches; document.body.classList.add("playing");
  count(); document.activeElement?.blur(); last = performance.now(); if (!frame) frame = requestAnimationFrame(tick);
}
function stop(state) {
  game.state = state; held.clear(); $("pause").hidden = true; $("rocket").hidden = true; document.body.classList.remove("playing"); panel(); $("panel").hidden = false; draw(); $("go").focus({ preventScroll: true });
}
function finish() {
  const best = Math.max(+store.get("yearBest") || 0, game.score); store.set("yearBest", best);
  game.last = here(); stop(game.won ? "win" : "over");
}
function panel() {
  const m = t(), g = game, best = +store.get("yearBest") || 0, start = g.state === "start";
  $("title").textContent = { start: m.startTitle, pause: m.pausedTitle, over: m.overTitle, win: m.winTitle, play: "" }[g.state];
  $("text").textContent = start ? (year.scenes.length ? m.story : m.start) : g.state === "pause" ? m.paused(monthName(here())) : g.state === "over" ? m.over(g.score, year.total, monthName(g.last)) : m.win(g.score, year.total);
  $("go").textContent = start ? m.go : g.state === "pause" ? m.resume : g.state === "over" ? m.again : m.replay;
  $("keys").hidden = g.state === "over" || g.state === "win";
  $("keys").innerHTML = (coarse.matches ? m.touch : m.keys).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("");
  $("note").innerHTML = g.state === "win" || g.state === "over" ? m.next : m.total(year.total, year.active) + (best ? `<br>${m.best(Math.min(best, year.total))}` : "");
}
function speak() {
  document.documentElement.lang = lang; document.title = t().page; canvas.setAttribute("aria-label", t().label);
  document.querySelectorAll("[data-t]").forEach((e) => { e.textContent = t()[e.dataset.t]; });
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  if (game.state === "play") return; panel(); draw();
}
const pause = () => { if (game.state === "play" && !game.end) stop("pause"); };

$("go").addEventListener("click", () => { if (game.state !== "pause") reset(); play(); });
$("pause").addEventListener("click", pause);
$("rocket").addEventListener("pointerdown", (e) => { e.preventDefault(); fireRocket(); });
$("rocket").addEventListener("click", (e) => { if (!e.detail) fireRocket(); }); // keyboard and assistive tech
document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.lang; store.set("siteLang", lang); speak(); b.blur(); }));
addEventListener("blur", pause); document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
new ResizeObserver(resize).observe(canvas);

const KEYS = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", KeyA: "left", KeyD: "right", KeyW: "up", KeyS: "down" };
addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.code === "Escape" || e.code === "KeyP") { if (game.state === "play") pause(); else if (game.state === "pause") play(); return; }
  if (game.state !== "play" || e.target.closest?.("button, a")) return;
  if (KEYS[e.code]) { held.add(KEYS[e.code]); e.preventDefault(); }
  if (e.code === "Space") { e.preventDefault(); if (!e.repeat) fireRocket(); }
});
addEventListener("keyup", (e) => held.delete(KEYS[e.code]));

/* A mouse leads the ship; a finger drags it from wherever it touches. */
let drag = null;
const at = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / SCALE, (e.clientY - r.top) / SCALE]; };
canvas.addEventListener("pointermove", (e) => {
  if (game.state !== "play") return; const [x, y] = at(e);
  if (e.pointerType === "mouse") { game.tx = x; game.ty = y; }
  else if (drag && drag.id === e.pointerId) { game.tx = Math.max(10, Math.min(W * 0.8, drag.x + (x - drag.px) * 1.25)); game.ty = Math.max(TOP + 4, Math.min(H - FOOT - 2, drag.y + (y - drag.py) * 1.25)); }
});
canvas.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "mouse") { if (e.button === 0) fireRocket(); return; }
  if (!drag) { const [px, py] = at(e); drag = { id: e.pointerId, px, py, x: game.x, y: game.y }; canvas.setPointerCapture(e.pointerId); }
});
for (const n of ["pointerup", "pointercancel"]) canvas.addEventListener(n, (e) => { if (drag?.id === e.pointerId) drag = null; });

/* ---------- Data ---------- */
async function read(url) { const r = await fetch(url, { signal: AbortSignal.timeout(3000) }); if (!r.ok) throw new Error(r.status); const d = await r.json(); load(d); }
$("go").disabled = true;
read(LIVE).catch(() => read("assets/year.json")).then(() => { resize(); reset(); $("go").disabled = false; speak(); $("go").focus({ preventScroll: true, focusVisible: false }); })
  .catch(() => { $("text").textContent = lang === "fr" ? "Le niveau n'a pas pu se charger. Rechargez la page pour réessayer." : "The level couldn't load. Reload the page to try again."; });
