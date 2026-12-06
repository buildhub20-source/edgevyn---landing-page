(() => {
  "use strict";

  const root = document.documentElement;
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
  const themeVar = (name) => getComputedStyle(root).getPropertyValue(name).trim();

  // nav logo follows the theme: navy wordmark on light grounds, white wordmark on dark ones
  const navLogo = document.querySelector(".nav-logo img");
  const logoUrl = themeVar("--logo-on-ground").replace(/^url\(["']?|["']?\)$/g, "");
  if (navLogo && logoUrl) navLogo.src = logoUrl;

  // ---- Intro film: plays while the page loads, then lifts away (once per session) ----
  // Ends when the film has played AND the page has loaded, on Skip, or after a safety cap.
  const introDone = new Promise((resolve) => {
    const intro = document.querySelector("[data-intro]");
    if (!intro || !root.classList.contains("intro-on")) { if (intro) intro.remove(); resolve(); return; }
    const video = intro.querySelector("video");
    const bar = intro.querySelector("[data-intro-bar]");
    const skip = intro.querySelector("[data-intro-skip]");
    const started = performance.now();
    const CAP = 4000;               // never hold the page longer than this
    const RATE = 2.2;               // the film plays fast...
    const END_AT = 3.6;             // ...and lifts once the wordmark has settled (film seconds), skipping the long hold and fade-out
    let loaded = document.readyState === "complete", filmEnded = false, finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      try { sessionStorage.setItem("ev-intro", "1"); } catch (e) {}
      if (bar) bar.style.transform = "scaleX(1)";
      intro.classList.add("is-leaving");
      resolve();                     // the hero starts its entrance as the curtain lifts
      setTimeout(() => { root.classList.remove("intro-on"); intro.remove(); }, 750);
    };
    const check = () => { if (loaded && filmEnded) finish(); };

    // progress: the film's time when it plays, otherwise elapsed time against the cap
    const tick = () => {
      if (finished) return;
      const p = video && video.duration ? video.currentTime / END_AT : (performance.now() - started) / CAP;
      if (bar) bar.style.transform = `scaleX(${Math.min(1, p).toFixed(3)})`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    window.addEventListener("load", () => { loaded = true; check(); }, { once: true });
    if (video) {
      const fast = () => { video.playbackRate = RATE; };
      fast();
      video.addEventListener("loadedmetadata", fast);
      video.addEventListener("play", fast);
      video.addEventListener("timeupdate", () => { if (!filmEnded && video.currentTime >= END_AT) { filmEnded = true; check(); } });
      video.addEventListener("ended", () => { filmEnded = true; check(); }, { once: true });
      video.addEventListener("error", () => { filmEnded = true; check(); }, { once: true });
      const play = video.play();
      if (play && play.catch) play.catch(() => { filmEnded = true; setTimeout(check, 1200); });
    } else { filmEnded = true; }
    if (skip) { skip.addEventListener("click", finish); skip.focus({ preventScroll: true }); }
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") finish(); });
    setTimeout(finish, CAP);
  });

  // ---- Mobile menu ----
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    const setOpen = (open) => { toggle.setAttribute("aria-expanded", String(open)); menu.classList.toggle("is-open", open); };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const motion = hasGsap && !reduce;
  if (!motion) root.classList.add("no-motion");

  // ---- Services accordion: one practice open at a time ----
  const acc = document.querySelector("[data-accordion]");
  if (acc) {
    const items = [...acc.querySelectorAll(".acc-item")];
    const setItem = (item, open) => {
      const head = item.querySelector(".acc-head");
      const panel = item.querySelector(".acc-panel");
      head.setAttribute("aria-expanded", String(open));
      item.classList.toggle("is-open", open);
      if (open) {
        panel.hidden = false;
        if (motion) {
          gsap.fromTo(panel, { height: 0 }, { height: "auto", duration: 0.6, ease: "expo.out", onComplete: () => ScrollTrigger.refresh() });
          gsap.from(panel.querySelector(".acc-stage, .acc-viz") || panel.querySelector("img"), { rotateY: -30, x: 40, opacity: 0, duration: 0.9, ease: "expo.out", clearProps: "transform,opacity" });
        }
      } else if (!panel.hidden) {
        if (motion) gsap.to(panel, { height: 0, duration: 0.35, ease: "power2.inOut", onComplete: () => { panel.hidden = true; panel.style.height = ""; } });
        else panel.hidden = true;
      }
    };
    items.forEach((item) => {
      item.querySelector(".acc-head").addEventListener("click", () => {
        const opening = !item.classList.contains("is-open");
        items.forEach((other) => { if (other !== item && other.classList.contains("is-open")) setItem(other, false); });
        setItem(item, opening);
      });
    });
  }

  // ---- Booking form ----
  // With data-endpoint set (a Formspree, Web3Forms or similar URL), the form posts there and the booking
  // arrives in our inbox. Without one, data-whatsapp hands the booking to WhatsApp with the message already
  // written: that works on a phone and in the browser and needs no mailbox. With neither, it falls back to
  // the visitor's email app.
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

  // ---- Pointer depth: hero windows tilt toward the cursor; work panels tilt with a glare ----
  const stack = document.querySelector("[data-stack3d]");
  const stage = document.querySelector("[data-hero-stage]");
  if (stack && stage && fine && !reduce) {
    const hero = stage.closest(".hero");
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      stack.style.setProperty("--ry", `${-16 + x * 22}deg`);
      stack.style.setProperty("--rx", `${8 - y * 14}deg`);
    });
    hero.addEventListener("pointerleave", () => { stack.style.setProperty("--ry", "-16deg"); stack.style.setProperty("--rx", "8deg"); });
  }
  if (fine && !reduce) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--ty", `${(x - 0.5) * 8}deg`);
        card.style.setProperty("--tx", `${(0.5 - y) * 6}deg`);
        card.style.setProperty("--gx", `${x * 100}%`);
        card.style.setProperty("--gy", `${y * 100}%`);
        // the cobalt corner of the rim turns toward the pointer
        card.style.setProperty("--ang", `${Math.atan2(y - 0.5, x - 0.5) * 180 / Math.PI + 180 + 45}deg`);
      });
      card.addEventListener("pointerleave", () => { card.style.setProperty("--tx", "0deg"); card.style.setProperty("--ty", "0deg"); });
    });
    // magnetic actions
    document.querySelectorAll(".block-cta, .nav-cta").forEach((btn) => {
      // magnetic pull plus a press: the inline transform would otherwise swallow the CSS :active press
      let dx = 0, dy = 0, pressed = false;
      const paint = () => { btn.style.transform = `translate(${dx}px, ${dy + (pressed ? 1 : 0)}px) scale(${pressed ? 0.98 : 1})`; };
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        dx = (e.clientX - r.left - r.width / 2) * 0.08;
        dy = (e.clientY - r.top - r.height / 2) * 0.25;
        paint();
      });
      btn.addEventListener("pointerdown", () => { pressed = true; paint(); });
      btn.addEventListener("pointerup", () => { pressed = false; paint(); });
      btn.addEventListener("pointerleave", () => { dx = dy = 0; pressed = false; btn.style.transform = ""; });
    });
  }

  // ---- Stack ring: turns slowly; the label facing you lights its row in the list ----
  const ring = document.querySelector("[data-ring]");
  if (ring) {
    const labels = [...ring.children];
    const rows = [...document.querySelectorAll(".stack-list [data-row]")];
    const step = 360 / labels.length;
    let a = 0, running = false, last = 0;
    const draw = () => {
      ring.style.transform = `rotateY(${-a}deg)`;
      let best = null, bestF = -2;
      labels.forEach((el, i) => {
        const f = Math.cos(((i * step - a) * Math.PI) / 180);
        // fully gone once a label turns past ~65 degrees, so no edge-on slivers
        el.style.opacity = Math.min(1, Math.max(0, (f - 0.6) / 0.35)).toFixed(3);
        if (f > bestF) { bestF = f; best = el; }
      });
      if (!reduce) rows.forEach((r) => r.classList.toggle("is-lit", best && r.dataset.row === best.dataset.row));
    };
    const tick = (now) => {
      if (!running) return;
      a = (a + Math.min(now - last, 50) * 0.012) % 360; last = now;
      draw();
      requestAnimationFrame(tick);
    };
    draw();
    if (!reduce) {
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !running) { running = true; last = performance.now(); requestAnimationFrame(tick); }
        else if (!e.isIntersecting) { running = false; } // keep the last lit row
      }).observe(ring);
    }
  }

  // ---- Product showcase: tabs auto-advance with a progress bar; click, arrow keys or hover take over.
  // Products whose sites allow framing load live behind their screenshot and fade in once ready (wide screens only).
  const show = document.querySelector("[data-show]");
  if (show) {
    const tabs = [...show.querySelectorAll(".show-tab")];
    const imgs = [...show.querySelectorAll(".show-screens img")];
    const screens = show.querySelector("[data-show-screens]");
    const frame = show.querySelector("[data-show-frame]");
    const details = [...show.querySelectorAll("[data-detail]")];
    const url = show.querySelector("[data-show-url]");
    const liveBadge = show.querySelector("[data-show-live]");
    const wide = window.matchMedia("(min-width: 820px)");
    const embeds = new Map(); // tab index -> iframe
    let cur = 0, inView = false, loadingTag = null;

    const fit = (ifr) => {
      const w = screens.clientWidth, h = screens.clientHeight, k = w / 1440;
      ifr.style.transform = `scale(${k})`;
      ifr.style.height = `${Math.ceil(h / k)}px`;
    };
    const setLive = (on) => { liveBadge.hidden = !on; show.classList.toggle("is-live", on); };
    const showLoading = (on) => {
      if (on && !loadingTag) { loadingTag = document.createElement("span"); loadingTag.className = "show-loading"; loadingTag.textContent = "Loading live demo…"; screens.appendChild(loadingTag); }
      if (!on && loadingTag) { loadingTag.remove(); loadingTag = null; }
    };
    const goLive = (i) => {
      const t = tabs[i];
      if (!("embed" in t.dataset) || !wide.matches || !inView || reduce) return;
      let ifr = embeds.get(i);
      if (!ifr) {
        ifr = document.createElement("iframe");
        ifr.className = "show-embed";
        ifr.title = `${t.querySelector("b").textContent}, live demo`;
        ifr.src = t.dataset.href;
        ifr.referrerPolicy = "no-referrer";
        ifr.addEventListener("load", () => { ifr.dataset.ready = "1"; if (cur === i) { ifr.classList.add("is-on"); setLive(true); showLoading(false); } }, { once: true });
        embeds.set(i, ifr);
        screens.appendChild(ifr);
      }
      fit(ifr);
      if (ifr.dataset.ready) { ifr.classList.add("is-on"); setLive(true); } else showLoading(true);
    };
    const select = (i, focus) => {
      cur = (i + tabs.length) % tabs.length;
      tabs.forEach((t, k) => { const on = k === cur; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
      imgs.forEach((im, k) => im.classList.toggle("is-on", k === cur));
      embeds.forEach((ifr) => ifr.classList.remove("is-on"));
      setLive(false); showLoading(false);
      const t = tabs[cur];
      frame.setAttribute("aria-labelledby", t.id);
      details.forEach((d, k) => { d.hidden = k !== cur; });
      url.textContent = t.dataset.url;
      if (focus) t.focus();
      // narrow screens scroll the tab row so the active product stays in view
      const row = t.parentElement;
      if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: t.offsetLeft - row.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
      const bar = t.querySelector(".show-prog i"); bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
      goLive(cur);
    };
    tabs.forEach((t, k) => {
      t.addEventListener("click", () => select(k));
      t.querySelector(".show-prog i").addEventListener("animationend", () => { if (k === cur) select(cur + 1); });
      t.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); select(cur + (e.key === "ArrowRight" ? 1 : -1), true); }
      });
    });
    show.addEventListener("pointerenter", () => show.classList.add("is-paused"));
    show.addEventListener("pointerleave", () => show.classList.remove("is-paused"));
    show.addEventListener("focusin", () => show.classList.add("is-paused"));
    show.addEventListener("focusout", () => show.classList.remove("is-paused"));
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) goLive(cur); }, { threshold: 0.35 }).observe(screens);
    window.addEventListener("resize", () => embeds.forEach(fit));
  }

  if (!motion) return;
  gsap.registerPlugin(ScrollTrigger);

  // ---- Smooth scroll (Lenis), driven by GSAP's ticker ----
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    if (root.classList.contains("intro-on")) { lenis.stop(); introDone.then(() => lenis.start()); }
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        const el = id.length > 1 && document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: id === "#top" ? 0 : -60, duration: 1.4 });
      });
    });
  }

  // ---- Kinetic hero entrance: the type rows slide in from opposite sides, the product rail rises in depth ----
  introDone.then(() => {
    gsap.from(".marq", { xPercent: (i) => (i ? 30 : -30), opacity: 0, duration: 1.4, ease: "expo.out", stagger: 0.1, clearProps: "transform,opacity" });
    gsap.from(".hero-mid > *", { y: 30, opacity: 0, duration: 1, ease: "expo.out", delay: 0.35, stagger: 0.1, clearProps: "transform,opacity" });
    gsap.from(".show-tab", { y: 30, opacity: 0, duration: 1, ease: "expo.out", delay: 0.5, stagger: 0.06, clearProps: "transform,opacity" });
  });

  // ---- Scroll speeds the moving type up and leans it in the direction of travel ----
  // (the tracks run on CSS animations; the lean goes on their rows so the two transforms don't fight)
  const marqAnims = [...document.querySelectorAll(".marq-track")].flatMap((el) => el.getAnimations());
  let boost = 0, lean = 0;
  ScrollTrigger.create({
    trigger: ".hero", start: "top top", end: "bottom top",
    onUpdate: (self) => { const v = self.getVelocity(); boost = Math.min(Math.abs(v) / 400, 6); lean = gsap.utils.clamp(-8, 8, v / -300); }
  });
  gsap.ticker.add(() => {
    if (boost < 0.01 && Math.abs(lean) < 0.01) return;
    boost *= 0.92; lean *= 0.88;
    marqAnims.forEach((a) => { a.playbackRate = 1 + boost; });
    gsap.set(".marq", { skewX: lean });
  });

  // ---- Showcase screen starts tilted back and flattens as it scrolls up ----
  gsap.fromTo("[data-show-frame]", { "--tilt": "10deg", scale: 0.97 }, { "--tilt": "0deg", scale: 1, ease: "none", scrollTrigger: { trigger: ".show-stage", start: "top 95%", end: "top 30%", scrub: 0.6 } });

  // ---- Who we are: lights up word by word ----
  const statement = document.querySelector("[data-reveal-words]");
  if (statement) {
    const full = statement.textContent.trim();
    const words = full.split(/\s+/);
    statement.innerHTML = `<span class="sr-only">${full}</span>` + words.map((w) => `<span class="w" aria-hidden="true">${w}</span>`).join(" ");
    const spans = [...statement.querySelectorAll(".w")];
    ScrollTrigger.create({
      trigger: statement, start: "top 80%", end: "bottom 45%", scrub: true,
      onUpdate: (self) => {
        const lit = Math.round(self.progress * spans.length);
        spans.forEach((s, i) => { s.classList.toggle("is-on", i < lit); s.classList.toggle("is-edge", i >= lit - 3 && i < lit && self.progress < 0.99); });
      }
    });
  }

  // ---- Sections arrive in depth (position and tilt only: content stays fully visible) ----
  const rise = (selector, trigger, extra = {}) => {
    gsap.utils.toArray(selector).length && gsap.from(selector, {
      y: 70, rotateX: -18, transformOrigin: "50% 100%", duration: 1.1, ease: "expo.out", stagger: 0.1, clearProps: "transform",
      scrollTrigger: { trigger, start: "top 82%", toggleActions: "play none none none" }, ...extra
    });
  };
  rise(".fact", ".facts");
  rise(".step", ".steps");
  rise(".acc-item", ".acc", { y: 30, rotateX: 0, stagger: 0.05 });
  gsap.utils.toArray(".section-top .display, .stack-head .display, .contact-intro .display").forEach((h) => {
    gsap.from(h, { y: 60, skewY: 3, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 88%", toggleActions: "play none none none" } });
  });

  // ---- Statement band: the old tools get crossed out ----
  gsap.utils.toArray(".band-text .line:not(.band-turn) > span").forEach((el, i) => {
    gsap.fromTo(el, { "--strike": 0 }, { "--strike": 1, ease: "none", scrollTrigger: { trigger: ".band", start: `top ${78 - i * 8}%`, end: `top ${58 - i * 8}%`, scrub: 0.4 } });
  });
  gsap.from(".band-turn > span", { xPercent: -8, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".band-turn", start: "top 85%", toggleActions: "play none none none" } });

  // ---- Ways to work with us: on wide screens the section pins and the panels slide sideways,
  //      each turning from a 3D angle to flat as it reaches the centre; the big word drifts behind it ----
  const ways = document.querySelector(".ways");
  if (ways) {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", () => {
      ways.classList.add("is-h");
      const track = ways.querySelector("[data-ways]");
      const fill = ways.querySelector("[data-ways-fill]");
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const slide = gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: ways, pin: "[data-ways-pin]", start: "top top", end: () => `+=${dist()}`, scrub: 0.8, invalidateOnRefresh: true,
          onUpdate: (self) => { if (fill) fill.style.transform = `scaleX(${self.progress.toFixed(3)})`; } }
      });
      gsap.utils.toArray(".ways .way").forEach((panel) => {
        gsap.fromTo(panel, { rotateY: -24, scale: 0.9, opacity: 0.55 }, {
          rotateY: 0, scale: 1, opacity: 1, ease: "none",
          scrollTrigger: { trigger: panel, containerAnimation: slide, start: "left right", end: "center center", scrub: true }
        });
        const word = panel.querySelector(".way-word");
        if (word) gsap.fromTo(word, { xPercent: 18 }, { xPercent: -14, ease: "none",
          scrollTrigger: { trigger: panel, containerAnimation: slide, start: "left right", end: "right left", scrub: true } });
      });
      return () => { ways.classList.remove("is-h"); gsap.set(track, { clearProps: "transform" }); };
    });
    mm.add("(max-width: 900px)", () => {
      gsap.utils.toArray(".ways .way").forEach((panel) => {
        gsap.from(panel, { y: 60, rotateX: -12, transformPerspective: 1000, duration: 1, ease: "expo.out", clearProps: "transform",
          scrollTrigger: { trigger: panel, start: "top 88%", toggleActions: "play none none none" } });
      });
    });
  }

  // ---- Process: the line fills as the steps pass ----
  const fill = document.querySelector("[data-steps-fill]");
  if (fill) gsap.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 75%", end: "bottom 55%", scrub: 0.5 } });

  // ---- Contact: the bar wipes under "yours." ----
  gsap.fromTo(".contact .display mark", { backgroundSize: "0% 0.84em", color: themeVar("--text") }, { backgroundSize: "100% 0.84em", color: themeVar("--on-accent"), duration: 0.8, ease: "expo.out", scrollTrigger: { trigger: ".contact", start: "top 65%", toggleActions: "play none none none" } });
})();
