# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: static HTML, CSS and JavaScript with no build step, opened as a file or hosted on Netlify. Libraries from pinned CDN versions: GSAP 3.12.5 with ScrollTrigger (motion), Lenis 1.1.13 (smooth scroll), Three.js r149 classic build (the hero's WebGL wave field; a classic script so the page also works when opened from disk). Chosen because the deliverable is one marketing page, it must load fast on Indian mobile networks, and the company's other demos already deploy to Netlify, where a static folder deploys as-is.

## Users

Primary: owners and decision makers of Indian businesses and institutes who need software built or a ready product deployed: college and training-institute heads, school principals and administrators, retail and boutique owners, bakery and cafe owners, and founders or managers commissioning a custom web, mobile or AI build. They arrive to judge whether Edgevyn can be trusted with their system, and they want to see real working software, not promises.

## Product Purpose

Edgevyn is a software company that builds scalable, secure, high-performance software for any business, from early-stage MVPs to enterprise-grade systems. The landing page exists to show that range through five live products and to get the visitor to book a guided demo or a call about a custom build. Success: a qualified visitor books a demo or call.

## Positioning

Edgevyn shows its work as live software anyone can open today: five shipped products across education, school administration, cafe planning, fashion retail and bakery commerce, each with a working demo. Most agencies show screenshots and logos; Edgevyn shows running systems built for how Indian businesses actually operate (Tamil and English, UPI and COD, WhatsApp, same-day local delivery).

## Operating Context

Company structure: Edgevyn is the parent company. Gradus Mind is one of its products and brands (the LMS, at gradusmind.com). The site is Edgevyn's; the LMS appears as "Gradus Mind LMS".

Service areas (what Edgevyn builds):
- Web and full-stack: custom web apps and admin dashboards; React, Next.js and Vue.js frontends; Java Spring Boot, Node.js and .NET backends; REST APIs and third-party integrations.
- Enterprise software: ERP, CRM and LMS solutions, multi-tenant SaaS, business process automation, system integrations, legacy modernization.
- E-commerce and websites: online stores; modern, responsive business websites.
- AI and automation: LLM-powered apps, RAG systems, chatbots and virtual assistants, AI agents and multi-agent workflows, automated document processing.
- Mobile apps: Android, iOS and cross-platform apps with their backends and APIs.
- Backend and distributed systems: microservices, high-performance APIs, event-driven and multithreaded processing, caching, authentication and role-based access.
- Cloud, DevOps and data: AWS and Azure, CI/CD, Docker, monitoring and observability; PostgreSQL, MySQL, SQL Server, MongoDB and Redis; data migration and analytics pipelines.
- UI/UX and product design: prototyping, design systems, accessible, user-centred interfaces.
- Quality, security and support: automated unit, integration and end-to-end testing; secure architecture; performance and load testing; maintenance, new features and dedicated long-term teams.

Process: understand the business problem, choose the right technology, engineer for scale and security, deliver software that stays maintainable as the client grows.

Featured products (each with a live demo):
1. Gradus Mind LMS: for colleges, training institutes, coaching centres, corporate academies. Courses, live classes, coding assessments with an in-browser editor and test cases, proctoring, chat, gamification, and branded certificates with public QR verification. Each institute gets its own branded portal (yourinstitute.gradusmind.com) and its own private PostgreSQL database. AI suggests grades; the instructor approves. React on a Java Spring Boot core, behind Cloudflare. Demo: gradusmind.com, lms.gradusmind.com. Pricing on request.
2. School ERP: for schools, built for Tamil Nadu in English and Tamil. Fees (Razorpay, UPI, Tally export, QR receipts), attendance with same-morning parent alerts, stationery, uniforms, transport with live GPS, library, hostel, assets, HR; installable parent and driver apps; SMS, WhatsApp, email and push. Next.js, PostgreSQL. Demo: schoolerpmanagement.netlify.app/login.
3. Cafe Studio: for cafe and restaurant owners, interior designers, F&B consultants. Plan editor with about 80 fittings, live seat count, space per seat, supply cost in rupees and lighting load, then a real-time 3D walkthrough with noon, evening and night lighting. Demo: cafestudiogm.netlify.app (no login).
4. Vastra Boutique: for boutiques, saree and textile shops, fashion retailers. Phone-first storefront, UPI/cards/COD, OTP login, size guides and "notify me", 7-day returns, store-visit booking and blouse stitching, local same-day delivery rules, owner and staff admin panel. Demo: vastra-boutique-demo-a4f40325.netlify.app.
5. The Patisserie: for bakeries, cake shops, home bakers, dessert cafes. Menu with eggless options, hand-piped message preview, a 3D cake designer, wedding enquiries with tasting and fixed quote, same-day and midnight delivery, two kitchens on one site, WhatsApp ordering. Demo: the-patisserie-karur-erode.netlify.app.

## Capabilities and Constraints

- Primary call to action: book a guided demo or a call about a custom build.
- Product demos are linked, never shown with credentials: no demo logins or passwords on the public page; logins are shared after a demo is booked.
- Hosting: GitHub Pages from the main branch of buildhub20-source/edgevyn---landing-page, served at edgevyn.com via CNAME. Not Netlify: only the product demos are on Netlify.
- Booking form: no backend yet. Set data-endpoint on the form (Formspree, Web3Forms or similar) to collect bookings server-side; until then the form hands the booking to WhatsApp, with the visitor's email app as a last resort.
- Open: edgevyn.com has no MX records, so the published address does not receive mail yet. Mail hosting and SPF, DKIM and DMARC still to be set up at the DNS host (nameservers dns1.bigrock.in).
- Open: registered entity name and GSTIN are not decided, so the footer and the legal pages name neither. Institutional buyers will ask for a GST invoice.
- Contact email (supplied by the user 2026-12-06, for publishing on the site): business@edgevyn.com.
- Contact phone (supplied by the user 2026-12-06, for publishing on the site): +91 76393 79929.
- No pricing is published; LMS pricing is on request.
- Security practice evidenced by the products (source document): role-based permissions, audit logs (Gradus Mind LMS) and a full audit trail of every change (School ERP), optional two-step login, OTP login. The company page may name role-based access and audit trails as part of how Edgevyn engineers.

## Brand Commitments

- Company name: Edgevyn. Logo supplied by the user (2026-11-26): an "EV" mark of stacked bars with a blue V, plus a lowercase geometric "edgevyn" wordmark, white and blue on dark navy. Source: assets/brand/logo-source.png; transparent cut-outs: assets/brand/edgevyn-logo.png and edgevyn-mark.png.
- Brand colours from the logo: navy #132532, blue #3B7AD9, white.
- Site theme chosen by the user (2026-11-26, replacing "Ember & Cobalt" because it looked too close to the dark Gradus Mind app): "Light & Cobalt". Near-white ground, cobalt (#2B5FD9) as the only action fill with white text, coral (#FF6B5B) as the warm highlight, navy (#0B1530) for the statement band and footer; logo in navy-and-blue on light, white-and-blue on navy. The 3D look, transitions and effects stay.
- Visual reference pinned by the user: https://monodrift.framer.website/ ("take this site and design"): dark ground, one bright accent, huge uppercase squared display type, split hero with a full-height black-and-white photograph, large full-width work panels, an expandable services list, a scroll-revealed statement, a step timeline and a closing call-to-action block. Follow its structure and energy in Edgevyn's own colours; do not copy its content or assets.
- The landing page must read as a company page first (who Edgevyn is, what it builds, how it works), with the products shown as the company's work, not as the opening.
- Imagery: the user approved real product screenshots plus freely licensed stock photographs (Wikimedia Commons), shown in black and white, with credits in the footer.
- Product names are fixed: Gradus Mind LMS, School ERP, Cafe Studio, Vastra Boutique, The Patisserie.
- Contact person named in source material: Vinoth Murugan.
- Voice in source material: plain, concrete, problem-first ("Most institutes teach on a patchwork of tools"), no hype.

## Evidence on Hand

- Source document: C:\Users\User\Downloads\Gradus_Mind_Our_Products_v2.pdf (Nov 22, 2026).
- Five live demo sites (URLs above) that can be screenshotted for real product imagery.
- Absent, must not be fabricated: client logos, testimonials, case-study results, metrics (users, institutes, schools, revenue), team size, years in business, location, awards, pricing, phone (the user was asked and has not supplied these; the page uses a booking form and the contact email until they do).

## Product Principles

1. Show running software, not claims: every capability on the page points to something a visitor can open.
2. Built for how Indian businesses really work: local languages, local payments, WhatsApp, local delivery.
3. One clear next step: every section leads toward booking a demo or call.
4. Honest and specific: concrete features and named products over adjectives; nothing invented.

## Accessibility & Inclusion

Visitors use phones on variable networks as often as office desktops; the page must stay fast and fully usable at phone width. Target WCAG 2.2 AA contrast and keyboard access, and respect reduced-motion preferences.
