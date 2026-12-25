/* index.html only: scroll scenes, EN/FR text and the offline cache. */
const $ = (id) => document.getElementById(id);
const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const mix = (a, b, f) => a + (b - a) * f;
const span = (p, a, b) => { const f = clamp((p - a) / (b - a)); return f * f * (3 - 2 * f); };
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const wide = matchMedia("(min-width: 861px) and (min-height: 560px)");
let cinema = false, lang = "en";
const PLACE_FR = { Singapore: "Singapour", Australia: "Australie" };
const place = (name) => (lang === "fr" && PLACE_FR[name]) || name;

/* ---------- Vectors ---------- */
const RAD = Math.PI / 180;
const vec = (lon, lat) => [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const sum = (a, x, b, y) => a.map((v, i) => v * x + b[i] * y);
function slerp(a, b, f) {
  const w = Math.acos(clamp(dot(a, b), -1, 1));
  return w < 1e-5 ? a : sum(a, Math.sin((1 - f) * w) / Math.sin(w), b, Math.sin(f * w) / Math.sin(w));
}

const STOPS = [["Singapore", vec(103.82, 1.35)], ["Vietnam", vec(108.28, 14.06)], ["Australia", vec(149.13, -35.28)], ["France", vec(5.37, 43.3)], ["Montréal", vec(-73.57, 45.5)]];
const onRoute = (leg) => { const i = Math.min(Math.floor(leg), 3); return slerp(STOPS[i][1], STOPS[i + 1][1], leg - i); };

/* Real positions of large cities, drawn as warm lights. */
const CITIES = [139.7,35.7, 135.5,34.7, 127,37.6, 121.5,31.2, 116.4,39.9, 114.1,22.4, 113.3,23.1, 104.1,30.7, 121.5,25, 121,14.6, 106.8,-6.2, 112.7,-7.3, 100.5,13.8, 106.7,10.8, 105.8,21, 101.7,3.1, 96.2,16.8, 90.4,23.8, 88.4,22.6, 77.2,28.6, 72.9,19.1, 77.6,13, 80.3,13.1, 67,24.9, 74.3,31.5, 51.4,35.7, 44.4,33.3, 46.7,24.7, 55.3,25.2, 35.2,31.8, 31.2,30, 29,41, 32.9,39.9, 37.6,55.8, 30.3,59.9, 30.5,50.5, 21,52.2, 13.4,52.5, 16.4,48.2, 19,47.5, 12.5,41.9, 9.2,45.5, 2.35,48.9, 4.8,45.8, -0.1,51.5, -2.2,53.5, -6.3,53.3, 4.9,52.4, 4.4,50.8, 6.9,50.9, 8.7,50.1, 11.6,48.1, 8.5,47.4, -3.7,40.4, 2.2,41.4, -9.1,38.7, 18.1,59.3, 12.6,55.7, 10.8,59.9, 24.9,60.2, 23.7,38, -7.6,33.6, 3,36.8, 10.2,36.8, 3.4,6.5, 7.5,9, -0.2,5.6, -4,5.3, -17.4,14.7, 36.8,-1.3, 38.7,9, 32.5,15.6, 15.3,-4.3, 13.2,-8.8, 28,-26.2, 18.4,-33.9, 31,-29.9, 151.2,-33.9, 145,-37.8, 153,-27.5, 138.6,-34.9, 115.9,-32, 174.8,-36.9, -74,40.7, -71.1,42.4, -75.2,39.9, -77,38.9, -79.4,43.7, -73.6,45.5, -75.7,45.4, -71.2,46.8, -87.6,41.9, -83,42.3, -84.4,33.7, -80.2,25.8, -95.4,29.8, -96.8,32.8, -90.2,38.6, -93.3,45, -105,39.7, -112.1,33.4, -118.2,34.1, -122.4,37.8, -122.3,47.6, -123.1,49.3, -114.1,51, -99.1,19.4, -103.3,20.7, -100.3,25.7, -90.5,14.6, -82.4,23.1, -74.1,4.7, -76.5,3.4, -66.9,10.5, -77,-12, -79.9,-2.2, -70.7,-33.4, -58.4,-34.6, -56.2,-34.9, -46.6,-23.5, -43.2,-22.9, -47.9,-15.8, -38.5,-3.7, -34.9,-8];

/* ---------- Land dots (WebGL) ---------- */
const sky = $("sky"), route = $("route"), landCanvas = $("land");
const role = document.querySelector(".role"), actions = document.querySelector(".actions");
const sctx = sky.getContext("2d"), rctx = route.getContext("2d");
const gl = landCanvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
let program, uniforms, count = 0;

function buildLand() {
  const features = (window.WORLD_GEOJSON || {}).features;
  if (!gl || !features) return;
  // Paint the map once on a hidden flat canvas, then keep the dots that hit land.
  const W = 1440, H = 720, flat = document.createElement("canvas");
  flat.width = W; flat.height = H;
  const f = flat.getContext("2d", { willReadFrequently: true });
  features.forEach(({ geometry: g }) => (g.type === "Polygon" ? [g.coordinates] : g.coordinates).forEach((rings) => {
    f.beginPath();
    rings[0].forEach(([lon, lat]) => f.lineTo((lon + 180) * 4, (90 - lat) * 4));
    f.fill();
  }));
  const px = f.getImageData(0, 0, W, H).data, data = [], N = 90000;
  for (let i = 0; i < N; i++) {
    const z = 1 - (2 * i + 1) / N, a = i * 2.399963, lat = Math.asin(z) / RAD, lon = ((a / RAD) % 360) - 180;
    if (lat > -62 && px[(Math.min(H - 1, Math.floor((90 - lat) * 4)) * W + Math.floor((lon + 180) * 4)) * 4 + 3] > 128) data.push(...vec(lon, lat), 0, Math.random());
  }
  for (let i = 0; i < CITIES.length; i += 2) {
    data.push(...vec(CITIES[i], CITIES[i + 1]), 2, Math.random());
    for (let k = 0; k < 9; k++) data.push(...unit(vec(CITIES[i] + (Math.random() - 0.5) * 3.4, CITIES[i + 1] + (Math.random() - 0.5) * 2.6)), 1, Math.random());
  }
  count = data.length / 5;
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; };
  program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, `
    attribute vec3 p; attribute vec2 k;
    uniform vec3 r, u, f; uniform vec4 c; uniform vec3 e; varying vec4 col;
    void main() {
      float x = dot(p, r), y = dot(p, u), z = dot(p, f);
      vec2 s = c.xy + vec2(x, -y) * e.x;
      gl_Position = vec4(s.x / c.z * 2. - 1., 1. - s.y / c.w * 2., 0., z > 0.02 ? 1. : 0.);
      float grow = sqrt(e.x / c.w);
      float dawn = smoothstep(.35, 1., y * .75 + x * .5);
      float limb = smoothstep(.02, .3, z);
      if (k.x < .5) {
        gl_PointSize = 2.9 * e.z * grow;
        col = vec4(mix(vec3(.86, .78, .66), vec3(1., .82, .52), dawn), (.60 + .35 * dawn) * limb);
      } else {
        float tw = .72 + .28 * sin(e.y * (1. + k.y * 2.) + k.y * 40.);
        gl_PointSize = (k.x > 1.5 ? 7.5 : 3.4) * e.z * grow;
        col = vec4(1., .72, .28, tw * (k.x > 1.5 ? 1. : .8) * limb);
      }
    }`));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, `
    precision mediump float; varying vec4 col; uniform float fade;
    void main() { float d = length(gl_PointCoord - .5); float a = col.a * fade * (1. - smoothstep(.3, .5, d)); gl_FragColor = vec4(col.rgb * a, a); }`));
  gl.linkProgram(program); gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  [["p", 3, 0], ["k", 2, 12]].forEach(([n, size, off]) => { const l = gl.getAttribLocation(program, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 20, off); });
  uniforms = Object.fromEntries(["r", "u", "f", "c", "e", "fade"].map((n) => [n, gl.getUniformLocation(program, n)]));
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
}

const STARS = Array.from({ length: 260 }, () => [Math.random(), Math.random(), Math.random()]);

function fit(canvas, scale) {
  const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale);
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  return [canvas.clientWidth, canvas.clientHeight];
}

// The globe flies the route once, then keeps turning; visitors can drag it any time.
const spin = { lon: 0, lat: 0, settle: 0, push: 0, grab: null };
const turn = (d) => ((d + 540) % 360 + 360) % 360 - 180;

function drawGlobe(p, time, dt) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const [w, h] = fit(sky, dpr); fit(route, dpr); fit(landCanvas, dpr);
  const t = cinema ? time / 5200 : 4, i = Math.floor(t);
  const leg = t >= 4 ? 4 : i + span(t - i, 0.12, 0.92);
  const plane = onRoute(leg);

  const dive = cinema ? span(p, 0.03, 0.3) : 0;
  if (dive === 0 && !spin.grab) {
    if (leg >= 4 && !reduced.matches) {
      spin.settle = clamp(spin.settle + dt / 5000);
      spin.lon -= dt * 0.005 * span(spin.settle, 0, 0.5);
    }
    spin.lon += spin.push * dt; spin.push *= Math.exp(-dt / 350);
  }
  // Steer by longitude and latitude so the camera never tips over a pole.
  const home = span(dive, 0, 0.7), lon0 = Math.atan2(plane[1], plane[0]) / RAD + spin.lon;
  const lat0 = clamp(mix(Math.asin(plane[2]) / RAD, 34, span(spin.settle, 0, 1)) + spin.lat, -45, 72);
  const look = vec(lon0 + turn(5.37 - lon0) * home, mix(lat0, 43.3, home));
  const baseR = Math.max(w * 0.56, h * 0.62);
  // Lower the globe when the intro text would otherwise touch its edge.
  const reach = w / 2 - (role.offsetLeft + role.offsetWidth);
  const clear = role.offsetTop + role.offsetHeight + 18 - (baseR - Math.sqrt(baseR ** 2 - reach ** 2));
  const top = wide.matches ? Math.max(h * 0.5, clear) : clamp(actions.offsetTop + actions.offsetHeight + 16, h * 0.62, h * 0.8);
  const R = baseR * Math.pow(6.5, Math.pow(dive, 1.5));
  const tilt = mix(46, 0, span(dive, 0, 0.75)) * RAD;
  const cx = w / 2, cy = mix(top + baseR, h / 2, span(dive, 0, 0.75));

  // Camera frame: `look` sits above the middle of the globe, north up.
  const r = unit(cross([0, 0, 1], look)), n = cross(look, r);
  const f = sum(look, Math.cos(tilt), n, -Math.sin(tilt)), u = sum(look, Math.sin(tilt), n, Math.cos(tilt));
  const project = (v) => ({ x: cx + R * dot(v, r), y: cy - R * dot(v, u), z: dot(v, f) });

  sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  sctx.fillStyle = "#0b0a08"; sctx.fillRect(0, 0, w, h);
  sctx.fillStyle = "#f5efe4";
  STARS.forEach(([x, y, s]) => { sctx.globalAlpha = (0.15 + s * 0.5) * (1 - dive); sctx.fillRect(x * w, y * h, s > 0.85 ? 2 : 1, s > 0.85 ? 2 : 1); });
  sctx.globalAlpha = 1;
  // Dawn behind the horizon, then the globe itself.
  const sx = cx + R * 0.42, sy = cy - R * 0.9;
  let g = sctx.createRadialGradient(sx, sy, 0, sx, sy, R * 0.75);
  g.addColorStop(0, "rgba(255,178,36,.62)"); g.addColorStop(0.25, "rgba(226,104,28,.30)"); g.addColorStop(1, "rgba(120,40,10,0)");
  sctx.fillStyle = g; sctx.fillRect(0, 0, w, h);
  g = sctx.createRadialGradient(cx, cy, R * 0.985, cx, cy, R * 1.07);
  g.addColorStop(0, "rgba(255,205,130,.55)"); g.addColorStop(1, "rgba(255,150,60,0)");
  sctx.fillStyle = g; sctx.beginPath(); sctx.arc(cx, cy, R * 1.07, 0, 7); sctx.fill();
  g = sctx.createRadialGradient(sx, sy, 0, sx, sy, R * 1.1);
  g.addColorStop(0, "#4a2a0e"); g.addColorStop(0.35, "#1c130a"); g.addColorStop(1, "#0c0a07");
  sctx.fillStyle = g; sctx.beginPath(); sctx.arc(cx, cy, R, 0, 7); sctx.fill();

  if (count) {
    gl.viewport(0, 0, landCanvas.width, landCanvas.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform3fv(uniforms.r, r); gl.uniform3fv(uniforms.u, u); gl.uniform3fv(uniforms.f, f);
    gl.uniform4f(uniforms.c, cx, cy, w, h); gl.uniform3f(uniforms.e, R, time / 1000, dpr);
    gl.uniform1f(uniforms.fade, 1);
    gl.drawArrays(gl.POINTS, 0, count);
  }

  const c = rctx;
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
  c.lineCap = "round";
  const arc = (a, b) => {
    let open = false; c.beginPath();
    const steps = Math.max(2, Math.ceil((b - a) * 70));
    for (let k = 0; k <= steps; k++) {
      const q = project(onRoute(mix(a, b, k / steps)));
      if (q.z > 0) { open ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); }
      open = q.z > 0;
    }
    c.stroke();
  };
  const fade = 1 - span(dive, 0.35, 0.7);
  c.globalAlpha = 0.45 * fade; c.strokeStyle = "#f5efe4"; c.lineWidth = 1.5; c.setLineDash([2, 8]); arc(leg, 4); c.setLineDash([]);
  if (leg > 0.01) {
    c.strokeStyle = "#ffb224";
    c.globalAlpha = 0.16 * fade; c.lineWidth = 14; arc(0, leg);
    c.globalAlpha = 0.3 * fade; c.lineWidth = 7; arc(0, leg);
    c.globalAlpha = fade; c.lineWidth = 2.6; arc(0, leg);
  }
  c.font = `700 ${wide.matches ? 19 : 15}px "Space Grotesk", sans-serif`; c.textBaseline = "middle";
  STOPS.forEach(([name, v], k) => {
    const q = project(v); if (q.z < 0.05) return;
    c.globalAlpha = (name === "France" ? 1 : fade) * clamp(q.z * 5);
    c.beginPath(); c.arc(q.x, q.y, 6, 0, 7); c.fillStyle = k <= leg + 0.02 ? "#ffb224" : "#0b0a08"; c.fill();
    c.lineWidth = 2; c.strokeStyle = "#ffb224"; c.stroke();
    c.globalAlpha *= fade; c.fillStyle = "#f5efe4"; c.strokeStyle = "rgba(11,10,8,.85)"; c.lineWidth = 5;
    c.textAlign = "left"; const ly = q.y + (name === "Vietnam" ? -16 : 16);
    c.strokeText(place(name), q.x + 16, ly); c.fillText(place(name), q.x + 16, ly);
  });
  // The aircraft light.
  if (leg < 4) {
    const q = project(plane), pulse = 1 + 0.25 * Math.sin(time / 160);
    c.globalAlpha = fade;
    const l = c.createRadialGradient(q.x, q.y, 0, q.x, q.y, 34 * pulse);
    l.addColorStop(0, "rgba(255,240,205,1)"); l.addColorStop(0.16, "rgba(255,196,84,.9)"); l.addColorStop(1, "rgba(255,178,36,0)");
    c.fillStyle = l; c.fillRect(q.x - 50, q.y - 50, 100, 100);
  }
  c.globalAlpha = 1;
}

/* ---------- Pixel galaxy ---------- */
const PROFILES = {
  gaming: { color: [150, 104, 255], volume: 80, screen: 100, lights: "Purple Night", opens: "Steam", arms: 2, twist: 5.2, tilt: 0.62 },
  focus: { color: [240, 214, 158], volume: 20, screen: 70, lights: "Unchanged", opens: "VS Code, GitHub", arms: 2, twist: 3.1, tilt: 0.42 },
  stream: { color: [255, 84, 168], volume: 60, screen: 90, lights: "Studio Stream", opens: "OBS", arms: 2, twist: 6.6, tilt: 0.8 },
  chill: { color: [255, 132, 52], volume: 35, screen: 40, lights: "Sunset Glow", opens: "Spotify", arms: 2, twist: 2.2, tilt: 0.3 },
};
const now = { ...structuredClone(PROFILES.gaming) };
let goal = PROFILES.gaming;
const DUST = Array.from({ length: 15000 }, () => {
  const d = Math.pow(Math.random(), 0.72), s = () => (Math.random() + Math.random() + Math.random() - 1.5);
  return [d, Math.random() < 0.5 ? 0 : Math.PI, s() * (0.34 + 0.12 / (d + 0.12)), s() * 0.05, Math.random()];
});
const galaxy = $("galaxy"), gctx = galaxy.getContext("2d");
const glow = document.documentElement.style;

function drawGalaxy(p, time, dt) {
  const k = reduced.matches ? 1 : 1 - Math.exp(-dt / 260);
  ["volume", "screen", "twist", "tilt"].forEach((n) => { now[n] = mix(now[n], goal[n], k); });
  now.color = now.color.map((v, i) => mix(v, goal.color[i], k));
  $("rVolume").textContent = Math.round(now.volume) + "%";
  $("rScreen").textContent = Math.round(now.screen) + "%";

  const px = wide.matches ? 4 : 3, w = Math.max(1, Math.ceil(galaxy.clientWidth / px)), h = Math.max(1, Math.ceil(galaxy.clientHeight / px));
  if (galaxy.width !== w || galaxy.height !== h) { galaxy.width = w; galaxy.height = h; }
  const image = gctx.createImageData(w, h), out = image.data, light = 0.45 + 0.55 * now.screen / 100;
  const [cr, cg, cb] = now.color;
  const put = (x, y, r, g, b) => { if (x < 0 || y < 0 || x >= w || y >= h) return; const i = ((y | 0) * w + (x | 0)) * 4; out[i] += r; out[i + 1] += g; out[i + 2] += b; };
  for (let i = 3; i < out.length; i += 4) out[i] = 255;
  const settle = cinema ? span(p, 0.55, 0.78) : 0, calm = cinema ? mix(1, 0.4, settle) : 0.45;
  STARS.forEach(([x, y, s]) => { const v = (70 + s * 130) * calm; put(x * w, y * h, v, v, v); });

  const size = cinema ? Math.max(w * 0.5, h * 0.8) * mix(1.02, 0.86, settle) : w * (wide.matches ? 0.5 : 0.62);
  const cx = w * (cinema ? mix(0.56, 0.3, settle) : wide.matches ? 0.74 : 0.5), cy = cinema ? h * mix(0.44, 0.5, settle) : wide.matches ? h * 0.2 : w * 0.42;
  const spin = time / 9000 + p * 5, dim = light * mix(1, 0.3, settle), lean = -0.38, cl = Math.cos(lean), sl = Math.sin(lean);
  for (const [d, arm, spread, up, rnd] of DUST) {
    const a = arm + d * now.twist + spread + spin, x = Math.cos(a) * d, y = Math.sin(a) * d * now.tilt + up;
    const hot = Math.max(0, 1 - d * 2.6), e = dim * (0.2 + rnd * 0.42) * (1 - d * 0.45), blue = d * 46;
    put(cx + (x * cl - y * sl) * size, cy + (x * sl + y * cl) * size, (mix(cr, 255, hot)) * e, (mix(cg, 240, hot)) * e, (mix(cb, 225, hot) + blue) * e);
  }
  gctx.putImageData(image, 0, 0);
}

let settleUntil = 0;
/* Bring buttons, screenshot, colours and texts in line with the chosen profile. */
function showProfile() {
  const button = document.querySelector('.profiles [aria-pressed="true"]'), fr = lang === "fr";
  goal = PROFILES[button.dataset.p];
  document.querySelectorAll(".screen img").forEach((img) => {
    const on = img.dataset.p === button.dataset.p;
    img.classList.toggle("on", on);
    img.alt = !on ? "" : fr ? `Écran d'accueil de Nexum avec le profil ${button.textContent} sélectionné` : `Nexum home screen with the ${button.textContent} profile selected`;
  });
  $("rLights").textContent = fr && goal.lights === "Unchanged" ? "Inchangées" : goal.lights;
  $("rOpens").textContent = goal.opens;
  glow.setProperty("--glow", button.style.getPropertyValue("--own"));
}
document.querySelectorAll(".profiles button").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll(".profiles button").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  showProfile();
  settleUntil = performance.now() + 1800; wake();
}));

/* ---------- Pixelated iris: the light over France opens onto Nexum ---------- */
function pixelCircle(radius, w, h) {
  if (radius <= 0) return "circle(0)";
  if (radius > Math.hypot(w, h) / 2 + 40) return "none";
  const s = 26, right = [], left = [];
  for (let y = -Math.ceil(radius / s) * s; y < radius; y += s) {
    const half = Math.ceil(Math.sqrt(Math.max(0, radius * radius - (y + s / 2) ** 2)) / s) * s;
    right.push(`${w / 2 + half}px ${h / 2 + y}px`, `${w / 2 + half}px ${h / 2 + y + s}px`);
    left.unshift(`${w / 2 - half}px ${h / 2 + y + s}px`, `${w / 2 - half}px ${h / 2 + y}px`);
  }
  return `polygon(${right.concat(left).join()})`;
}

/* ---------- Scene ---------- */
const stage = $("stage"), hero = $("top"), nexum = $("nexum"), iris = $("iris");
const heroUi = $("heroUi"), title = $("nexumTitle"), side = $("side"), win = $("window");
let shown = 0, frame = 0, last = 0, started = 0, galaxyDrawn = false;
const range = () => stage.offsetHeight - innerHeight;

function tick(t) {
  frame = 0;
  const dt = clamp(t - last, 0, 50); last = t;
  if (!started) started = t;
  const time = reduced.matches ? 40000 : t - started;
  if (!cinema) {
    const seen = hero.getBoundingClientRect().bottom > 0;
    if (seen) drawGlobe(0, time, dt);
    if (t < settleUntil || !galaxyDrawn) { drawGalaxy(0, time, dt); galaxyDrawn = true; }
    if (t < settleUntil || (seen && (!reduced.matches || Math.abs(spin.push) > 0.002))) wake();
    return;
  }
  const box = stage.getBoundingClientRect(), target = clamp(-box.top / range());
  shown += (target - shown) * (1 - Math.exp(-dt / 90));
  const p = shown, w = innerWidth, h = innerHeight, full = Math.hypot(w, h) / 2 + 60;

  const away = span(p, 0.03, 0.16);
  heroUi.style.opacity = 1 - away;
  heroUi.style.transform = `translateY(${-away * 90}px)`;
  const open = Math.pow(span(p, 0.22, 0.43), 1.6) * full;
  nexum.style.clipPath = pixelCircle(open, w, h);
  iris.style.clipPath = pixelCircle(open > 0 && open < full ? open + 34 : span(p, 0.18, 0.22) * 30, w, h);

  const settle = span(p, 0.55, 0.78);
  const small = mix(1, 0.36, settle);
  title.style.transform = `translateY(${-settle * (h * 0.97 - title.offsetHeight * small - h * 0.07)}px) scale(${small})`;
  side.style.opacity = win.style.opacity = span(p, 0.65, 0.78);
  side.style.transform = `translateY(${(1 - settle) * 60}px)`;
  win.style.transform = `translateY(${(1 - settle) * h * 0.7}px)`;

  if (open < full) drawGlobe(p, time, dt);
  if (open > 0) drawGalaxy(p, time, dt);
  if (box.bottom > 0) wake();
}
function wake() { if (!frame) frame = requestAnimationFrame(tick); }

function setup() {
  cinema = wide.matches && !reduced.matches; galaxyDrawn = false;
  document.documentElement.classList.toggle("cinema", cinema);
  if (!cinema) [heroUi, nexum, iris, title, side, win, $("appShot")].forEach((el) => el.removeAttribute("style"));
  wake();
}
/* In the pinned scene, #nexum has no scroll position of its own. */
const goTo = (p, smooth) => scrollTo({ top: stage.offsetTop + range() * p, behavior: smooth ? "smooth" : "auto" });
document.querySelectorAll('a[href="#nexum"]').forEach((a) => a.addEventListener("click", (e) => {
  if (!cinema) return;
  e.preventDefault(); goTo(0.86, true);
}));
document.querySelectorAll('a[href="#top"]').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: reduced.matches ? "auto" : "smooth" }); }));
nexum.addEventListener("focusin", () => { if (cinema && shown < 0.78) goTo(0.86); });
hero.addEventListener("focusin", () => { if (cinema && shown > 0.05) goTo(0); });

route.addEventListener("pointerdown", (e) => { spin.grab = [e.clientX, e.clientY, e.timeStamp]; spin.push = 0; route.setPointerCapture(e.pointerId); });
route.addEventListener("pointermove", (e) => {
  if (!spin.grab) return;
  const [x, y, at] = spin.grab, k = 57 / Math.max(innerWidth * 0.56, innerHeight * 0.62);
  spin.push = clamp(-(e.clientX - x) * k / Math.max(e.timeStamp - at, 8), -0.12, 0.12);
  spin.lon -= (e.clientX - x) * k; spin.lat = clamp(spin.lat + (e.clientY - y) * k, -60, 40);
  spin.grab = [e.clientX, e.clientY, e.timeStamp]; wake();
});
["pointerup", "pointercancel"].forEach((n) => route.addEventListener(n, (e) => { if (spin.grab && e.timeStamp - spin.grab[2] > 80) spin.push = 0; spin.grab = null; wake(); }));

addEventListener("scroll", wake, { passive: true });
addEventListener("resize", () => { galaxyDrawn = false; wake(); });
[wide, reduced].forEach((m) => m.addEventListener("change", setup));
buildLand();
setup();
document.fonts.ready.then(wake);
// Links to the previous homepage's sections still land somewhere sensible.
const MOVED = { "#projects": "#nexum", "#experience": "#internships", "#profile": "#internships" };
if (MOVED[location.hash]) location.replace(MOVED[location.hash]);
if (location.hash === "#nexum" && cinema) goTo(0.86);

/* ---------- Meridian: the ship sails its sample voyage as you scroll ---------- */
const chart = $("chart"), cc = chart.getContext("2d"), meridian = $("meridian"), appShot = $("appShot");
const merc = (lon, lat) => [lon * RAD, -Math.log(Math.tan(Math.PI / 4 + (lat * RAD) / 2))];
const COURSE = [[103.9,1.2],[101.2,2.7],[98,5.2],[95.2,6.3],[88,5.6],[80.5,5.2],[72,8],[60,11.8],[51.8,12.5],[45.5,12.1],[43.3,12.6],[41,16],[38,21],[35.2,26],[33.6,28],[32.6,29.8],[32.4,31.5],[28,33],[20,35],[11.5,37.5],[5,37.7],[-2,36.2],[-5.5,35.95],[-7.6,36],[-9.9,37],[-10.1,39.5],[-9.9,43.6],[-5.7,48.7],[-3,49.8],[0,50.35],[1.5,51.05],[3.1,51.8],[4.1,51.97]].map(([a, b]) => merc(a, b));
const SEA = [["Aden", 43.3, 12.6, "Bab-el-Mandeb", "Bab-el-Mandeb"], ["Suez", 32.5, 30.6, "Canal de Suez", "Suez Canal"], ["Gib", -5.5, 35.95, "Détroit de Gibraltar", "Strait of Gibraltar"]];
// Smooth the course once, then look positions up by distance sailed.
const TRACK = [];
COURSE.forEach((b, i) => {
  if (i === COURSE.length - 1) return;
  const a = COURSE[Math.max(0, i - 1)], c = COURSE[i + 1], d = COURSE[Math.min(COURSE.length - 1, i + 2)];
  for (let k = 0; k < 14; k++) {
    const t = k / 14;
    TRACK.push([0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t)));
  }
});
TRACK.push(COURSE.at(-1));
const MILES = [0];
TRACK.forEach((q, i) => { if (i) MILES.push(MILES[i - 1] + Math.hypot(q[0] - TRACK[i - 1][0], q[1] - TRACK[i - 1][1])); });
function sail(f) {
  const goal = f * MILES.at(-1);
  let i = MILES.findIndex((m) => m >= goal); i = Math.max(1, i);
  const t = (goal - MILES[i - 1]) / (MILES[i] - MILES[i - 1] || 1);
  return { i, at: TRACK[i].map((v, n) => mix(TRACK[i - 1][n], v, t)) };
}
let coast = null;
function buildCoast() {
  coast = new Path2D();
  ((window.WORLD_GEOJSON || {}).features || []).forEach(({ geometry: g }) => (g.type === "Polygon" ? [g.coordinates] : g.coordinates).forEach(([ring]) => {
    if (ring[0][1] < -60) return;
    ring.forEach(([lon, lat], i) => coast[i ? "lineTo" : "moveTo"](...merc(lon, Math.min(lat, 83))));
    coast.closePath();
  }));
}
const DEPART = Date.UTC(2026, 8, 2, 18), ARRIVE = Date.UTC(2026, 8, 28, 6);
let heading = null, chartShown = 0;

function drawChart(progress) {
  if (!coast) buildCoast();
  const dpr = Math.min(devicePixelRatio || 1, 2), [w, h] = fit(chart, dpr), c = cc;
  const f = span(progress, 0.04, 0.84), ship = sail(f);
  const scale = w / ((wide.matches ? 58 : 44) * RAD);
  // The ship ends clear of the title, above the screenshot.
  const sx = w * (cinema ? mix(0.68, 0.84, span(progress, 0.6, 0.84)) : wide.matches ? 0.68 : 0.5), sy = cinema ? h * mix(0.52, 0.27, span(progress, 0.7, 0.86)) : Math.min(h * 0.5, wide.matches ? w * 0.27 : w * 0.42);
  const X = (q) => (q[0] - ship.at[0]) * scale + sx, Y = (q) => (q[1] - ship.at[1]) * scale + sy;
  const world = () => c.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * (sx - ship.at[0] * scale), dpr * (sy - ship.at[1] * scale));
  const screen = () => c.setTransform(dpr, 0, 0, dpr, 0, 0);

  screen(); c.globalAlpha = 1; c.setLineDash([]);
  c.fillStyle = "#f3f6f2"; c.fillRect(0, 0, w, h);
  // Shallow water, then land, in the colours real charts use.
  world(); c.lineJoin = "round";
  c.strokeStyle = "#d9ebee"; c.lineWidth = 46 / scale; c.stroke(coast);
  c.strokeStyle = "#b5dbe4"; c.lineWidth = 20 / scale; c.stroke(coast);
  c.fillStyle = "#f2dda0"; c.fill(coast);
  c.strokeStyle = "#8a7440"; c.lineWidth = 1.1 / scale; c.stroke(coast);

  // Graticule every 10 degrees.
  screen(); c.strokeStyle = "rgba(21,41,76,.17)"; c.lineWidth = 1; c.fillStyle = "#4d5d78";
  c.font = '500 14px "Space Grotesk", sans-serif'; c.textBaseline = "alphabetic"; c.textAlign = "left";
  c.beginPath();
  for (let lon = -60; lon <= 150; lon += 10) { const x = X(merc(lon, 0)); if (x > 0 && x < w) { c.moveTo(x, 0); c.lineTo(x, h); c.fillText(`${Math.abs(lon)}°${lon < 0 ? "W" : lon ? "E" : ""}`, x + 6, h - 20); } }
  for (let lat = -50; lat <= 70; lat += 10) { const y = Y(merc(0, lat)); if (y > 0 && y < h) { c.moveTo(0, y); c.lineTo(w, y); c.fillText(`${Math.abs(lat)}°${lat < 0 ? "S" : lat ? "N" : ""}`, w - 52, y - 6); } }
  c.stroke();
  // Black and white degree scale along the bottom edge.
  c.fillStyle = "#fffdf6"; c.fillRect(0, h - 11, w, 11); c.fillStyle = "#15294c"; c.fillRect(0, h - 12, w, 1.5);
  for (let lon = -70; lon <= 160; lon += 2) c.fillRect(X(merc(lon, 0)), h - 11, RAD * scale, 11);

  // Course: sailed in solid magenta, still to come dashed.
  c.strokeStyle = "#a3195b"; c.lineCap = "round";
  const trace = (points) => { c.beginPath(); points.forEach((q, i) => c[i ? "lineTo" : "moveTo"](X(q), Y(q))); c.stroke(); };
  c.lineWidth = 2; c.setLineDash([3, 9]); trace([ship.at, ...TRACK.slice(ship.i)]);
  c.setLineDash([]); c.lineWidth = 4; trace([...TRACK.slice(0, ship.i), ship.at]);

  const fr = lang === "fr";
  c.textBaseline = "middle"; c.lineWidth = 5; c.strokeStyle = "rgba(255,253,246,.92)";
  const label = (text, q, dx, dy, font, color) => { c.font = font; c.fillStyle = color; c.strokeText(text, X(q) + dx, Y(q) + dy); c.fillText(text, X(q) + dx, Y(q) + dy); };
  SEA.forEach(([, lon, lat, a, b]) => (cinema || Y(merc(lon, lat)) < w * 0.6) && label(fr ? a : b, merc(lon, lat), 20, 24, '500 16px "Space Grotesk", sans-serif', "#15294c"));
  [[fr ? "Singapour" : "Singapore", COURSE[0]], ["Rotterdam", COURSE.at(-1)]].forEach(([name, q]) => {
    c.beginPath(); c.arc(X(q), Y(q), 8, 0, 7); c.fillStyle = "#fffdf6"; c.fill(); c.save(); c.lineWidth = 3.5; c.strokeStyle = "#a3195b"; c.stroke(); c.restore();
    label(name, q, 20, -20, '700 21px "Sora", sans-serif', "#15294c");
  });

  // The ship, seen from above.
  const ahead = TRACK[Math.min(ship.i + 3, TRACK.length - 1)], behind = TRACK[Math.max(0, ship.i - 4)];
  const want = Math.atan2(ahead[1] - behind[1], ahead[0] - behind[0]);
  if (heading === null) heading = want;
  heading += Math.atan2(Math.sin(want - heading), Math.cos(want - heading)) * 0.16;
  c.save(); c.translate(sx, sy); c.rotate(heading);
  if (!wide.matches) c.scale(0.75, 0.75);
  c.beginPath(); c.moveTo(52, 0); c.quadraticCurveTo(40, -13, 24, -13); c.lineTo(-44, -13); c.lineTo(-48, -9); c.lineTo(-48, 9); c.lineTo(-44, 13); c.lineTo(24, 13); c.quadraticCurveTo(40, 13, 52, 0); c.closePath();
  c.lineWidth = 6; c.strokeStyle = "rgba(255,253,246,.9)"; c.stroke(); c.fillStyle = "#15294c"; c.fill();
  const boxes = ["#1e88e5", "#c43d2f", "#f2a33a", "#e8e3d5", "#35a0b8"];
  for (let col = 0; col < 7; col++) for (let row = 0; row < 3; row++) { c.fillStyle = boxes[(col * 3 + row * 2) % 5]; c.fillRect(-27 + col * 8, -10 + row * 7, 7, 6); }
  c.fillStyle = "#fffdf6"; c.fillRect(-41, -10, 8, 20);
  c.restore();

  const text = new Intl.DateTimeFormat(fr ? "fr-FR" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(mix(DEPART, ARRIVE, f)).replace("Sept ", "Sep ");
  if ($("logDate").textContent !== text) $("logDate").textContent = text;
  if (cinema) { const s = span(progress, 0.76, 0.88); appShot.style.opacity = s; appShot.style.transform = `translateY(${(1 - s) * 90}px)`; }
  return Math.abs(want - heading) > 0.01;
}

/* ---------- R-Type: a small arcade scene, drawn pixel by pixel ---------- */
const arcade = $("arcade"), ac = arcade.getContext("2d"), rtype = $("rtype");
const ART = {
  ship: [["....ww..........", "...wwww.........", "rr.wwwwwwcc.....", "orrwwwwwwwccww..", "orrgwwwwwwwwwwww", "rr.gggggggww....", "...ggg..........", "....g..........."], { w: "#e9edf5", c: "#5fe1ff", g: "#7d8799", r: "#ff5a36", o: "#ffd24a" }],
  foe: [["..r....rr", ".rrr..rr.", "rrrrrrr..", "ryrrrrroo", "rrrrrrrro", "ryrrrrroo", "rrrrrrr..", ".rrr..rr.", "..r....rr"], { r: "#e5383b", y: "#fff27a", o: "#ff9f1c" }],
};
const game = { x: 0.4, y: 0.5, tx: 0.4, ty: 0.5, touched: -1e9, shots: [], foes: [], bits: [], fire: 0, spawn: 0, hurt: 0 };
function sprite([rows, colors], x, y) {
  rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] !== ".") { ac.fillStyle = colors[row[i]]; ac.fillRect((x | 0) + i, (y | 0) + j, 1, 1); } });
}
rtype.addEventListener("pointermove", (e) => {
  const box = rtype.getBoundingClientRect();
  game.tx = clamp((e.clientX - box.left) / box.width, 0.04, 0.8); game.ty = clamp((e.clientY - box.top) / box.height, 0.05, 0.95); game.touched = performance.now();
});
const burst = (x, y, n) => { for (let i = 0; i < n; i++) { const a = Math.random() * 7, v = 12 + Math.random() * 60; game.bits.push([x, y, Math.cos(a) * v, Math.sin(a) * v, 0.35 + Math.random() * 0.4]); } };

function drawArcade(time, dt) {
  const px = wide.matches ? 4 : 3, w = Math.ceil(arcade.clientWidth / px), h = Math.ceil(arcade.clientHeight / px), s = dt / 1000, g = game;
  if (arcade.width !== w || arcade.height !== h) { arcade.width = w; arcade.height = h; }
  ac.fillStyle = "#04050d"; ac.fillRect(0, 0, w, h);
  STARS.forEach(([x, y, d]) => {
    const speed = 6 + d * d * 70, len = d > 0.8 ? 4 : d > 0.5 ? 2 : 1;
    ac.fillStyle = d > 0.8 ? "#c9d4ff" : d > 0.5 ? "#6b78b0" : "#39406b";
    ac.fillRect(((((x * w - (time / 1000) * speed) % w) + w) % w) | 0, (y * h) | 0, len, 1);
  });
  // On its own until someone takes the controls.
  if (time - g.touched > 2500) { g.tx = 0.4 + Math.sin(time / 2300) * 0.07; g.ty = 0.52 + Math.sin(time / 1250) * 0.13; }
  const ease = 1 - Math.exp(-dt / 110); g.x = mix(g.x, g.tx, ease); g.y = mix(g.y, g.ty, ease);
  const sx = g.x * w, sy = g.y * h;

  g.fire -= dt; if (g.fire <= 0) { g.fire = 210; g.shots.push([sx + 14, sy + 0.5]); }
  g.spawn -= dt; if (g.spawn <= 0) { g.spawn = wide.matches ? 620 : 1000; g.foes.push([w + 6, h * (0.12 + Math.random() * 0.76), 0]); }
  ac.fillStyle = "#5fe1ff";
  g.shots = g.shots.filter((q) => { q[0] += 230 * s; ac.fillRect(q[0] | 0, q[1] | 0, 9, 1); return q[0] < w; });
  g.foes = g.foes.filter((q) => {
    q[2] += s; const speed = 34 + q[2] * 26;
    q[0] -= speed * s; q[1] += clamp(sy - q[1], -1, 1) * Math.min(26, 8 + q[2] * 10) * s;
    const hit = g.shots.findIndex((b) => b[0] + 9 > q[0] - 4 && b[0] < q[0] + 5 && Math.abs(b[1] - q[1]) < 6);
    if (hit > -1) { g.shots.splice(hit, 1); burst(q[0], q[1], 26); return false; }
    if (Math.abs(q[0] - sx) < 9 && Math.abs(q[1] - sy) < 7) { burst(q[0], q[1], 34); g.hurt = 700; return false; }
    sprite(ART.foe, q[0] - 4, q[1] - 4); return q[0] > -10;
  });
  g.bits = g.bits.filter((b) => { b[0] += b[2] * s; b[1] += b[3] * s; b[4] -= s; ac.fillStyle = b[4] > 0.45 ? "#fff3b0" : b[4] > 0.2 ? "#ff9f1c" : "#a4262c"; ac.fillRect(b[0] | 0, b[1] | 0, b[4] > 0.4 ? 2 : 1, b[4] > 0.4 ? 2 : 1); return b[4] > 0; });
  g.hurt = Math.max(0, g.hurt - dt);
  if (!(g.hurt && Math.floor(g.hurt / 90) % 2)) { sprite(ART.ship, sx - 8, sy - 4); ac.fillStyle = "#ffd24a"; ac.fillRect((sx - 10 - Math.random() * 3) | 0, (sy - 1) | 0, 3, 2); }
}

/* ---------- Run a scene only while it is on screen ---------- */
const onScreen = new Set();
let sceneFrame = 0, sceneLast = 0;
function sceneTick(t) {
  sceneFrame = 0;
  const dt = clamp(t - sceneLast, 0, 50); sceneLast = t;
  let again = false;
  if (onScreen.has(meridian)) {
    const target = cinema ? clamp(-meridian.getBoundingClientRect().top / (meridian.offsetHeight - innerHeight)) : 0.46;
    chartShown = cinema ? chartShown + (target - chartShown) * (1 - Math.exp(-dt / 110)) : target;
    if (Math.abs(target - chartShown) < 0.0002) chartShown = target;
    again = drawChart(chartShown) || chartShown !== target;
  }
  if (onScreen.has(rtype)) {
    if (reduced.matches) { for (let i = 0; i < 90; i++) drawArcade(1500 + i * 33, 33); }
    else { drawArcade(t, dt); again = true; }
  }
  if (again) wakeScenes();
}
function wakeScenes() { if (!sceneFrame && onScreen.size) sceneFrame = requestAnimationFrame(sceneTick); }
const watcher = new IntersectionObserver((entries) => {
  entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
  wakeScenes();
}, { rootMargin: "80px" });
[meridian, rtype].forEach((el) => watcher.observe(el));
addEventListener("scroll", () => { if (onScreen.has(meridian)) wakeScenes(); }, { passive: true });
addEventListener("resize", wakeScenes);

/* ---------- French ---------- */
const FR = {
  "nav.work": "Projets", "nav.intern": "Stages", "nav.contact": "Contact", "nav.profile": "Profil",
  "hero.lead": "Ingénieur logiciel qui veut savoir quoi construire, et pourquoi.",
  "hero.text": "Étudiant en 4e année à EPITECH, en échange à McGill, à Montréal, jusqu'à l'été 2027.",
  "hero.work": "Voir mes projets", "hero.cv": "Télécharger le CV",
  "case": "Lire l'étude de cas", "demo": "Essayer la démo",
  "nx.pitch": "Un clic prépare tout votre PC. Je suis Product Owner et développeur dans une équipe de cinq : je porte le backlog et j'écris du Rust et du TypeScript.",
  "nx.group": "Essayer un profil Nexum",
  "nx.volume": "Volume", "nx.screen": "Écran", "nx.lights": "Lumières", "nx.opens": "Ouvre",
  "nx.note": "Dans l'app, votre PC change. Ici, seule la page change.",
  "mer.pitch": "Un système de gestion de navires et de conteneurs pour les petits transporteurs maritimes. Je le développe seul, du schéma de base de données aux pages web, avec tests unitaires et CI.",
  "mer.vessel": "Navire", "mer.voyage": "Voyage", "mer.route": "Singapour à Rotterdam", "mer.planned": "Prévu",
  "mer.alt": "Page des conteneurs de Meridian : un tableau avec leur type, leur statut, leur navire et leur port",
  "mer.note": "L'app aujourd'hui. Cette carte rejoue un voyage de ses données d'exemple ; une carte en direct est prévue dans la roadmap.",
  "jr.title": "Jouez mon parcours", "jr.go": "Lancer le jeu", "jr.stop": "Pause", "jr.play": "Lire le film", "jr.film": "Le jeu : mon personnage en pixels court et saute de Marseille à Montréal",
  "jr.text": "Courez de Marseille à Montréal dans ma peau, dans un jeu de plateforme que j'ai créé. Chaque projet croisé tamponne votre passeport et, à Montréal, les marches sont mes vraies semaines sur GitHub.",
  "rt.pitch": "Un remake multijoueur du jeu d'arcade de 1987 en C++20, avec un ECS et un protocole UDP maison. Dans une équipe de cinq, j'ai développé deux boss, les ennemis kamikazes, le laser et les roquettes.",
  "rt.fly": "Bougez le pointeur pour piloter.",
  "rt.note": "J'ai dessiné cette petite scène pour la page ; l'étude de cas montre un extrait du vrai jeu.",
  "more.label": "Autres projets",
  "more.jeb": "Une plateforme web livrée en équipe en 21 jours, pour un client simulé par EPITECH. Notée A.",
  "more.milo": "Une app e-santé qui aide les personnes atteintes de maladies chroniques à suivre leur traitement. HEC Paris.",
  "more.area": "Une plateforme d'automatisation qui connecte GitHub, Microsoft 365, Steam et d'autres services.",
  "more.all": "Tous les projets", "more.allText": "Mon rôle, la stack et les détails de chacun.",
  "in.title": "Stages",
  "in.1.when": "Mars - août 2026", "in.1.what": "Développeur logiciel",
  "in.1.text": "Nouvelles fonctionnalités, optimisation des performances et corrections de bugs sur une application critique de maintenance aéronautique, avec tests unitaires et d'intégration, revues de code et un Product Owner tout proche.",
  "in.2.when": "Sept. 2025 - fév. 2026", "in.2.what": "Référent IT interne",
  "in.2.text": "Seul point de contact informatique de l'entreprise : plan de reprise d'activité rédigé avec les prestataires, automatisation de processus métiers, audit et mise à jour des 3 sites web du groupe et participation au lancement d'un nouveau.",
  "in.3.when": "Sept. - déc. 2024", "in.3.what": "Développeur Java",
  "in.3.text": "Migration de Java 6 vers Java 8 d'un outil de calcul des droits des assurés, correction de vulnérabilités et tests unitaires, avec 70 % de couverture sur un module.",
  "al.title": "Aussi à bord",
  "al.1.when": "Jusqu'à l'été 2027", "al.1.text": "Certificat en management, en échange depuis EPITECH, où je suis en 4e année. Je suis aussi ambassadeur Epitech International sur le campus.",
  "al.2.text": "J'ai créé l'antenne de Marseille et je l'ai fait grandir jusqu'à 11 membres. Je suis aujourd'hui conseiller stratégique chez Taker, qui a remporté le prix de la meilleure étude d'ingénierie au congrès CNJE 2026, remis par ALTEN.",
  "al.3.what": "Certificat", "al.3.text": "Certificat d'entrepreneuriat IA, pendant lequel Milo a été conçu.",
  "co.title": "Prochaine étape : votre équipe ?",
  "co.text": "Je recherche des stages et des postes juniors en développement logiciel, idéalement dans des équipes où les développeurs travaillent de près avec le produit.",
  "co.mail": "M'écrire", "co.card": "Enregistrer le contact", "co.top": "Retour à Singapour", "co.profile": "Profil complet",
};
// French keeps a non-breaking space before : ; and ?
Object.keys(FR).forEach((k) => (FR[k] = FR[k].replace(/ ([:;?])/g, "\u00a0$1")));
const EN = {};
const slots = [["[data-t]", "t", (el, v) => (v === undefined ? el.textContent : (el.textContent = v))], ["[data-t-alt]", "tAlt", (el, v) => (v === undefined ? el.alt : (el.alt = v))], ["[data-t-label]", "tLabel", (el, v) => (v === undefined ? el.getAttribute("aria-label") : el.setAttribute("aria-label", v))]];
slots.forEach(([q, k, io]) => document.querySelectorAll(q).forEach((el) => { EN[el.dataset[k]] ??= io(el); }));

/* ---------- The journey film: plays only on screen, and has its own pause ---------- */
EN["jr.play"] = "Play film";
const film = $("film"), filmStop = $("filmStop");
let filmSeen = false, filmWanted = !reduced.matches;
function runFilm() {
  if (filmSeen && filmWanted) film.play().catch(() => {}); else film.pause();
  filmStop.dataset.t = filmWanted ? "jr.stop" : "jr.play";
  filmStop.textContent = (lang === "fr" ? FR : EN)[filmStop.dataset.t];
}
filmStop.addEventListener("click", () => { filmWanted = !filmWanted; runFilm(); });
new IntersectionObserver(([e]) => { filmSeen = e.isIntersecting; runFilm(); }, { threshold: 0.25 }).observe(film);

function setLanguage(next, save) {
  lang = next; document.documentElement.lang = next;
  slots.forEach(([q, k, io]) => document.querySelectorAll(q).forEach((el) => io(el, (next === "fr" ? FR : EN)[el.dataset[k]])));
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === next)));
  document.querySelectorAll(".screen img").forEach((img) => { const src = img.getAttribute("src").replace(/-(en|fr)\.webp$/, `-${next}.webp`); if (src !== img.getAttribute("src")) img.src = src; });
  document.querySelectorAll("a[data-href-fr]").forEach((a) => { a.href = next === "fr" ? a.dataset.hrefFr : a.dataset.hrefEn; });
  showProfile();
  if (save) try { localStorage.setItem("siteLang", next); } catch {}
  wake(); wakeScenes();
}
document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang, true)));
let saved = null;
try { saved = localStorage.getItem("siteLang"); } catch {}
setLanguage(saved === "fr" || (!saved && navigator.language.startsWith("fr")) ? "fr" : "en");

/* ---------- Offline cache (https or localhost only) ---------- */
if ("serviceWorker" in navigator && isSecureContext) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
