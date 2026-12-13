/* Edgevyn homepage behaviour: nav, product showcase, booking form, gentle motion. No libraries. */
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  // ---- Nav: solid background once scrolled; mobile menu ----
  const nav = document.querySelector("[data-nav]");
  const onScroll = () => nav && nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    const setOpen = (open) => { toggle.setAttribute("aria-expanded", String(open)); menu.classList.toggle("is-open", open); };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  // ---- Product showcase: tabs swap the screenshot, address and detail ----
  const show = document.querySelector("[data-show]");
  if (show) {
    const tabs = [...show.querySelectorAll(".show-tab")];
    const shots = [...show.querySelectorAll("[data-show-screens] img")];
    const details = [...show.querySelectorAll(".show-detail")];
    const url = show.querySelector("[data-show-url]");
    const panel = show.querySelector(".show-panel");
    const urls = ["gradusmind.com", "schoolerpmanagement.netlify.app", "cafestudiogm.netlify.app", "vastra-boutique-demo-a4f40325.netlify.app", "the-patisserie-karur-erode.netlify.app"];
    const select = (i, focus) => {
      tabs.forEach((t, k) => { const on = k === i; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
      shots.forEach((img, k) => img.classList.toggle("is-on", k === i));
      details.forEach((d, k) => { d.hidden = k !== i; });
      if (url) url.textContent = urls[i];
      panel.setAttribute("aria-labelledby", tabs[i].id);
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(i));
      t.addEventListener("keydown", (e) => {
        const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (k) { e.preventDefault(); select((i + k + tabs.length) % tabs.length, true); }
        if (e.key === "Home") { e.preventDefault(); select(0, true); }
        if (e.key === "End") { e.preventDefault(); select(tabs.length - 1, true); }
      });
    });
  }

  // ---- Booking form ----
  // With data-endpoint set (Formspree, Web3Forms or similar), the form posts there. Without one,
  // data-whatsapp hands the booking to WhatsApp with the message written out; with neither, email.
  document.querySelectorAll("[data-booking]").forEach((form) => {
    const status = form.querySelector(".form-status");
    const button = form.querySelector("button[type=submit]");
    const label = button.querySelector("[data-label]");
    const to = form.dataset.mail || "business@edgevyn.com";
    const waNumber = form.dataset.whatsapp || "";
    const say = (text, kind) => { status.textContent = text; status.className = `form-status ${kind ? `is-${kind}` : ""}`; };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        say("Add your name, business and a phone number so we can call you.", "error");
        form.reportValidity();
        return;
      }
      const data = new FormData(form);
      if (data.get("company-url")) { form.reset(); say("Thanks. We'll call you to set up a time.", "ok"); return; } // spam trap
      const needs = data.getAll("interest").join(", ") || "Not chosen";
      const endpoint = form.dataset.endpoint;
      if (!endpoint) {
        const subject = `Call booking: ${data.get("name")}, ${data.get("organisation")}`;
        const lines = [
          `Name: ${data.get("name")}`, `Business or institute: ${data.get("organisation")}`,
          `Phone: ${data.get("phone")}`, `Email: ${data.get("email") || "-"}`,
          `Needs: ${needs}`
        ];
        const note = (data.get("message") || "").trim();
        if (note) lines.push("", note);
        const body = lines.join("\n");
        if (waNumber) {
          window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(`Call booking\n\n${body}`)}`, "_blank", "noopener");
          say(`WhatsApp should open with your booking written out. Send it and we'll call you. If it didn't open, call us or write to ${to}.`, "ok");
        } else {
          window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
          say(`Your email app should open with the booking written out. Send it and we'll call you. If nothing opened, write to ${to}.`, "ok");
        }
        return;
      }
      button.disabled = true;
      label.textContent = "Sending…";
      try {
        data.set("interest", needs);
        const res = await fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: data });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        label.textContent = "Booked";
        say("Thanks. We'll call you on the number you gave to set up a time.", "ok");
      } catch {
        button.disabled = false;
        label.textContent = "Book a call";
        say(`We couldn't send that. Check your connection and try again, or write to ${to}.`, "error");
      }
    });
  });

  if (reduce || navigator.webdriver) return; // automation and screenshots see the settled page

  // ---- Front window cycles through the products; activity notes take turns ----
  const cycle = document.querySelector("[data-cycle]");
  const cycleUrl = document.querySelector("[data-cycle-url]");
  const notes = { l: document.querySelector('[data-note="l"]'), r: document.querySelector('[data-note="r"]') };
  const lines = [
    ["l", "Attendance alert sent to parents"], ["r", "New order received on WhatsApp"],
    ["l", "Fee paid by UPI, receipt sent"], ["r", "Certificate verified by an employer"],
    ["l", "School bus location updated"], ["r", "Cake design saved with message"]
  ];
  // One full pass through the products and notes, then settle back on School ERP.
  // Pauses while the hero is off screen.
  let tick = 0, timer = 0, done = false, began = false;
  const imgs = cycle ? [...cycle.children] : [];
  const showShot = (k) => {
    const cur = imgs.findIndex((im) => im.classList.contains("is-on"));
    if (cur === k) return;
    imgs[cur].classList.remove("is-on"); imgs[k].classList.add("is-on");
    if (cycleUrl) { cycleUrl.style.opacity = "0"; setTimeout(() => { cycleUrl.textContent = imgs[k].dataset.url; cycleUrl.style.opacity = "1"; }, 300); }
  };
  const step = () => {
    if (tick >= lines.length + 2) { done = true; clearInterval(timer); if (imgs.length) showShot(0); return; }
    if (imgs.length && tick % 2 === 1) showShot(Math.min((tick + 1) / 2, imgs.length - 1) % imgs.length);
    if (tick < lines.length) {
      const [side, text] = lines[tick];
      const n = notes[side];
      if (n && getComputedStyle(n).display !== "none") {
        n.classList.remove("is-on");
        setTimeout(() => { n.querySelector("[data-note-text]").textContent = text; n.classList.add("is-on"); }, 350);
        setTimeout(() => n.classList.remove("is-on"), 3000);
      }
    }
    tick++;
  };
  const start = () => { if (began && !done && !timer) timer = setInterval(step, 1900); };
  const stop = () => { clearInterval(timer); timer = 0; };
  const heroEl = document.querySelector("[data-hero]");
  if (heroEl && "IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => {
      root.classList.toggle("hero-off", !en.isIntersecting);
      if (en.isIntersecting) start(); else stop();
    }, { threshold: 0.15 }).observe(heroEl);
  }
  setTimeout(() => { began = true; step(); if (!root.classList.contains("hero-off")) start(); }, 1500);

  // ---- Side windows straighten as the hero scrolls away ----
  const stageEl = document.querySelector("[data-stage]");
  if (stageEl) {
    let sraf = 0;
    const flat = () => { sraf = 0; const v = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.6))); stageEl.style.setProperty("--flat", v.toFixed(3)); };
    window.addEventListener("scroll", () => { if (!sraf) sraf = requestAnimationFrame(flat); }, { passive: true });
    flat();
  }

  // ---- Hero product windows tilt gently toward the pointer ----
  const hero = document.querySelector("[data-hero]");
  const stage = document.querySelector("[data-stage]");
  if (hero && stage && fine) {
    const floats = [...document.querySelectorAll("[data-floats] .fl")];
    let raf = 0;
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        stage.style.setProperty("--sy", `${(x * 5).toFixed(2)}deg`); stage.style.setProperty("--sx", `${(-y * 4).toFixed(2)}deg`);
        floats.forEach((f) => { const d = parseFloat(f.style.getPropertyValue("--d")) || 1; f.style.setProperty("--px", `${(-x * 30 * d).toFixed(1)}px`); f.style.setProperty("--py", `${(-y * 24 * d).toFixed(1)}px`); });
      });
    });
    hero.addEventListener("pointerleave", () => { stage.style.setProperty("--sy", "0deg"); stage.style.setProperty("--sx", "0deg"); floats.forEach((f) => { f.style.setProperty("--px", "0px"); f.style.setProperty("--py", "0px"); }); });
  }

  // ---- One soft rise per section block as it enters ----
  if ("IntersectionObserver" in window) {
    const targets = document.querySelectorAll(".sec-head, .show, .about-grid > *, .svc, .band, .way, .steps li, .stack, .guide, .contact-card > *");
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) return; // already on screen: leave it visible
      el.classList.add("rv");
      const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.transitionDelay = `${Math.min(sib, 4) * 70}ms`;
      io.observe(el);
    });
  }
})();
