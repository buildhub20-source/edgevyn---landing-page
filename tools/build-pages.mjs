// Builds the service, product and About pages plus sitemap.xml from tools/pages-data.mjs.
// Run from the project root:  node tools/build-pages.mjs
// Output: services/<slug>/index.html, products/<slug>/index.html, about/index.html, sitemap.xml
import fs from "node:fs";
import path from "node:path";
import { SITE, EMAIL, PHONE, WHATSAPP, CITY, PROCESS, SERVICES, PRODUCTS, ABOUT, LEGAL } from "./pages-data.mjs";
import { INSIGHTS } from "./insights-data.mjs";

const TODAY = new Date().toISOString().slice(0, 10);
// Date shown on the Privacy and Terms pages. Change it only when their text changes.
const POLICY_UPDATED = "2026-12-06";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const inline = (t) => esc(t)
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, href) => /^https?:/.test(href) ? `<a href="${href}" target="_blank" rel="noopener">${txt}</a>` : `<a href="${href}">${txt}</a>`)
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
const block = (b) => typeof b === "string" ? `<p>${inline(b)}</p>`
  : b.ul ? `<ul>${b.ul.map((i) => `<li>${inline(i)}</li>`).join("")}</ul>`
  : `<ol>${b.ol.map((i) => `<li>${inline(i)}</li>`).join("")}</ol>`;
const longDate = (iso) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const chev = '<svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
const svc = (slug) => SERVICES.find((s) => s.slug === slug);
const prod = (slug) => PRODUCTS.find((p) => p.slug === slug);
const tel = PHONE.replace(/ /g, "");
const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const ORG = { "@type": "Organization", "@id": `${SITE}/#org`, name: "Edgevyn", url: `${SITE}/`, logo: `${SITE}/assets/brand/edgevyn-logo-dark.png`, email: EMAIL, telephone: tel,
  address: { "@type": "PostalAddress", addressLocality: CITY, addressRegion: "Tamil Nadu", addressCountry: "IN" },
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", telephone: tel, email: EMAIL, areaServed: "IN", availableLanguage: ["English", "Tamil"] }],
  subOrganization: [{ "@type": "Organization", "@id": "https://gradusmind.com/#organization", name: "GradusMind", url: "https://gradusmind.com" }] };

function head({ title, desc, url, image, imageAlt, ld }) {
  return `<!doctype html>
<html lang="en" data-theme="kinetic">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Edgevyn">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:alt" content="${esc(imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(desc)}">
  <meta name="twitter:image" content="${image}">
  <meta name="theme-color" content="#F2F1EC">
  <link rel="icon" href="/assets/brand/favicon.png" type="image/png">
  <link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;800&family=JetBrains+Mono:wght@400;500&display=swap">
  <link rel="stylesheet" href="/styles.css">
  <link rel="stylesheet" href="/kinetic.css">
  <link rel="stylesheet" href="/pages.css">
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="nav" data-nav>
    <a class="nav-logo" href="/" aria-label="Edgevyn, home">
      <img src="/assets/brand/edgevyn-logo-dark.png" width="656" height="142" alt="Edgevyn">
    </a>
    <nav class="nav-menu" id="nav-menu" aria-label="Main">
      <a href="/about/">About</a>
      <a href="/#services">Services</a>
      <a href="/#products">Products</a>
      <a href="/#process">Process</a>
      <a href="/#contact">Contact</a>
    </nav>
    <a class="nav-cta" href="/#contact">${chev} Book a call</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" data-nav-toggle>
      <span class="sr-only">Menu</span><span class="bars" aria-hidden="true"><i></i><i></i></span>
    </button>
  </header>
`;
}

const footer = () => `
  <footer class="foot">
    <div class="wrap foot-grid">
      <a class="foot-logo" href="/" aria-label="Edgevyn, home"><img src="/assets/brand/edgevyn-logo.png" width="656" height="142" alt="Edgevyn"></a>
      <p class="foot-line">Scalable, secure software for any business, from MVP to enterprise.<a class="foot-mail" href="mailto:${EMAIL}">${EMAIL}</a><a class="foot-mail" href="tel:${tel}">${PHONE}</a><a class="foot-mail" href="${wa('Hello Edgevyn, I would like to talk about a software build.')}" target="_blank" rel="noopener">WhatsApp</a><span class="foot-city">${CITY}, Tamil Nadu, India</span></p>
      <nav class="foot-col" aria-label="Services">
        <p class="foot-head">Services</p>
        ${SERVICES.map((s) => `<a href="/services/${s.slug}/">${esc(s.short)}</a>`).join("\n        ")}
      </nav>
      <nav class="foot-col" aria-label="Products">
        <p class="foot-head">Products</p>
        ${PRODUCTS.map((p) => `<a href="/products/${p.slug}/">${esc(p.name)}</a>`).join("\n        ")}
        <a href="/about/">About Edgevyn</a>
        <a href="/insights/">Insights</a>
      </nav>
      <p class="foot-small">&copy; <span data-year>2026</span> Edgevyn. ${LEGAL.map((l) => `<a href="/${l.slug}/">${esc(l.nav)}</a>`).join(" ")}</p>
    </div>
  </footer>
  <script src="/pages.js" defer></script>
</body>
</html>
`;

const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([name, href], i) =>
  i === items.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${href}">${esc(name)}</a></li>`).join("")}</ol></nav>`;
const crumbLd = (items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${href}` })) });

const processBlock = () => `
    <section class="p-sec" aria-labelledby="how-title">
      <div class="wrap">
        <h2 id="how-title" class="p-h2">How a build runs</h2>
        <ol class="p-steps">${PROCESS.map(([h, p]) => `<li class="rv"><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("")}</ol>
      </div>
    </section>`;

const ctaBlock = (line) => `
    <section class="p-cta" aria-labelledby="cta-title">
      <div class="wrap p-cta-in">
        <h2 id="cta-title">${esc(line)}</h2>
        <p>A short call about the problem you want solved. We'll suggest the right way to start.</p>
        <div class="p-actions"><a class="block-cta" href="/#contact">Book a call ${chev}</a><a class="p-mail" href="mailto:${EMAIL}">${EMAIL}</a><a class="p-mail" href="tel:${tel}">${PHONE}</a><a class="p-mail" href="${wa('Hello Edgevyn, I would like to talk about a software build.')}" target="_blank" rel="noopener">WhatsApp</a></div>
      </div>
    </section>`;

const productCards = (slugs) => slugs.map((sl) => { const p = prod(sl); return `
          <a class="p-card rv" href="/products/${p.slug}/">
            <img src="/assets/shots/${p.shots[0][0]}" width="1200" height="692" loading="lazy" alt="${esc(p.shots[0][1])}">
            <span class="p-card-body"><b>${esc(p.name)}</b><span>${esc(p.lede)}</span><em>See ${esc(p.name)} ${chev}</em></span>
          </a>`; }).join("");

function servicePage(s) {
  const url = `${SITE}/services/${s.slug}/`;
  const trail = [["Home", "/"], ["Services", "/#services"], [s.h1, `/services/${s.slug}/`]];
  const ld = { "@context": "https://schema.org", "@graph": [ORG, crumbLd(trail),
    { "@type": "Service", name: s.title, serviceType: s.title, description: s.desc, url, provider: { "@id": `${SITE}/#org` }, areaServed: [{ "@type": "City", name: "Coimbatore" }, { "@type": "State", name: "Tamil Nadu" }, { "@type": "Country", name: "India" }] },
    { "@type": "FAQPage", mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] };
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  return head({ title: `${s.seoTitle || s.title} | Edgevyn`, desc: s.desc, url, image: `${SITE}/assets/og/edgevyn.jpg`, imageAlt: "Edgevyn: we build software that runs your business.", ld }) + `
  <main id="main" class="page">
    <section class="p-hero">
      <div class="wrap">
        ${crumbs(trail)}
        <h1 class="p-h1">${esc(s.h1)}</h1>
        <p class="p-lede">${esc(s.lede)}</p>
        <div class="p-actions"><a class="block-cta" href="/#contact">Book a call ${chev}</a><a class="p-link" href="#included">What we build ${chev}</a></div>
      </div>
    </section>

    <section class="p-sec" id="included" aria-labelledby="inc-title">
      <div class="wrap">
        <h2 id="inc-title" class="p-h2">What we build</h2>
        <ul class="p-grid">${s.items.map(([h, p]) => `<li class="rv"><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("")}</ul>
      </div>
    </section>

    <section class="p-sec p-sec-tint" aria-labelledby="tech-title">
      <div class="wrap p-split">
        <h2 id="tech-title" class="p-h2">Technologies</h2>
        <ul class="tags p-tags">${s.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>
    </section>
${s.products.length ? `
    <section class="p-sec" aria-labelledby="built-title">
      <div class="wrap">
        <h2 id="built-title" class="p-h2">Built by us, running today</h2>
        <div class="p-cards">${productCards(s.products)}
        </div>
      </div>
    </section>` : ""}
${processBlock()}

    <section class="p-sec" aria-labelledby="faq-title">
      <div class="wrap p-split">
        <h2 id="faq-title" class="p-h2">Questions</h2>
        <div class="p-faq">${s.faq.map(([q, a]) => `<details class="rv"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
      </div>
    </section>

    <section class="p-sec" aria-labelledby="more-title">
      <div class="wrap">
        <h2 id="more-title" class="p-h2">More of what we build</h2>
        <ul class="p-links">${others.map((o) => `<li><a href="/services/${o.slug}/">${esc(o.short)} ${chev}</a></li>`).join("")}</ul>
      </div>
    </section>
${ctaBlock(`Need ${s.short.toLowerCase()}? Tell us the problem.`)}
  </main>
` + footer();
}

function productPage(p) {
  const url = `${SITE}/products/${p.slug}/`;
  const trail = [["Home", "/"], ["Products", "/#products"], [p.name, `/products/${p.slug}/`]];
  const ld = { "@context": "https://schema.org", "@graph": [ORG, crumbLd(trail),
    { "@type": "SoftwareApplication", name: p.name, description: p.desc, url, sameAs: p.live, applicationCategory: p.schema, operatingSystem: "Web",
      image: `${SITE}/assets/shots/${p.shots[0][0]}`, publisher: { "@id": `${SITE}/#org` } },
    ...(p.faq ? [{ "@type": "FAQPage", mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] : [])] };
  const others = PRODUCTS.filter((o) => o.slug !== p.slug);
  return head({ title: `${p.seoTitle || p.title} | Edgevyn`, desc: p.desc, url, image: `${SITE}/assets/shots/${p.shots[0][0]}`, imageAlt: p.shots[0][1], ld }) + `
  <main id="main" class="page">
    <section class="p-hero p-hero-product">
      <div class="wrap">
        ${crumbs(trail)}
        <p class="p-kicker">${esc(p.category)}</p>
        <h1 class="p-h1">${esc(p.name)}</h1>
        <p class="p-lede">${esc(p.lede)}</p>
        <div class="p-actions"><a class="block-cta" href="${p.live}" target="_blank" rel="noopener">${esc(p.liveLabel)} ${chev}</a><a class="p-link" href="/#contact">Book a call ${chev}</a></div>
      </div>
      <div class="wrap">
        <figure class="p-shot rv"><img src="/assets/shots/${p.shots[0][0]}" width="1200" height="692" alt="${esc(p.shots[0][1])}"></figure>
      </div>
    </section>

    <section class="p-sec" aria-labelledby="feat-title">
      <div class="wrap p-split">
        <h2 id="feat-title" class="p-h2">Features</h2>
        <ul class="p-feats">${p.features.map((f) => `<li class="rv">${esc(f)}</li>`).join("")}</ul>
      </div>
    </section>

${p.details ? `
    <section class="p-sec" aria-labelledby="all-title">
      <div class="wrap p-split">
        <h2 id="all-title" class="p-h2">Everything in ${esc(p.name)}</h2>
        <ul class="p-feats">${p.details.map((f) => `<li class="rv">${esc(f)}</li>`).join("")}</ul>
      </div>
    </section>
` : ""}
    <section class="p-sec p-sec-tint" aria-labelledby="for-title">
      <div class="wrap p-split">
        <h2 id="for-title" class="p-h2">Made for</h2>
        <p class="p-for">${esc(p.for)}</p>
      </div>
    </section>
${p.shots.length > 1 ? `
    <section class="p-sec" aria-labelledby="inside-title">
      <div class="wrap">
        <h2 id="inside-title" class="p-h2">Inside ${esc(p.name)}</h2>
        ${p.shots.slice(1).map(([f, alt]) => `<figure class="p-shot rv"><img src="/assets/shots/${f}" width="1200" height="692" loading="lazy" alt="${esc(alt)}"></figure>`).join("")}
      </div>
    </section>` : ""}

${p.faq ? `
    <section class="p-sec" aria-labelledby="pfaq-title">
      <div class="wrap p-split">
        <h2 id="pfaq-title" class="p-h2">Questions</h2>
        <div class="p-faq">${p.faq.map(([q, a]) => `<details class="rv"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
      </div>
    </section>
` : ""}
${INSIGHTS.some((g) => g.product === p.slug) ? `
    <section class="p-sec" aria-labelledby="guide-title">
      <div class="wrap">
        <h2 id="guide-title" class="p-h2">Guides</h2>
        <ul class="p-links">${INSIGHTS.filter((g) => g.product === p.slug).map((g) => `<li><a href="/insights/${g.slug}/">${esc(g.h1)} ${chev}</a></li>`).join("")}</ul>
      </div>
    </section>
` : ""}
    <section class="p-sec" aria-labelledby="svc-title">
      <div class="wrap">
        <h2 id="svc-title" class="p-h2">Services behind it</h2>
        <ul class="p-links">${p.services.map((sl) => `<li><a href="/services/${sl}/">${esc(svc(sl).h1)} ${chev}</a></li>`).join("")}</ul>
      </div>
    </section>

    <section class="p-sec" aria-labelledby="other-title">
      <div class="wrap">
        <h2 id="other-title" class="p-h2">Our other products</h2>
        <div class="p-cards p-cards-4">${productCards(others.map((o) => o.slug))}
        </div>
      </div>
    </section>
${ctaBlock(`Want something like ${p.name}? Let's talk.`)}
  </main>
` + footer();
}

function aboutPage() {
  const url = `${SITE}/about/`;
  const trail = [["Home", "/"], ["About", "/about/"]];
  const ld = { "@context": "https://schema.org", "@graph": [ORG, crumbLd(trail), { "@type": "AboutPage", name: "About Edgevyn", url, about: { "@id": `${SITE}/#org` } }] };
  return head({ title: ABOUT.title, desc: ABOUT.desc, url, image: `${SITE}/assets/og/edgevyn.jpg`, imageAlt: "Edgevyn: we build software that runs your business.", ld }) + `
  <main id="main" class="page">
    <section class="p-hero">
      <div class="wrap">
        ${crumbs(trail)}
        <h1 class="p-h1">About Edgevyn</h1>
        <p class="p-lede p-lede-xl">${esc(ABOUT.statement)}</p>
      </div>
    </section>

    <section class="p-sec" aria-labelledby="why-title">
      <div class="wrap">
        <h2 id="why-title" class="p-h2">What sets us apart</h2>
        <p class="p-lede" style="margin:0 0 28px">Based in ${CITY}, Tamil Nadu, we build software for businesses across India. Call us on <a href="tel:${tel}">${PHONE}</a> or write to <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
        <ul class="p-grid p-grid-3">${ABOUT.facts.map(([h, p]) => `<li class="rv"><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("")}</ul>
      </div>
    </section>

    <section class="p-sec p-sec-tint" aria-labelledby="svc-title">
      <div class="wrap">
        <h2 id="svc-title" class="p-h2">What we build</h2>
        <ul class="p-links">${SERVICES.map((s) => `<li><a href="/services/${s.slug}/">${esc(s.h1)} ${chev}</a></li>`).join("")}</ul>
      </div>
    </section>

    <section class="p-sec" aria-labelledby="prod-title">
      <div class="wrap">
        <h2 id="prod-title" class="p-h2">Products we built and run</h2>
        <div class="p-cards p-cards-4">${productCards(PRODUCTS.map((p) => p.slug))}
        </div>
      </div>
    </section>
${processBlock()}

    <section class="p-sec" aria-labelledby="ways-title">
      <div class="wrap">
        <h2 id="ways-title" class="p-h2">Ways to work with us</h2>
        <ul class="p-grid p-grid-4">${ABOUT.ways.map(([h, p]) => `<li class="rv"><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("")}</ul>
      </div>
    </section>
${ctaBlock("Let's build yours.")}
  </main>
` + footer();
}

function articlePage(g) {
  const url = `${SITE}/insights/${g.slug}/`;
  const trail = [["Home", "/"], ["Insights", "/insights/"], [g.h1, `/insights/${g.slug}/`]];
  const p = prod(g.product);
  const image = `${SITE}/assets/shots/${p.shots[0][0]}`;
  const ld = { "@context": "https://schema.org", "@graph": [ORG, crumbLd(trail),
    { "@type": "Article", headline: g.h1, description: g.desc, url, mainEntityOfPage: url, image, datePublished: g.published, dateModified: g.updated || g.published,
      author: { "@id": `${SITE}/#org` }, publisher: { "@id": `${SITE}/#org` }, about: { "@type": "SoftwareApplication", name: p.name, url: `${SITE}/products/${p.slug}/` } }] };
  return head({ title: `${g.title} | Edgevyn`, desc: g.desc, url, image, imageAlt: p.shots[0][1], ld }) + `
  <main id="main" class="page">
    <section class="p-hero">
      <div class="wrap">
        ${crumbs(trail)}
        <p class="p-kicker">Guide</p>
        <h1 class="p-h1">${esc(g.h1)}</h1>
        <p class="p-lede">${esc(g.lede)}</p>
        <p class="p-meta">By Edgevyn · <time datetime="${g.published}">${longDate(g.published)}</time></p>
      </div>
    </section>

    <article class="p-sec">
      <div class="wrap p-prose p-article">
        ${g.sections.map(([h, blocks]) => `<h2>${esc(h)}</h2>${blocks.map(block).join("")}`).join("\n        ")}
      </div>
    </article>

    <section class="p-sec p-sec-tint" aria-labelledby="rel-title">
      <div class="wrap">
        <h2 id="rel-title" class="p-h2">Related</h2>
        <ul class="p-links"><li><a href="/products/${p.slug}/">${esc(p.name)} ${chev}</a></li><li><a href="/services/${g.service}/">${esc(svc(g.service).h1)} ${chev}</a></li>${INSIGHTS.filter((o) => o.slug !== g.slug).map((o) => `<li><a href="/insights/${o.slug}/">${esc(o.title)} ${chev}</a></li>`).join("")}</ul>
      </div>
    </section>
${ctaBlock("Want this running in your institution? Let's talk.")}
  </main>
` + footer();
}

function insightsIndex() {
  const url = `${SITE}/insights/`;
  const trail = [["Home", "/"], ["Insights", "/insights/"]];
  const desc = "Practical guides from Edgevyn for schools, colleges and businesses in India choosing and running software: fees, learning platforms, online stores and custom builds.";
  const ld = { "@context": "https://schema.org", "@graph": [ORG, crumbLd(trail),
    { "@type": "CollectionPage", name: "Insights", description: desc, url, publisher: { "@id": `${SITE}/#org` },
      hasPart: INSIGHTS.map((g) => ({ "@type": "Article", headline: g.h1, url: `${SITE}/insights/${g.slug}/`, datePublished: g.published })) }] };
  return head({ title: "Insights: Software Guides for Schools and Businesses | Edgevyn", desc, url, image: `${SITE}/assets/og/edgevyn.jpg`, imageAlt: "Edgevyn: we build software that runs your business.", ld }) + `
  <main id="main" class="page">
    <section class="p-hero">
      <div class="wrap">
        ${crumbs(trail)}
        <h1 class="p-h1">Insights</h1>
        <p class="p-lede">Practical guides from the systems we build and run: for school administrators, college principals and TPOs, and business owners choosing software.</p>
      </div>
    </section>

    <section class="p-sec" aria-labelledby="ins-title">
      <div class="wrap">
        <h2 id="ins-title" class="sr-only">All guides</h2>
        <div class="p-cards">${[...INSIGHTS].sort((a, b) => b.published.localeCompare(a.published)).map((g) => { const p = prod(g.product); return `
          <a class="p-card rv" href="/insights/${g.slug}/">
            <img src="/assets/shots/${p.shots[0][0]}" width="1200" height="692" loading="lazy" alt="${esc(p.shots[0][1])}">
            <span class="p-card-body"><b>${esc(g.h1)}</b><span>${esc(g.desc)}</span><em>Read the guide ${chev}</em></span>
          </a>`; }).join("")}
        </div>
      </div>
    </section>
${ctaBlock("Have a problem software should solve? Tell us.")}
  </main>
` + footer();
}

function legalPage(l) {
  const url = `${SITE}/${l.slug}/`;
  const trail = [["Home", "/"], [l.h1, `/${l.slug}/`]];
  const ld = { "@context": "https://schema.org", "@graph": [ORG, crumbLd(trail),
    { "@type": "WebPage", name: l.h1, description: l.desc, url, publisher: { "@id": `${SITE}/#org` }, dateModified: TODAY }] };
  return head({ title: l.title, desc: l.desc, url, image: `${SITE}/assets/og/edgevyn.jpg`, imageAlt: "Edgevyn: we build software that runs your business.", ld }) + `
  <main id="main" class="page">
    <section class="p-hero">
      <div class="wrap">
        ${crumbs(trail)}
        <h1 class="p-h1">${esc(l.h1)}</h1>
        <p class="p-lede">${esc(l.lede)}</p>
        <p class="p-meta">Last updated ${POLICY_UPDATED}.</p>
      </div>
    </section>

    <section class="p-sec" aria-labelledby="legal-title">
      <div class="wrap p-prose">
        <h2 id="legal-title" class="sr-only">${esc(l.h1)}</h2>
        ${l.sections.map(([h, paras]) => `<h3>${esc(h)}</h3>${paras.map((t) => `<p>${esc(t)}</p>`).join("")}`).join("\n        ")}
        <h3>Contact us</h3>
        <p>Edgevyn, ${esc(CITY)}, Tamil Nadu, India. Email <a href="mailto:${EMAIL}">${EMAIL}</a>, call <a href="tel:${tel}">${PHONE}</a> or message us on <a href="${wa("Hello Edgevyn, I have a question about your " + l.nav.toLowerCase() + " page.")}" target="_blank" rel="noopener">WhatsApp</a>.</p>
      </div>
    </section>
${ctaBlock("Let's build yours.")}
  </main>
` + footer();
}

function notFoundPage() {
  const ld = { "@context": "https://schema.org", "@graph": [ORG] };
  return head({ title: "Page not found | Edgevyn", desc: "That page is not on edgevyn.com. Browse what Edgevyn builds, the products we run, or book a call.", url: `${SITE}/404.html`, image: `${SITE}/assets/og/edgevyn.jpg`, imageAlt: "Edgevyn: we build software that runs your business.", ld }).replace('<link rel="canonical" href="' + SITE + '/404.html">', '<meta name="robots" content="noindex">') + `
  <main id="main" class="page">
    <section class="p-hero">
      <div class="wrap">
        <p class="p-meta">Error 404</p>
        <h1 class="p-h1">That page isn't here.</h1>
        <p class="p-lede">The link may be old or mistyped. Everything we build and run is one step away.</p>
        <div class="p-actions"><a class="block-cta" href="/">Go to the homepage ${chev}</a><a class="p-link" href="/#contact">Book a call ${chev}</a></div>
      </div>
    </section>

    <section class="p-sec" aria-labelledby="nf-svc">
      <div class="wrap">
        <h2 id="nf-svc" class="p-h2">What we build</h2>
        <ul class="p-links">${SERVICES.map((s) => `<li><a href="/services/${s.slug}/">${esc(s.h1)} ${chev}</a></li>`).join("")}</ul>
      </div>
    </section>

    <section class="p-sec p-sec-tint" aria-labelledby="nf-prod">
      <div class="wrap">
        <h2 id="nf-prod" class="p-h2">Products we built and run</h2>
        <ul class="p-links">${PRODUCTS.map((p) => `<li><a href="/products/${p.slug}/">${esc(p.name)} ${chev}</a></li>`).join("")}</ul>
      </div>
    </section>
  </main>
` + footer();
}

const write = (rel, html) => { const f = path.join(process.cwd(), rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
SERVICES.forEach((s) => write(`services/${s.slug}/index.html`, servicePage(s)));
PRODUCTS.forEach((p) => write(`products/${p.slug}/index.html`, productPage(p)));
write("about/index.html", aboutPage());
write("insights/index.html", insightsIndex());
INSIGHTS.forEach((g) => write(`insights/${g.slug}/index.html`, articlePage(g)));
LEGAL.forEach((l) => write(`${l.slug}/index.html`, legalPage(l)));
write("404.html", notFoundPage());

const urls = ["/", "/about/", ...SERVICES.map((s) => `/services/${s.slug}/`), ...PRODUCTS.map((p) => `/products/${p.slug}/`), "/insights/", ...INSIGHTS.map((g) => `/insights/${g.slug}/`), ...LEGAL.map((l) => `/${l.slug}/`)];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${TODAY}</lastmod>\n  </url>`).join("\n")}
</urlset>
`);
console.log(`built ${urls.length - 1} pages and sitemap.xml (${urls.length} URLs)`);
