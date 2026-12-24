/* Pixel art for journey.js. Everything is drawn from rectangles, one unit per pixel. */
"use strict";
/* Change these colours to change how I look in the game. */
const LOOK = { hair: "#3a281d", skin: "#e6b089", top: "#ffb224", shade: "#c9821a", legs: "#26304f", shoes: "#f5efe4", bag: "#8f3b2e" };
const WINTER = { ...LOOK, top: "#c8323a", shade: "#8f1d2c", hat: "#26304f", scarf: "#ffb224" };
const SKINS = ["#f0c8a4", "#c68d62", "#8a5a3c", "#e6b089", "#5f3c28"], HAIRS = ["#1e1814", "#6b4226", "#c9973f", "#8f3b20", "#2b2b38"], TOPS = [["#38c7a0", "#1b7f6a"], ["#5a7de0", "#3a53a8"], ["#e0607a", "#a33a55"], ["#a06bff", "#6a3fb8"], ["#f5efe4", "#c4bba8"], ["#3aa6d8", "#22729a"]];
const MATES = Array.from({ length: 10 }, (_, i) => ({ skin: SKINS[i % 5], hair: HAIRS[(i * 3 + 1) % 5], top: TOPS[i % 6][0], shade: TOPS[i % 6][1], legs: i % 2 ? "#2c2f3a" : "#4a5a80", shoes: "#e8e2d4", long: i % 3 === 1 }));

const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
const sheet = (w, h, paint) => { const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h); paint(c.getContext("2d"), c); return c; };
const seeded = (s) => () => (s = (s * 48271) % 2147483647) / 2147483647;
const mix = (a, b, t) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");

/* x is the middle of the feet, y the ground. pose: "idle", "run" or "jump" */
function person(g, x, y, look, { face = 1, pose = "idle", clock = 0, wave = false } = {}) {
  g.save(); g.translate(Math.round(x), Math.round(y)); if (face < 0) g.scale(-1, 1);
  const b = (c, ...r) => box(g, c, ...r), beat = Math.floor(clock * 11) % 4, bob = pose === "run" ? beat % 2 : pose === "idle" ? Math.floor(clock * 1.6) % 2 : 0, up = -bob;
  const [l, r, ll, rl] = pose === "jump" ? [-5, 2, 4, 3] : pose === "run" ? [[-5, 3, 5, 4], [-3, 1, 6, 5], [-1, -2, 4, 6], [-3, 1, 5, 6]][beat] : [-4, 1, 6, 6];
  b(look.legs, l, -6, 3, ll - 1); b(look.legs, r, -6, 3, rl - 1); b(look.shoes, l, -7 + ll, 4, 2); b(look.shoes, r, -7 + rl, 4, 2);
  if (look.bag) { b(look.bag, -8, -15 + up, 4, 8); b("#5f231a", -8, -11 + up, 4, 1); }
  b(look.top, -5, -15 + up, 10, 9); b(look.shade, -5, -15 + up, 3, 9); b(look.shade, -5, -7 + up, 10, 1);
  if (wave) { b(look.top, 5, -20 - Math.floor(clock * 5) % 2, 2, 7); b(look.skin, 5, -22 - Math.floor(clock * 5) % 2, 2, 2); }
  else { const swing = pose === "run" ? [2, 0, -2, 0][beat] : 0; b(look.shade, swing, -13 + up, 3, 5); b(look.skin, swing, -8 + up, 3, 2); }
  b(look.skin, -4, -23 + up, 9, 8); b(look.hair, -5, -25 + up, 10, 4); b(look.hair, -5, -22 + up, 3, look.long ? 9 : 4); b("#221a16", 2, -20 + up, 1, 2); b(mix(look.skin, "#803020", 0.25), 3, -17 + up, 2, 1);
  if (look.hat) { b(look.hat, -5, -26 + up, 10, 5); b(look.scarf, -5, -22 + up, 10, 1); b(look.scarf, -1, -28 + up, 3, 2); }
  if (look.scarf) { b(look.scarf, -5, -16 + up, 11, 2); b(look.scarf, -8, -15 + up, 4, 2); }
  g.restore();
}

const ART = {
  gull: [0, 1].map((f) => sheet(22, 14, (g) => { box(g, "#fff", 5, 6, 12, 5); box(g, "#cfd6de", 5, 9, 10, 2); box(g, "#fff", 2, 4, 5, 4); box(g, "#ff9f1c", 0, 6, 2, 2); box(g, "#1d2330", 3, 5, 1, 1); box(g, "#8d9aac", 9, f ? 9 : 1, 7, 2); box(g, "#8d9aac", 10, f ? 11 : 3, 5, 3); box(g, "#1d2330", 17, 7, 4, 2); })),
  cobra: [0, 1].map((f) => sheet(30, 34, (g) => {
    const d = f ? 9 : 0; // the cobra dips when you bounce on it
    box(g, "#2e8f5b", 10, 9 + d, 10, 17 - d); box(g, "#38c77a", 12, 9 + d, 4, 17 - d); box(g, "#2e8f5b", 5, 3 + d, 20, 9); box(g, "#38c77a", 7, 2 + d, 16, 9); box(g, "#fff27a", 9, 5 + d, 2, 3); box(g, "#fff27a", 19, 5 + d, 2, 3); box(g, "#17130c", 10, 6 + d, 1, 2); box(g, "#17130c", 19, 6 + d, 1, 2); box(g, "#e5383b", 14, 10 + d, 2, 4);
    box(g, "#b5793a", 2, 22, 26, 12); box(g, "#d99a52", 0, 21, 30, 3); for (let x = 3; x < 28; x += 5) box(g, "#8a5626", x, 25, 2, 9);
  })),
  boats: [["#1f6f9f", "#fff"], ["#c8323a", "#fff27a"], ["#2e8f6b", "#fff"], ["#e0a030", "#1f4f7f"]].map(([hull, line]) => sheet(56, 44, (g) => { // a "pointu", the old Marseille fishing boat
    box(g, "#7a5330", 26, 0, 2, 22); box(g, "#efe3c8", 14, 4, 11, 3); box(g, "#efe3c8", 11, 7, 14, 3); box(g, "#c8323a", 28, 1, 6, 3);
    box(g, "#c99a5f", 3, 22, 50, 3); for (let i = 0; i < 12; i++) box(g, i < 2 ? line : i < 9 ? hull : mix(hull, "#000000", 0.3), 2 + i, 25 + i, 52 - i * 2, 1); box(g, hull, 0, 19, 4, 7); box(g, hull, 52, 19, 4, 7);
  })),
  floe: sheet(48, 16, (g) => { box(g, "#f4f9ff", 0, 0, 48, 4); box(g, "#cfe3f5", 1, 4, 46, 3); box(g, "#9cc3e2", 4, 7, 39, 3); box(g, "#6b9cc6", 10, 10, 26, 3); }),
  icicle: sheet(7, 16, (g) => { box(g, "#e6f5ff", 0, 0, 7, 4); box(g, "#bfe2f7", 1, 4, 5, 5); box(g, "#a4d4f0", 2, 9, 3, 4); box(g, "#fff", 3, 13, 1, 3); box(g, "#fff", 1, 0, 1, 7); }),
  plane: sheet(124, 52, (g) => {
    for (let i = 0; i < 10; i++) box(g, "#c8323a", 4 + i, 2 + i * 2, 14, 2); box(g, "#8f1d2c", 2, 22, 18, 4);
    box(g, "#f5efe4", 10, 22, 98, 15); box(g, "#fff", 12, 20, 92, 3); box(g, "#f5efe4", 104, 24, 10, 11); box(g, "#f5efe4", 112, 27, 6, 7); box(g, "#c9c1b0", 12, 35, 98, 4); box(g, "#ffb224", 10, 32, 106, 2);
    box(g, "#26304f", 104, 24, 8, 4); for (let x = 28; x < 98; x += 7) box(g, "#26304f", x, 25, 4, 4); box(g, "#a89f8c", 20, 23, 5, 13);
    for (let i = 0; i < 6; i++) box(g, "#9aa4b5", 48 - i * 3, 36 + i, 28, 2); box(g, "#6b7588", 56, 41, 15, 6); box(g, "#17130c", 34, 46, 5, 5); box(g, "#17130c", 98, 44, 5, 7); box(g, "#7d8799", 36, 40, 1, 6);
  }),
};

/* ---------- Scenery pieces: x and base are where they stand ---------- */
const PIECE = {
  pine(g, x, y, h = 58) { box(g, "#6b4a30", x - 2, y - h + 14, 4, h - 14); box(g, "#55381f", x - 2, y - h + 14, 1, h - 14); box(g, "#2f6b47", x - 22, y - h + 4, 44, 11); box(g, "#3f8a58", x - 17, y - h - 3, 34, 9); box(g, "#5aa66c", x - 11, y - h - 5, 18, 4); },
  lamp(g, x, y, light = "#ffe08a") { box(g, "#2b3346", x - 1, y - 44, 3, 44); box(g, "#2b3346", x - 3, y - 3, 7, 3); box(g, "#2b3346", x - 5, y - 47, 11, 3); box(g, light, x - 4, y - 56, 9, 9); box(g, "#2b3346", x - 5, y - 58, 11, 2); },
  house(g, x, y, w, h, c, shutter) {
    box(g, c, x, y - h, w, h); box(g, mix(c, "#7a4030", 0.25), x + w - 4, y - h, 4, h); box(g, "#b9543a", x - 3, y - h - 5, w + 6, 6); box(g, "#8f3b28", x - 3, y - h, w + 6, 1);
    for (let r = y - h + 14; r < y - 42; r += 28) for (let q = x + 9; q < x + w - 14; q += 24) { box(g, "#2c4560", q, r, 8, 14); box(g, "#7fb4cf", q, r, 8, 4); box(g, shutter, q - 5, r - 1, 5, 16); box(g, shutter, q + 8, r - 1, 5, 16); box(g, "#fff3dc", q - 5, r + 15, 18, 2); }
    box(g, "#4a3524", x + w / 2 - 7, y - 25, 14, 25); box(g, "#6b4a30", x + w / 2 - 5, y - 23, 10, 23);
  },
  awning(g, x, y, w, c) { for (let i = 0; i < w; i += 8) { box(g, i % 16 ? "#fff3dc" : c, x + i, y, 8, 8); box(g, i % 16 ? "#d8c9ab" : mix(c, "#000000", 0.25), x + i, y + 8, 8, 3); } },
  /* Board with writing; the text comes from the game's pixel font */
  sign(g, text, x, y, bg, fg, size = 1) { const w = text.length * 6 * size + 9 * size; box(g, bg, x - w / 2, y, w, 13 * size); letters(g, text, x - w / 2 + 5 * size, y + 3 * size, fg, size); return w; },
  cabinet(g, x, y) { box(g, "#1d1440", x, y - 50, 30, 50); box(g, "#5a35a8", x, y - 50, 3, 50); box(g, "#ffb224", x + 2, y - 48, 26, 9); letters(g, "R", x + 8, y - 47, "#17130c"); letters(g, "T", x + 17, y - 47, "#17130c"); box(g, "#04050d", x + 4, y - 37, 22, 17); box(g, "#7d8799", x + 2, y - 18, 26, 5); box(g, "#e5383b", x + 6, y - 21, 3, 4); box(g, "#5fe1ff", x + 17, y - 18, 3, 2); box(g, "#fff27a", x + 22, y - 18, 3, 2); box(g, "#3a2a78", x + 3, y - 12, 24, 12); },
  epitech(g, x, y) {
    box(g, "#e9edf5", x, y - 122, 170, 122); box(g, "#c9d0dd", x, y - 122, 170, 5); box(g, "#1450c8", x, y - 117, 170, 20); letters(g, "EPITECH", x + 14, y - 114, "#fff", 2);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { box(g, "#2c4560", x + 10 + i * 27, y - 90 + r * 26, 19, 18); box(g, i % 3 === r ? "#ffe08a" : "#6fa3c4", x + 10 + i * 27, y - 90 + r * 26, 19, 7); }
    box(g, "#1c2a44", x + 8, y - 36, 154, 36); box(g, "#314a70", x + 8, y - 36, 154, 3); box(g, "#e9edf5", x + 40, y - 36, 4, 36); box(g, "#e9edf5", x + 124, y - 36, 4, 36);
  },
  club(g, x, y, w, h) { box(g, "#f0c05a", x, y - h, w, h); box(g, "#c9923a", x, y - h, w, 6); box(g, "#c9923a", x + w - 5, y - h, 5, h); for (let i = 0; i < 4; i++) { box(g, "#2c4560", x + 12 + i * 38, y - h + 34, 26, 20); box(g, "#38c7a0", x + 16 + i * 38, y - h + 38, 12, 3); box(g, "#fff27a", x + 16 + i * 38, y - h + 43, 16, 2); box(g, "#e0607a", x + 16 + i * 38, y - h + 47, 9, 2); } PIECE.sign(g, "CODING CLUB", x + w / 2, y - h + 13, "#17130c", "#fff27a"); box(g, "#6b4a30", x + w / 2 - 12, y - 28, 24, 28); },
  hangar(g, x, y, w) {
    const h = 128; box(g, "#54627a", x, y - h, w, h); for (let i = 0; i < 9; i++) box(g, "#7f8fa8", x - 6 + i * 6, y - h - i * 2, w + 12 - i * 12, 3); box(g, "#7f8fa8", x - 4, y - h, 10, h); box(g, "#7f8fa8", x + w - 6, y - h, 10, h);
    for (let i = x + 18; i < x + w - 10; i += 26) box(g, "#45526a", i, y - h + 6, 3, h - 6); for (let i = x + 30; i < x + w - 20; i += 70) { box(g, "#ffe9a8", i, y - h + 12, 26, 3); box(g, "#2b3346", i, y - h + 9, 26, 3); }
    box(g, "#c8323a", x + 16, y - 26, 26, 26); for (let i = 0; i < 3; i++) { box(g, "#8f1d2c", x + 16, y - 18 + i * 8, 26, 1); box(g, "#f5efe4", x + 25, y - 23 + i * 8, 8, 2); } PIECE.sign(g, "REACTIS", x + w / 2, y - h + 24, "#f5efe4", "#17130c", 2);
  },
  /* A Montréal "plex" with its outside stairs */
  plex(g, x, y, w, c) {
    const h = 118; box(g, c, x, y - h, w, h); const r = seeded(x + 7); for (let i = 0; i < 60; i++) box(g, mix(c, "#000000", 0.16), x + r() * (w - 6), y - r() * h, 5, 2);
    box(g, "#3a2f38", x - 2, y - h - 8, w + 4, 9); box(g, "#f4f9ff", x - 3, y - h - 11, w + 6, 4);
    for (const q of [y - 108, y - 72]) for (let i = x + 12; i < x + w - 16; i += 30) { box(g, "#e8dccb", i - 2, q - 2, 18, 24); box(g, "#ffd98a", i, q, 14, 20); box(g, "#5c4a50", i + 6, q, 2, 20); box(g, "#5c4a50", i, q + 9, 14, 2); box(g, "#f4f9ff", i - 2, q + 21, 18, 2); }
    box(g, "#26304f", x + w - 30, y - 32, 16, 32); box(g, "#ffd98a", x + w - 26, y - 28, 8, 9); for (let i = 0; i < 8; i++) { box(g, "#1d2330", x + 8 + i * 5, y - 4 - i * 5, 8, 2); box(g, "#1d2330", x + 8 + i * 5, y - 20 - i * 5, 1, 17); }
  },
  mcgill(g, x, y) {
    const s = "#c9bfae", d = "#9c917f"; box(g, s, x, y - 74, 240, 74); box(g, s, x + 84, y - 98, 72, 98); box(g, d, x, y - 76, 240, 4); box(g, "#f4f9ff", x, y - 79, 240, 4); box(g, d, x + 84, y - 100, 72, 3);
    for (let i = 0; i < 12; i++) box(g, "#ddd4c4", x + 86 + i * 3, y - 101 - i, 68 - i * 6, 2); box(g, s, x + 106, y - 130, 28, 24); box(g, "#5d7f86", x + 104, y - 134, 32, 5); box(g, "#7fa3a8", x + 109, y - 141, 22, 8); box(g, "#7fa3a8", x + 114, y - 145, 12, 5);
    for (let i = 0; i < 3; i++) box(g, "#4a4450", x + 109 + i * 8, y - 126, 5, 15); box(g, "#e9edf5", x + 119, y - 176, 2, 32); box(g, "#c8323a", x + 121, y - 176, 24, 14); box(g, "#fff", x + 124, y - 173, 7, 7); box(g, "#fff", x + 134, y - 173, 7, 7);
    for (let i = 0; i < 5; i++) { box(g, "#efe7d8", x + 90 + i * 14, y - 92, 5, 74); box(g, d, x + 94 + i * 14, y - 92, 1, 74); } box(g, "#4a3524", x + 111, y - 34, 18, 34); for (let i = 0; i < 3; i++) box(g, "#ddd4c4", x + 80 - i * 4, y - 12 + i * 4, 80 + i * 8, 4);
    for (const off of [8, 164]) for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { box(g, "#ffd98a", x + off + i * 18, y - 64 + r * 32, 10, 19); box(g, d, x + off + 4 + i * 18, y - 64 + r * 32, 2, 19); }
  },
  bridge(g, x, y) { box(g, "#f5efe4", x, y - 66, 46, 66); box(g, "#c9c1b0", x + 40, y - 66, 6, 66); box(g, "#2c4560", x + 3, y - 60, 36, 9); box(g, "#7fd0ea", x + 3, y - 60, 36, 3); for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) box(g, "#ffd98a", x + 6 + i * 9, y - 44 + r * 14, 5, 6); box(g, "#15294c", x + 12, y - 84, 18, 18); box(g, "#1e88e5", x + 12, y - 78, 18, 5); },
  flat(g, x, y) {
    box(g, "#3a3350", x, y - 112, 208, 112); box(g, "#5c4d78", x, y - 112, 208, 5); box(g, "#f4f9ff", x - 3, y - 116, 214, 5); box(g, "#7a5330", x, y - 5, 208, 5); box(g, "#141a38", x + 14, y - 92, 44, 46); box(g, "#e8dccb", x + 14, y - 70, 44, 2); box(g, "#e8dccb", x + 35, y - 92, 2, 46);
    box(g, "#8a6040", x + 82, y - 28, 80, 4); box(g, "#5f3f26", x + 86, y - 24, 4, 24); box(g, "#5f3f26", x + 154, y - 24, 4, 24); box(g, "#17130c", x + 98, y - 74, 52, 36); box(g, "#7d8799", x + 120, y - 38, 8, 8); box(g, "#7d8799", x + 112, y - 31, 24, 3);
    box(g, "#26304f", x + 176, y - 60, 22, 60); for (let i = 0; i < 5; i++) box(g, ["#e0607a", "#38c7a0", "#ffb224", "#5a7de0", "#f5efe4"][i], x + 179 + i * 3, y - 55, 2, 12); box(g, "#5c4d78", x + 176, y - 42, 22, 2);
  },
  gate(g, x, y) { box(g, "#26304f", x, y - 104, 8, 104); box(g, "#26304f", x + 120, y - 104, 8, 104); box(g, "#17130c", x - 6, y - 110, 140, 42); box(g, "#ffb224", x - 6, y - 110, 140, 3); box(g, "#5fe1ff", x + 8, y - 66, 112, 66); box(g, "#bff2ff", x + 14, y - 66, 10, 66); box(g, "#bff2ff", x + 70, y - 66, 22, 66); box(g, "#26304f", x + 62, y - 66, 4, 66); },
};

/* ---------- Backdrops ---------- */
const bands = (g, colours, w, h, n = 22) => { for (let i = 0; i < n; i++) { const p = i / (n - 1) * (colours.length - 1), k = Math.min(colours.length - 2, Math.floor(p)); box(g, mix(colours[k], colours[k + 1], p - k), 0, Math.floor(i * h / n), w, Math.ceil(h / n) + 1); } };
const rocks = (seed, light, dark, w, h) => sheet(w, h, (g) => { const r = seeded(seed); let y = h * 0.5, v = 0; for (let x = 0; x < w; x += 3) { v = v * 0.7 + (r() - 0.5) * 9; y = Math.max(8, Math.min(h * 0.8, y + v)); const e = Math.min(1, x / 40, (w - x) / 40), t = h - (h - y) * e; box(g, light, x, t, 3, h - t); if (r() < 0.6) box(g, dark, x, t + 5 + r() * 20, 3, 6 + r() * 26); if (r() < 0.25) box(g, "#6f9a68", x, t - 2, 3, 3); } });
const BACK = {
  calanques: () => rocks(77, "#e6d3ae", "#cbb189", 620, 92),
  garde: () => sheet(560, 150, (g) => {
    const top = (x) => 146 - Math.max(24 + 8 * Math.sin(x / 31), 96 - Math.abs(x - 250) * 0.62); for (let x = 0; x < 560; x += 2) { const t = top(x); box(g, "#d9b98a", x, t, 2, 150 - t); if ((x * 7) % 13 < 4) box(g, "#86a06a", x, t + 4 + (x * 5) % 40, 4, 4); }
    const r = seeded(5); for (let i = 0; i < 150; i++) { const x = r() * 540, t = Math.max(top(x) + 26, 84) + r() * 44; if (t > 140) continue; box(g, ["#f3dcb8", "#eac79a", "#f7e8cf", "#e3b08a"][i % 4], x, t, 13, 12); box(g, "#c2694a", x - 1, t - 3, 15, 4); box(g, "#6d5a5a", x + 3, t + 3, 2, 3); box(g, "#6d5a5a", x + 8, t + 3, 2, 3); }
  }),
  basilica: () => sheet(560, 150, (g) => {
    // Notre-Dame de la Garde: striped stone, dome, bell tower and golden statue
    box(g, "#f2e6cf", 228, 34, 58, 20); for (let i = 0; i < 5; i++) box(g, "#a5866a", 228, 37 + i * 4, 58, 1); box(g, "#cdbfa4", 270, 22, 16, 14); box(g, "#cdbfa4", 273, 18, 10, 5); box(g, "#f2e6cf", 232, 8, 14, 48); for (let i = 0; i < 9; i++) box(g, "#a5866a", 232, 12 + i * 5, 14, 1); box(g, "#5d4a40", 236, 15, 6, 9); box(g, "#e8b93a", 237, 0, 4, 8); box(g, "#fff27a", 238, 0, 2, 4); box(g, "#e0cfae", 220, 54, 74, 5);
  }),
  cloud: () => sheet(70, 18, (g) => { box(g, "#fff6e4", 8, 8, 56, 7); box(g, "#fff6e4", 18, 3, 26, 9); box(g, "#fff6e4", 28, 0, 12, 6); box(g, "#ffe3c0", 6, 13, 60, 3); }),
  royal: () => sheet(620, 130, (g) => { for (let x = 0; x < 620; x += 3) { const t = 128 - Math.max(10, 84 * Math.exp(-(((x - 210) / 150) ** 2)) + 40 * Math.exp(-(((x - 430) / 110) ** 2)) + 3 * Math.sin(x / 9)); box(g, "#5a5a86", x, t, 3, 130 - t); box(g, "#b9bfdf", x, t, 3, 3); if (x % 4 === 0) box(g, "#47466f", x, t + 7 + (x * 7) % 30, 3, 10); } }),
  cross: () => sheet(620, 130, (g) => { box(g, "#fff2c0", 208, 8, 4, 38); box(g, "#fff2c0", 198, 17, 24, 4); }),
  downtown: () => sheet(640, 120, (g) => { const r = seeded(31); for (let x = 0; x < 630;) { const w = 24 + Math.floor(r() * 26), h = 34 + Math.floor(r() ** 1.6 * 82), c = ["#383a66", "#414475", "#30325a"][Math.floor(r() * 3)]; box(g, c, x, 120 - h, w, h); box(g, "#d5dcf2", x, 118 - h, w, 3); for (let b = 126 - h; b < 114; b += 7) for (let a = x + 4; a < x + w - 4; a += 6) if (r() < 0.45) box(g, r() < 0.8 ? "#ffcf7a" : "#a8d8ff", a, b, 3, 3); x += w + 3; } }),
};
