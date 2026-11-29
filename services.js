// "What we build" visuals. One stage per practice, in the panel image's place (the image stays as the fallback).
// Three styles, chosen by data-services on <html> (?services=layers | logos | flip); "dots" is handled by viz.js.
//   layers: three small pieces of real-looking work (code, interface, result) fly in from depth and fan out under the pointer
//   logos:  the practice's technologies as extruded 3D badges on a ring that turns, flips in and can be dragged
//   flip:   one card per practice that flips over in 3D: the practice in large type, the tools on the back
(() => {
const mode = document.documentElement.dataset.services;
const acc = document.querySelector("[data-accordion]");
if (!acc || !["layers", "logos", "flip"].includes(mode)) return;
const items = [...acc.querySelectorAll(".acc-item")];
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// sample work for each practice: [code, interface, result]
const WORK = [
  { code: ["tsx", ["const orders = await api.get(\"/orders\");", "return <Table rows={orders} sort=\"date\" />;"]],
    ui: ["Admin · Orders", [["#1042", "Paid", "₹2,450"], ["#1043", "Packed", "₹980"], ["#1044", "Shipped", "₹3,120"]]],
    stat: ["Dashboard", "Live", "orders, stock and payments in one view"] },
  { code: ["java", ["@PostMapping(\"/purchase-requests\")", "public PR raise(@RequestBody PR pr) {", "  return approvals.route(pr);", "}"]],
    ui: ["Approvals", [["PR-0118", "Manager review", ""], ["PR-0119", "Approved", "✓"], ["PR-0120", "Draft", ""]]],
    stat: ["Reorder alerts", "4", "items below minimum stock"] },
  { code: ["json", ["{ \"order\": \"VB-2291\",", "  \"pay\": \"UPI\",", "  \"status\": \"confirmed\" }"]],
    ui: ["Your bag", [["Silk saree", "1", "₹4,200"], ["Kurti set", "1", "₹1,150"], ["Total", "", "₹5,350"]]],
    stat: ["Paid with UPI", "₹5,350", "order VB-2291 confirmed"] },
  { code: ["py", ["answer = assistant.ask(", "  \"Summarise today's admissions\",", "  sources=records)"]],
    ui: ["Assistant", [["You", "Summarise today's admissions", ""], ["AI", "42 new, 6 waiting on documents", ""]]],
    stat: ["Sources cited", "3", "every answer links its records"] },
  { code: ["dart", ["ListView.builder(", "  itemCount: stops.length,", "  itemBuilder: stopTile)"]],
    ui: ["Driver app · Route 7", [["Next stop", "Gandhi Nagar", "7:42"], ["Stops left", "12", ""], ["Parents notified", "", "✓"]]],
    stat: ["Works offline", "PWA", "no app-store download"] },
  { code: ["js", ["queue.publish(\"order.paid\", event);", "billing.on(\"order.paid\", invoice);"]],
    ui: ["Services", [["orders", "healthy", "●"], ["billing", "healthy", "●"], ["notify", "healthy", "●"]]],
    stat: ["Event-driven", "3", "services, one event bus"] },
  { code: ["yaml", ["- run: docker build -t api .", "- run: npm test", "- run: deploy --env prod"]],
    ui: ["Pipeline", [["Build", "1m 12s", "✓"], ["Test", "2m 40s", "✓"], ["Deploy", "38s", "✓"]]],
    stat: ["Deployed", "main", "every merge ships on its own"] },
  { code: ["css", [":root {", "  --radius: 16px;", "  --ink: #0E0E10;", "}"]],
    ui: ["Components", [["Button", "4 variants", ""], ["Input", "6 states", ""], ["Card", "3 sizes", ""]]],
    stat: ["Contrast", "AA", "checked on every screen"] },
  { code: ["ts", ["test(\"checkout charges once\", async () => {", "  expect(charges).toHaveLength(1);", "});"]],
    ui: ["Test run", [["Unit", "412 passed", "✓"], ["Integration", "88 passed", "✓"], ["End-to-end", "24 passed", "✓"]]],
    stat: ["Release", "Green", "all checks passed"] }
];

const code = ([lang, lines]) => `<div class="lay lay-code"><div class="lay-bar"><i></i><i></i><i></i><span>${lang}</span></div><pre><code>${lines.map(esc).join("\n")}</code></pre></div>`;
const ui = ([title, rows]) => `<div class="lay lay-ui"><b>${esc(title)}</b><table>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;
const stat = ([label, value, note]) => `<div class="lay lay-stat"><span>${esc(label)}</span><strong>${esc(value)}</strong><small>${esc(note)}</small></div>`;

const build = {
  layers: (item, i) => `<div class="layers" data-tilt3d>${code(WORK[i].code)}${ui(WORK[i].ui)}${stat(WORK[i].stat)}</div>`,
  logos: (item) => {
    const tags = [...item.querySelectorAll(".tags li")].map((li) => li.textContent.trim());
    const n = tags.length;
    return `<div class="orbit-scene" data-orbit><div class="orbit" style="--n:${n}">${tags.map((t, k) =>
      `<span class="badge" style="--k:${k}">${Array.from({ length: 6 }, (_, d) => `<i class="${d === 0 ? "f" : d === 5 ? "b" : ""}" style="--d:${d}">${esc(t)}</i>`).join("")}</span>`).join("")}</div></div>`;
  },
  flip: (item) => {
    const name = item.querySelector(".acc-name").textContent.trim();
    const short = item.querySelector(".acc-short").textContent.trim();
    const tags = [...item.querySelectorAll(".tags li")].map((li) => li.textContent.trim());
    return `<div class="flip" data-flip tabindex="0" aria-label="${esc(name)}: flip to see the tools">
      <div class="flip-card">
        <div class="flip-face flip-front"><strong>${esc(name)}</strong><span>${esc(short)}</span><em>Hover or tap to flip</em></div>
        <div class="flip-face flip-back"><span>Built with</span><ul>${tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
      </div></div>`;
  }
};

items.forEach((item, i) => {
  const inner = item.querySelector(".acc-inner");
  const stage = document.createElement("div");
  stage.className = `acc-stage acc-stage-${mode}`;
  stage.setAttribute("aria-hidden", mode === "flip" ? "false" : "true");
  stage.innerHTML = build[mode](item, i);
  inner.appendChild(stage);
});
document.documentElement.classList.add("has-stage");

// ---- layers: lean toward the pointer and fan the layers apart ----
if (mode === "layers" && fine && !reduce) {
  acc.querySelectorAll("[data-tilt3d]").forEach((el) => {
    const stage = el.parentElement;
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--rx", `${12 - y * 16}deg`);
      el.style.setProperty("--ry", `${-18 + x * 26}deg`);
      el.style.setProperty("--fan", "1");
    });
    stage.addEventListener("pointerleave", () => { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); el.style.setProperty("--fan", "0"); });
  });
}

// ---- logos: the ring turns on its own; drag (or swipe) to spin it ----
if (mode === "logos") {
  acc.querySelectorAll("[data-orbit]").forEach((scene) => {
    const ring = scene.firstElementChild;
    let a = 0, v = reduce ? 0 : 0.18, drag = null, running = false, last = 0;
    const draw = () => { ring.style.transform = `rotateX(-10deg) rotateY(${a}deg)`; };
    const tick = (now) => {
      if (!running) return;
      const dt = Math.min(now - last, 50); last = now;
      if (!drag) { a += v * dt * 0.06; v += ((reduce ? 0 : 0.18) - v) * 0.02; }
      draw();
      requestAnimationFrame(tick);
    };
    draw();
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; last = performance.now(); requestAnimationFrame(tick); }
      else if (!e.isIntersecting) running = false;
    }).observe(scene);
    scene.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, a }; scene.setPointerCapture(e.pointerId); scene.classList.add("is-drag"); });
    scene.addEventListener("pointermove", (e) => { if (!drag) return; const na = drag.a + (e.clientX - drag.x) * 0.4; v = (na - a) * 2; a = na; });
    const end = () => { drag = null; scene.classList.remove("is-drag"); };
    scene.addEventListener("pointerup", end);
    scene.addEventListener("pointercancel", end);
  });
}

// ---- flip: tap or Enter flips; opening a practice spins its card in ----
if (mode === "flip") {
  acc.querySelectorAll("[data-flip]").forEach((f) => {
    const toggle = () => f.classList.toggle("is-flipped");
    f.addEventListener("click", toggle);
    f.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
  });
}
})();
