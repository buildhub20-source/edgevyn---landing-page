// Services sculpture: one WebGL point cloud that reshapes itself for each practice in "What we build".
// Opening a practice sends the points flying into that practice's shape; the cloud turns slowly and leans
// toward the pointer. Classic script; does nothing without Three.js or WebGL (the panel images stay as fallback).
(() => {
const THREE = window.THREE;
const acc = document.querySelector("[data-accordion]");
if (!THREE || !acc || document.documentElement.dataset.services !== "dots") return; // the dot sculpture is the backup style
const items = [...acc.querySelectorAll(".acc-item")];
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
} catch { return; }
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.setClearColor(0x000000, 0);
const canvas = renderer.domElement;
canvas.className = "acc-viz-canvas";
canvas.setAttribute("aria-hidden", "true");

// one slot per practice, in the image's place; the image stays in the HTML as the no-WebGL fallback
const slots = items.map((item) => {
  const inner = item.querySelector(".acc-inner");
  const slot = document.createElement("div");
  slot.className = "acc-viz";
  inner.appendChild(slot);
  return slot;
});
document.documentElement.classList.add("has-viz");

const N = 2600;
const R = () => Math.random();
const gauss = () => (R() + R() + R() - 1.5) / 1.5;

// ---- shapes: each returns N points roughly inside a 2.4-unit box ----
const plane = (out, k, cx, cy, cz, w, h, edge = 0.35) => {
  // a rectangle, denser on its outline so it reads as a panel
  if (R() < edge) {
    const t = R() * 2 * (w + h);
    let x, y;
    if (t < w) { x = t; y = 0; } else if (t < w + h) { x = w; y = t - w; } else if (t < 2 * w + h) { x = t - w - h; y = h; } else { x = 0; y = t - 2 * w - h; }
    out[k] = cx - w / 2 + x; out[k + 1] = cy - h / 2 + y; out[k + 2] = cz;
  } else {
    out[k] = cx + (R() - 0.5) * w; out[k + 1] = cy + (R() - 0.5) * h; out[k + 2] = cz;
  }
};
const sphere = (out, k, cx, cy, cz, r, shell = true) => {
  const u = R() * 2 - 1, th = R() * Math.PI * 2, s = Math.sqrt(1 - u * u), rr = shell ? r : r * Math.cbrt(R());
  out[k] = cx + rr * s * Math.cos(th); out[k + 1] = cy + rr * u; out[k + 2] = cz + rr * s * Math.sin(th);
};
const shapes = [
  // web and full-stack: three browser layers stacked in depth
  (o) => { for (let i = 0; i < N; i++) { const L = i % 3; plane(o, i * 3, -0.35 + L * 0.35, 0.28 - L * 0.28, -0.7 + L * 0.7, 2.1, 1.35, 0.45); if (R() < 0.12) o[i * 3 + 1] = 0.28 - L * 0.28 + 0.55; } },
  // enterprise: database discs
  (o) => { for (let i = 0; i < N; i++) { const L = i % 4, a = R() * Math.PI * 2, r = R() < 0.55 ? 1.05 : 1.05 * Math.sqrt(R()); o[i * 3] = Math.cos(a) * r; o[i * 3 + 1] = -0.9 + L * 0.6 + (R() < 0.5 ? 0 : 0.18); o[i * 3 + 2] = Math.sin(a) * r * 0.55; } },
  // e-commerce: a shopping bag (box plus a handle)
  (o) => { for (let i = 0; i < N; i++) { const k = i * 3; if (R() < 0.18) { const a = R() * Math.PI; o[k] = Math.cos(a) * 0.45; o[k + 1] = 0.75 + Math.sin(a) * 0.55; o[k + 2] = (R() - 0.5) * 0.06; } else { const f = Math.floor(R() * 6), u = R() - 0.5, v = R() - 0.5, W = 1.6, H = 1.6, D = 0.7; const P = [[W / 2, u * H, v * D], [-W / 2, u * H, v * D], [u * W, H / 2, v * D], [u * W, -H / 2, v * D], [u * W, v * H, D / 2], [u * W, v * H, -D / 2]][f]; o[k] = P[0]; o[k + 1] = P[1] - 0.1; o[k + 2] = P[2]; } } },
  // AI: a neural sphere with a dense core
  (o) => { for (let i = 0; i < N; i++) { if (i % 3 === 0) sphere(o, i * 3, 0, 0, 0, 0.55, false); else sphere(o, i * 3, 0, 0, 0, 1.15 + gauss() * 0.04); } },
  // mobile: a phone slab with a screen
  (o) => { for (let i = 0; i < N; i++) { const k = i * 3; if (i % 2) { plane(o, k, 0, 0, 0.08, 1.05, 2.1, 0.5); } else { plane(o, k, 0, 0.05, 0.1, 0.86, 1.7, 0.15); o[k + 2] = (R() < 0.5 ? 0.1 : -0.1); } } },
  // backend: a lattice of connected nodes
  (o) => { for (let i = 0; i < N; i++) { const k = i * 3, a = (n) => (n - 1) * 0.85; const x = i % 3, y = Math.floor(i / 3) % 3, z = Math.floor(i / 9) % 3; if (R() < 0.6) { o[k] = a(x) + gauss() * 0.09; o[k + 1] = a(y) + gauss() * 0.09; o[k + 2] = a(z) + gauss() * 0.09; } else { const t = R(), ax = Math.floor(R() * 3); o[k] = a(x); o[k + 1] = a(y); o[k + 2] = a(z); o[k + ax] = -0.85 + t * 1.7; } } },
  // cloud: four overlapping spheres
  (o) => { const C = [[-0.7, -0.15, 0, 0.62], [0.05, 0.25, 0, 0.8], [0.75, -0.12, 0, 0.6], [0.1, -0.35, 0.1, 0.55]]; for (let i = 0; i < N; i++) { const c = C[i % 4]; sphere(o, i * 3, c[0], c[1], c[2], c[3]); if (o[i * 3 + 1] < -0.5) o[i * 3 + 1] = -0.5 - R() * 0.03; } },
  // UI/UX: a tilted grid of cards
  (o) => { for (let i = 0; i < N; i++) { const c = i % 6, gx = c % 3, gy = Math.floor(c / 3); plane(o, i * 3, (gx - 1) * 0.85, (gy - 0.5) * 1.05, (gx - 1) * 0.25, 0.72, 0.88, 0.5); } },
  // quality and security: a shield
  (o) => { for (let i = 0; i < N; i++) { const k = i * 3; let x, y; do { x = R() * 2 - 1; y = R() * 2.3 - 1.25; } while (!(y > 0 ? (Math.abs(x) < 0.95 && y < 1.0) : Math.abs(x) < 0.95 * Math.sqrt(Math.max(0, 1 - (y / 1.25) ** 2)))); const edge = R() < 0.3; o[k] = x * (edge ? 1 : 0.92); o[k + 1] = y; o[k + 2] = (R() - 0.5) * 0.18; if (R() < 0.1) { o[k] = (R() - 0.5) * 0.12; } } }
];
const targets = shapes.map((fn) => { const a = new Float32Array(N * 3); fn(a); return a; });

// ---- scene ----
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
camera.position.set(0, 0.15, 4.7);
const pos = new Float32Array(N * 3);
pos.set(targets[0]);
const seed = new Float32Array(N);
for (let i = 0; i < N; i++) seed[i] = R();
const geo = new THREE.BufferGeometry();
geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
geo.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
const ink = new THREE.Color((getComputedStyle(document.documentElement).getPropertyValue("--text").trim()) || "#0E0E10");
const mat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false,
  uniforms: { uInk: { value: ink }, uPixel: { value: renderer.getPixelRatio() }, uTime: { value: 0 } },
  vertexShader: /* glsl */ `
    uniform float uPixel; uniform float uTime; attribute float seed; varying float vA;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * mv;
      float tw = 0.75 + 0.25 * sin(uTime * 2.0 + seed * 40.0);
      gl_PointSize = (2.2 + seed * 2.4) * uPixel * (5.5 / -mv.z);
      vA = clamp(0.25 + (5.1 + mv.z) * 0.32, 0.18, 1.0) * tw;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 uInk; varying float vA;
    void main() { float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(uInk, vA * smoothstep(0.5, 0.25, d)); }`
});
const cloud = new THREE.Points(geo, mat);
scene.add(cloud);

let cur = -1, home = null, visible = false, running = false, t = 0;
const start = () => { if (!running && visible) { running = true; requestAnimationFrame(frame); } };
const io = new IntersectionObserver((es) => { const e = es[es.length - 1]; visible = e.isIntersecting; if (visible) start(); else running = false; });
const vel = new Float32Array(N * 3);
const target = { rx: 0, ry: 0 };

const size = () => {
  if (!home) return;
  const w = home.clientWidth, h = home.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
};
const show = (i) => {
  if (i === cur || i < 0) return;
  cur = i;
  if (home) io.unobserve(home);
  home = slots[i];
  home.appendChild(canvas);
  size();
  if (reduce) { pos.set(targets[i]); geo.attributes.position.needsUpdate = true; renderer.render(scene, camera); return; }
  // burst outward, then the points ease into the new shape
  for (let k = 0; k < N * 3; k++) vel[k] = (R() - 0.5) * 0.22;
  io.observe(home);
  start();
};

const frame = () => {
  if (!running) return;
  t += 0.016;
  mat.uniforms.uTime.value = t;
  const tg = targets[cur];
  for (let k = 0; k < N * 3; k++) {
    vel[k] *= 0.9;
    pos[k] += vel[k] + (tg[k] - pos[k]) * 0.055;
  }
  geo.attributes.position.needsUpdate = true;
  // sway rather than spin, so flat shapes (phone, shield, cards) never turn edge-on
  cloud.rotation.y = Math.sin(t * 0.45) * 0.55 + target.ry * 0.5;
  cloud.rotation.x += (target.rx - cloud.rotation.x) * 0.05;
  cloud.position.y = Math.sin(t * 0.9) * 0.05;
  camera.position.x += (target.ry * 0.6 - camera.position.x) * 0.05;
  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
};

acc.addEventListener("pointermove", (e) => {
  if (!home) return;
  const r = home.getBoundingClientRect();
  target.ry = ((e.clientX - r.left) / r.width - 0.5);
  target.rx = ((e.clientY - r.top) / r.height - 0.5) * 0.5;
});
window.addEventListener("resize", size);

// follow the accordion: whichever practice is open gets the sculpture
const sync = () => { const i = items.findIndex((it) => it.classList.contains("is-open")); if (i >= 0) show(i); };
new MutationObserver(sync).observe(acc, { subtree: true, attributes: true, attributeFilter: ["class"] });
// the panel opens with a height animation; size the canvas once it settles
items.forEach((it) => it.querySelector(".acc-head").addEventListener("click", () => setTimeout(size, 650)));
sync();
})();
