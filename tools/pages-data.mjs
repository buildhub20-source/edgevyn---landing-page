// Content for the generated service, product and About pages (tools/build-pages.mjs).
// Everything here comes from what the homepage already states about Edgevyn and its products.
// Do not add facts that are not true (cities, years, client names, numbers): leave them out instead.

export const SITE = "https://edgevyn.com";
export const EMAIL = "business@edgevyn.com";
export const PHONE = "+91 76393 79929";
export const WHATSAPP = "917639379929"; // wa.me number: country code + number, digits only
export const CITY = "Coimbatore";

export const PROCESS = [
  ["Understand", "We learn how the work runs today, on paper, in spreadsheets or in chat groups, before we write any code."],
  ["Choose", "The right technology for the job: the frontend, backend, database and cloud that fit your scale and budget."],
  ["Engineer", "Built for scale and security: role-based access, audit trails, automated tests from unit to end-to-end, and load testing."],
  ["Deliver and support", "Launched and kept maintainable as you grow, with maintenance, new features and a dedicated long-term team when you need one."]
];

const FAQ_STACK = ["Which technology will you use?", "The one that fits your scale and budget. We choose the frontend, backend, database and cloud while planning, before any code is written."];
const FAQ_SUPPORT = ["Do you support the software after launch?", "Yes. We offer maintenance, security updates and new features, or a dedicated long-term team that stays with your product."];
const FAQ_START = ["How do we start?", "Book a short call and tell us the problem. We'll suggest the right way to begin: an MVP sprint, a fixed-scope project, a dedicated team or ongoing support."];

export const SERVICES = [
  {
    slug: "web-development", seoTitle: "Web Application Development Company in Coimbatore", short: "Web and full-stack",
    title: "Web Application Development", h1: "Web application development",
    desc: "Custom web apps and admin dashboards built with React, Next.js, Vue.js, Spring Boot, Node.js and .NET by Edgevyn, from first MVP to enterprise scale.",
    lede: "Custom web apps and admin dashboards with React, Next.js and Vue.js on the front, Java Spring Boot, Node.js and .NET behind them, and REST APIs and third-party integrations in between.",
    items: [
      ["Custom web applications", "Business tools built around how your team actually works, not a template bent to fit."],
      ["Admin dashboards", "One place to see orders, stock, payments and people, with role-based access for each team."],
      ["REST APIs", "Clean, documented APIs that your apps, partners and integrations can rely on."],
      ["Third-party integrations", "Payments, SMS, WhatsApp alerts, email and the other services your business already uses."],
      ["Installable web apps", "Web apps that install on a phone like an app, with no app-store download."],
      ["Modernizing old systems", "Replacing ageing software step by step, without stopping the work that depends on it."]
    ],
    tags: ["React", "Next.js", "Vue.js", "Spring Boot", "Node.js", ".NET"],
    products: ["cafe-studio", "gradus-mind-lms"],
    faq: [["Can you take over or rebuild an existing web app?", "Yes. We first learn how the current system and your team work, then either extend it or plan a staged rebuild so nothing stops while it changes."], FAQ_STACK, FAQ_SUPPORT]
  },
  {
    slug: "erp-crm-lms-development", seoTitle: "ERP, CRM and LMS Development in Coimbatore, India", short: "Enterprise software",
    title: "ERP, CRM and LMS Development", h1: "ERP, CRM and LMS development",
    desc: "Edgevyn builds ERP, CRM and LMS platforms, multi-tenant SaaS and business automation, so one system replaces registers and spreadsheets.",
    lede: "ERP, CRM and LMS solutions, multi-tenant SaaS, business process automation, system integrations and legacy modernization, so one system replaces the registers and spreadsheets.",
    items: [
      ["ERP systems", "Fees, attendance, transport, stock and purchasing in one system, with approvals and reorder alerts."],
      ["CRM", "Leads, customers and follow-ups in one shared place instead of personal notebooks and chats."],
      ["LMS platforms", "Courses, live classes, coding tests and certificates employers can verify."],
      ["Multi-tenant SaaS", "One platform that serves many organizations, each with its own data and settings."],
      ["Process automation", "Approvals, reminders and reports that run on their own instead of by hand."],
      ["Integrations and legacy modernization", "Connecting the tools you keep and replacing the ones holding you back."]
    ],
    tags: ["ERP", "CRM", "LMS", "Multi-tenant SaaS", "Automation"],
    products: ["school-erp", "gradus-mind-lms"],
    faq: [["Can it replace our spreadsheets and registers?", "Yes, that is usually where we start. We map how the work runs today, on paper, in spreadsheets or in chat groups, then build one system that replaces them."], FAQ_STACK, FAQ_SUPPORT]
  },
  {
    slug: "ecommerce-website-development", seoTitle: "E-commerce Website Development in Coimbatore", short: "E-commerce and websites",
    title: "E-commerce and Website Development", h1: "E-commerce and website development",
    desc: "Phone-first online stores with UPI, cards and cash on delivery, order tracking and local delivery, plus fast business websites, built by Edgevyn.",
    lede: "Online stores built for smooth buying and growth, and modern, responsive business websites that work on the phone first.",
    items: [
      ["Online stores", "Phone-first storefronts with categories, search, wishlists and a quick checkout."],
      ["UPI, cards and cash on delivery", "The ways your customers already like to pay."],
      ["Order tracking and delivery", "Order status for customers, and same-day local delivery rules where you need them."],
      ["Store-visit booking", "Let customers book a time to visit your shop in person."],
      ["Business websites", "Fast, responsive sites that explain what you do and bring in enquiries."],
      ["Built for search", "Clean structure, fast pages and the tags search engines need to find you."]
    ],
    tags: ["Storefronts", "UPI and COD", "Order tracking", "Business sites"],
    products: ["vastra-boutique", "the-patisserie"],
    faq: [["Can customers pay with UPI and cash on delivery?", "Yes. Our stores support UPI, cards and cash on delivery, as Vastra Boutique does."], FAQ_SUPPORT, FAQ_START]
  },
  {
    slug: "ai-automation", seoTitle: "AI Development in Coimbatore: Chatbots, RAG, Agents", short: "AI and automation",
    title: "AI and Automation Solutions", h1: "AI and automation solutions",
    desc: "LLM-powered apps, RAG systems, chatbots, AI agents and document processing from Edgevyn. AI that assists while people stay in control.",
    lede: "LLM-powered apps, RAG systems, chatbots and virtual assistants, AI agents and multi-agent workflows, and automated document processing. AI that assists; people stay in control of the decisions.",
    items: [
      ["LLM-powered apps", "Features that read, write and summarise inside the software your team already uses."],
      ["RAG systems", "Answers grounded in your own documents and records, with the sources shown."],
      ["Chatbots and virtual assistants", "Help for customers and staff that answers the common questions any time of day."],
      ["AI agents and workflows", "Multi-step tasks handled by agents, with a person approving what matters."],
      ["Document processing", "Invoices, forms and records read and filed automatically."],
      ["Human in control", "Every AI feature is designed so people review and decide."]
    ],
    tags: ["LLM apps", "RAG", "Chatbots", "AI agents", "Document processing"],
    products: [],
    faq: [["Will the AI make decisions on its own?", "No. We build AI that assists; people stay in control of the decisions, with the sources behind each answer shown."], FAQ_STACK, FAQ_START]
  },
  {
    slug: "mobile-app-development", seoTitle: "Mobile App Development Company in Coimbatore", short: "Mobile apps",
    title: "Mobile App Development", h1: "Mobile app development",
    desc: "Android, iOS and cross-platform apps with their backends and APIs, plus installable web apps that need no app store, built by Edgevyn.",
    lede: "Android, iOS and cross-platform apps with their backends and APIs, including installable web apps that need no app-store download.",
    items: [
      ["Android apps", "Native apps for the phones most of your customers and staff carry."],
      ["iOS apps", "Apps for iPhone and iPad, held to Apple's guidelines."],
      ["Cross-platform apps", "One codebase for Android and iOS when it saves time and money."],
      ["Installable web apps", "Apps that install from a link, with no app-store download."],
      ["Backends and APIs", "The server side your app talks to, secured and ready to scale."],
      ["Apps for every role", "Separate apps for parents, drivers, staff or customers, all on one system."]
    ],
    tags: ["Android", "iOS", "Cross-platform", "PWA"],
    products: ["school-erp", "vastra-boutique"],
    faq: [["Do we need an app-store app?", "Not always. An installable web app works on any phone without an app-store download. We recommend native or cross-platform apps only when you need them."], FAQ_STACK, FAQ_SUPPORT]
  },
  {
    slug: "backend-development", seoTitle: "Backend and Microservices Development in India", short: "Backend and distributed systems",
    title: "Backend and Distributed Systems Development", h1: "Backend and distributed systems",
    desc: "Microservices, high-performance APIs, event-driven processing, caching, authentication and role-based access, engineered by Edgevyn.",
    lede: "Microservices, high-performance APIs, event-driven and multithreaded processing, caching, authentication and role-based access.",
    items: [
      ["Microservices", "Systems split into services that can grow and be deployed on their own."],
      ["High-performance APIs", "APIs that stay quick as usage grows."],
      ["Event-driven processing", "Work that flows between services through events, so nothing waits in line."],
      ["Multithreaded processing", "Heavy jobs run in parallel instead of one at a time."],
      ["Caching", "Frequently used data served instantly instead of recalculated."],
      ["Authentication and roles", "Sign-in, permissions and audit trails done properly."]
    ],
    tags: ["Microservices", "Event-driven", "Caching", "Auth and roles"],
    products: [],
    faq: [["Can you make a slow system faster?", "Yes. Performance and load testing show where the time goes; caching, query tuning and event-driven processing usually follow."], FAQ_STACK, FAQ_SUPPORT]
  },
  {
    slug: "cloud-devops-data", seoTitle: "Cloud, DevOps and Data Engineering Services in India", short: "Cloud, DevOps and data",
    title: "Cloud, DevOps and Data Services", h1: "Cloud, DevOps and data",
    desc: "AWS and Azure, CI/CD, Docker, monitoring, PostgreSQL, MySQL, SQL Server, MongoDB and Redis, data migration and analytics pipelines by Edgevyn.",
    lede: "AWS and Azure, CI/CD, Docker, monitoring and observability; PostgreSQL, MySQL, SQL Server, MongoDB and Redis; data migration and analytics pipelines.",
    items: [
      ["AWS and Azure", "Cloud setups sized for your traffic and budget."],
      ["CI/CD", "Every change tested and deployed automatically."],
      ["Docker", "Applications packaged to run the same everywhere."],
      ["Monitoring and observability", "Problems seen and fixed before customers notice."],
      ["Databases", "PostgreSQL, MySQL, SQL Server, MongoDB and Redis, designed and tuned."],
      ["Data migration and analytics", "Moving data out of old systems, and pipelines that turn it into reports."]
    ],
    tags: ["AWS", "Azure", "Docker", "CI/CD", "PostgreSQL", "MongoDB", "Redis"],
    products: [],
    faq: [["Can you move our data from an old system?", "Yes. Data migration is part of our cloud and data work: we move it, check it, and keep the old system running until the new one is proven."], FAQ_SUPPORT, FAQ_START]
  },
  {
    slug: "ui-ux-design", seoTitle: "UI/UX Design Company in Coimbatore", short: "UI/UX and product design",
    title: "UI/UX and Product Design", h1: "UI/UX and product design",
    desc: "Prototyping, design systems and accessible, user-centred interfaces from Edgevyn, designed with the people who will use them every day.",
    lede: "Prototyping, design systems and accessible, user-centred interfaces, designed with the people who will use them every day.",
    items: [
      ["Prototyping", "A clickable prototype before any code, so ideas get tested early."],
      ["Design systems", "Shared components that keep every screen consistent and quick to build."],
      ["Accessible interfaces", "Readable, keyboard-friendly screens that work for everyone."],
      ["User-centred design", "Designed with the people who will use the software every day."],
      ["Phone-first layouts", "Screens that work on the phone first, then scale up."],
      ["Product design", "From the first idea to a product people understand at a glance."]
    ],
    tags: ["Prototyping", "Design systems", "Accessibility"],
    products: ["the-patisserie", "cafe-studio"],
    faq: [["Can you design before we commit to building?", "Yes. A clickable prototype comes before any code, so you can try the idea with real users first."], FAQ_SUPPORT, FAQ_START]
  },
  {
    slug: "testing-security-support", seoTitle: "Software Testing and Support Services in Coimbatore", short: "Quality, security and support",
    title: "Software Testing, Security and Support", h1: "Software testing, security and support",
    desc: "Automated unit, integration and end-to-end testing, load testing, secure architecture, maintenance and dedicated long-term teams from Edgevyn.",
    lede: "Automated unit, integration and end-to-end testing, secure architecture, performance and load testing, then maintenance, new features and dedicated long-term teams.",
    items: [
      ["Automated testing", "Unit, integration and end-to-end tests that run on every change."],
      ["Performance and load testing", "Proof the system holds up before real traffic arrives."],
      ["Secure architecture", "Role-based access, audit trails and security reviews built in."],
      ["Maintenance", "Monitoring, quick fixes, and security and dependency updates."],
      ["New features", "Improvements added as your business grows."],
      ["Dedicated long-term teams", "Developers, testers and a designer who know your system."]
    ],
    tags: ["Automated tests", "Load testing", "Secure architecture", "Maintenance"],
    products: [],
    faq: [["Do you support systems someone else built?", "Yes. Maintenance and support covers systems that are already live, built by us or by someone else."], ["Can you test software we already have?", "Yes. We can add automated tests, load testing and a security review to an existing system."], FAQ_START]
  }
];

export const PRODUCTS = [
  {
    slug: "gradus-mind-lms", seoTitle: "Gradus Mind: LMS for Colleges and Institutes in India", name: "Gradus Mind LMS", category: "Education", schema: "EducationalApplication",
    live: "https://gradusmind.com", liveLabel: "gradusmind.com",
    title: "Gradus Mind LMS: Learning Platform for Colleges and Academies",
    desc: "Gradus Mind is the learning platform Edgevyn built and runs: courses, live classes, coding tests and certificates employers can verify.",
    lede: "One learning platform for colleges, institutes and corporate academies: courses, live classes, coding tests and certificates employers can verify.",
    shots: [["lms.jpg", "Gradus Mind LMS home page at gradusmind.com."], ["lms-app.jpg", "Gradus Mind LMS admin dashboard: learning health, completion, active learners and a leaderboard."]],
    features: ["Courses and live classes in one place", "Coding tests with automatic grading", "Certificates employers can verify", "Learning health and leaderboards for admins"],
    for: "Colleges, institutes and corporate academies that run courses and assessments.",
    details: ["Each institute gets its own branded portal at yourinstitute.gradusmind.com", "A private PostgreSQL database for every institute", "Coding assessments with an in-browser editor and test cases", "Proctored exams", "AI grading suggestions that the instructor approves", "Branded certificates with public QR verification", "Live classes, chat and gamification"],
    faq: [["Does each institute get its own portal?", "Yes. Every institute gets its own branded address, like yourinstitute.gradusmind.com, and its own private database."], ["Can it run coding exams?", "Yes. Learners write code in the browser and it is checked against test cases, with proctoring for exams."], ["Does the AI decide the grades?", "No. The AI suggests a grade with reasons, and the instructor approves or changes it."], ["Can employers check a certificate?", "Yes. Every certificate carries a QR code and an ID that anyone can verify online."]],
    services: ["erp-crm-lms-development", "web-development"]
  },
  {
    slug: "school-erp", seoTitle: "School ERP Software for Tamil Nadu Schools", name: "School ERP", category: "Schools", schema: "BusinessApplication",
    live: "https://schoolerpmanagement.netlify.app/login", liveLabel: "Open the demo",
    title: "School ERP: Fees, Attendance, Transport and Stock in One System",
    desc: "Edgevyn's School ERP handles fees, attendance, transport, stock and purchasing, with reorder alerts and parent and driver apps in English and Tamil.",
    lede: "Fees, attendance, transport, stock and purchasing from one system, with reorder alerts and parent and driver apps in English and Tamil.",
    shots: [["erp-app.jpg", "School ERP inventory and procurement dashboard: vendors, open requests, stock value, reorder alerts and the purchase pipeline."]],
    features: ["Fee collection and attendance", "Stock, vendors and purchase approvals", "Reorder alerts before stock runs out", "Parent and driver apps in English and Tamil"],
    for: "Schools that want one system instead of registers, spreadsheets and chat groups.",
    details: ["English and Tamil throughout", "Fee collection with Razorpay and UPI, QR receipts and Tally export", "Attendance with same-morning alerts to parents", "Transport with live GPS tracking and a driver app", "Library, hostel, assets and HR", "Stationery, uniforms, stock, vendors and purchase approvals", "Installable parent and driver apps, with SMS, WhatsApp, email and push alerts"],
    faq: [["Does the School ERP work in Tamil?", "Yes. It was built for Tamil Nadu schools and works in English and Tamil, including the parent and driver apps."], ["Can parents pay fees online?", "Yes. Fees can be paid through Razorpay and UPI, receipts carry a QR code, and fee data exports to Tally."], ["Are parents told when a child is absent?", "Yes. Parents get an alert the same morning by SMS, WhatsApp, email or app notification."], ["Can we track school buses?", "Yes. Transport has live GPS tracking, with a driver app and a parent app."]],
    services: ["erp-crm-lms-development", "mobile-app-development"]
  },
  {
    slug: "cafe-studio", seoTitle: "Cafe Studio: Cafe Floor Planner with 3D Walkthrough", name: "Cafe Studio", category: "Food and hospitality", schema: "DesignApplication",
    live: "https://cafestudiogm.netlify.app", liveLabel: "Open Cafe Studio",
    title: "Cafe Studio: Plan Your Cafe Floor in 2D and 3D",
    desc: "Cafe Studio by Edgevyn: place real fittings on a measured plan, watch seats, area and cost update live, then walk through the cafe in 3D.",
    lede: "Plan a cafe before you build it: place real fittings, watch seats and cost update live, then walk through it in 3D.",
    shots: [["cafe.jpg", "Cafe Studio floor plan with fittings, seating and live area, cover and cost numbers."]],
    features: ["Place real fittings on a measured plan", "Seats, area and supply cost update live", "Lighting and clearance checks", "Walk through the finished cafe in 3D"],
    for: "Cafe owners and designers planning a new space or a refit.",
    details: ["About 80 real fittings to place on a measured plan", "Live seat count and space per seat", "Supply cost in rupees as you plan", "Lighting load and clearance checks", "A real-time 3D walkthrough with noon, evening and night lighting", "Opens in the browser with no login"],
    faq: [["Who is Cafe Studio for?", "Cafe and restaurant owners, interior designers and F&B consultants planning a new space or a refit."], ["What does it calculate?", "Seat count, space per seat, supply cost in rupees and lighting load, all updated as you place fittings."], ["Do I need an account?", "No. Cafe Studio opens in the browser with no login."]],
    services: ["web-development", "ui-ux-design"]
  },
  {
    slug: "vastra-boutique", seoTitle: "Vastra: Online Store for Boutiques and Saree Shops", name: "Vastra Boutique", category: "Retail", schema: "ShoppingApplication",
    live: "https://vastra-boutique-demo-a4f40325.netlify.app", liveLabel: "Open the store",
    title: "Vastra Boutique: Phone-first Online Store for Boutiques",
    desc: "Vastra Boutique is a phone-first online store by Edgevyn for boutiques and saree shops, with UPI and COD, store-visit booking and same-day delivery.",
    lede: "A phone-first store for boutiques and saree shops, with UPI and COD, size alerts, store-visit booking and same-day local delivery.",
    shots: [["vastra.jpg", "Vastra Boutique online store home page with featured collections."]],
    features: ["UPI, cards and cash on delivery", "Size alerts and easy exchange", "Book a store visit online", "Same-day delivery in town"],
    for: "Boutiques, saree shops and clothing stores selling online and in person.",
    details: ["Phone-first storefront", "UPI, cards and cash on delivery", "OTP login, with no password to remember", "Size guides and notify-me alerts", "7-day returns", "Store-visit booking and blouse stitching orders", "Same-day local delivery rules", "Admin panel for the owner and staff"],
    faq: [["Can customers pay with UPI and cash on delivery?", "Yes. The store takes UPI, cards and cash on delivery."], ["Can customers book a visit to the shop?", "Yes. Customers can book a store visit and place blouse stitching orders online."], ["Can we get a store like this for our shop?", "Yes. Edgevyn builds online stores for boutiques and clothing shops. Book a call and tell us how your shop sells today."]],
    services: ["ecommerce-website-development", "mobile-app-development"]
  },
  {
    slug: "the-patisserie", seoTitle: "The Patisserie: Bakery Website with 3D Cake Designer", name: "The Patisserie", category: "Bakeries", schema: "ShoppingApplication",
    live: "https://the-patisserie-karur-erode.netlify.app", liveLabel: "Open the shop",
    title: "The Patisserie: Online Cake Shop with a 3D Cake Designer",
    desc: "The Patisserie is an online cake shop built by Edgevyn: two kitchens on one site, eggless options, a 3D cake designer and wedding enquiries.",
    lede: "An online cake shop with two kitchens on one site, eggless options, a 3D cake designer and wedding enquiries.",
    shots: [["patisserie.jpg", "The Patisserie online cake shop home page."]],
    features: ["Two kitchens on one site", "Eggless options on every cake", "A 3D cake designer", "Orders on WhatsApp and wedding enquiries"],
    for: "Bakeries and cake shops taking orders online.",
    details: ["Menu with eggless options", "Hand-piped message preview on the cake", "A 3D cake designer", "Wedding enquiries with tasting and a fixed quote", "Same-day and midnight delivery", "Two kitchens on one site", "Ordering on WhatsApp"],
    faq: [["Can customers design their own cake?", "Yes. A 3D cake designer lets customers build the cake and preview the piped message before ordering."], ["Can one site serve two kitchens?", "Yes. The Patisserie runs two kitchens on one site, each with its own delivery area."], ["Can we get a cake shop website like this?", "Yes. Edgevyn builds online shops for bakeries and cake shops. Book a call and tell us how you take orders today."]],
    services: ["ecommerce-website-development", "ui-ux-design"]
  }
];

export const ABOUT = {
  title: "About Edgevyn: A Software Company Building Systems That Run",
  desc: "Edgevyn is a software company building scalable, secure software for any business, from early-stage MVPs to enterprise systems, with five products live.",
  statement: "Edgevyn is a software company. We build scalable, secure, high-performance software for any business, from early-stage MVPs to large enterprise systems. We start with the business problem, choose the right technology, engineer for scale and security, and stay on so the software stays maintainable as you grow.",
  facts: [
    ["End to end", "From the first conversation to long-term maintenance: design, build, testing, launch and support."],
    ["We run our own products", "An LMS, a school ERP and three commerce and planning apps are live today. We build for clients the way we build for ourselves."],
    ["Built for how India works", "English and Tamil, UPI and cash on delivery, WhatsApp and SMS alerts, same-day local delivery rules: built in, not bolted on."]
  ],
  ways: [
    ["MVP sprint", "From an idea to a first version real users can try."],
    ["Fixed-scope project", "A defined system, a defined plan."],
    ["Dedicated team", "Engineers who stay with your product."],
    ["Maintenance and support", "Keep it running as you grow."]
  ]
};

// Privacy and terms pages. Written from what the site actually does: one booking form,
// no accounts, no tracking, no cookies set by this site. Review before relying on it as
// a legal notice, and add the registered entity name and GSTIN once those are decided.
export const LEGAL = [
  {
    slug: "privacy",
    nav: "Privacy",
    title: "Privacy Policy | Edgevyn",
    h1: "Privacy policy",
    desc: "How Edgevyn handles the details you send through the booking form on edgevyn.com: what we collect, why, how long we keep it and how to have it deleted.",
    lede: "This page explains what happens to the details you send us through this site. It covers edgevyn.com only, not the product demos linked from it, which are separate applications.",
    sections: [
      ["What we collect", [
        "The booking form asks for your name, your business or institute, a phone number, and optionally an email address, what you are interested in, and anything you want to tell us. Nothing else is collected and there is no account to create.",
        "We do not use cookies to track you, and this site runs no analytics or advertising scripts. Fonts and animation libraries load from Google Fonts, cdnjs and jsDelivr, so those providers see your IP address and browser when the page loads, as they would on any site that uses them."
      ]],
      ["Why we use it", [
        "Only to answer you: to call or write back about the build or demo you asked about, and to carry on that conversation. We do not sell it, rent it, or share it for anyone else's marketing.",
        "We will not add you to a mailing list from a booking enquiry."
      ]],
      ["Who can see it", [
        "The people at Edgevyn working on your enquiry. The form delivers to our own email and WhatsApp, so the providers carrying those messages handle them in transit as part of running their service.",
        "We share details with no one else unless the law requires it, or unless you ask us to."
      ]],
      ["How long we keep it", [
        "Enquiries that do not become projects: up to 24 months, then deleted. If you become a client, we keep what the work and our tax and accounting obligations require.",
        "Ask us to delete your enquiry sooner and we will."
      ]],
      ["Your rights", [
        "Under India's Digital Personal Data Protection Act, 2023 you can ask what we hold about you, have it corrected, have it erased, and withdraw consent you gave us.",
        "Write to the address below and we will act on it. If we cannot, we will tell you why."
      ]],
      ["Children", [
        "This site is aimed at businesses and institutions, not children, and we do not knowingly collect a child's details through it."
      ]],
      ["Changes", [
        "If this policy changes we will replace this page and change the date below. There is no archive of earlier versions."
      ]]
    ]
  },
  {
    slug: "terms",
    nav: "Terms",
    title: "Terms of Use | Edgevyn",
    h1: "Terms of use",
    desc: "The terms for using edgevyn.com: what the site is, what the product demos are, and what is and is not a commitment from Edgevyn.",
    lede: "These terms cover this website. The work we do for a client is governed by the proposal and agreement signed for that project, not by this page.",
    sections: [
      ["What this site is", [
        "A description of what Edgevyn builds and of software we have built and run. You may read it, link to it and quote it with attribution.",
        "Nothing here is an offer, a quotation or a commitment to a price, a timeline or a result. Scope, cost and dates are agreed in writing for each project."
      ]],
      ["The product demos", [
        "Gradus Mind LMS, School ERP, Cafe Studio, Vastra Boutique and The Patisserie are software we built. The links go to live or demo deployments, some of which are separate sites with their own terms.",
        "Demo deployments are for evaluation. Do not put real personal data, real customer records or anything confidential into one. We may change or take down a demo at any time, and we do not guarantee that data entered into a demo is kept or kept private."
      ]],
      ["Using the site fairly", [
        "Do not try to break into it, overload it, scrape it wholesale, or use the booking form to send spam, malware or anything unlawful.",
        "Do not copy the site's design, text, logo or brand as your own. The Edgevyn name and logo are ours; the photographs credited in the footer belong to their photographers and are used under their licences."
      ]],
      ["Accuracy and availability", [
        "We keep this site accurate, but it describes work in progress and may fall out of date. It is provided as it stands, with no warranty, and it may be unavailable at times.",
        "Links to other sites, including the demos, are not endorsements of those sites and we are not responsible for what they contain."
      ]],
      ["Liability", [
        "To the extent the law allows, Edgevyn is not liable for loss arising from your use of, or reliance on, this website. Nothing here limits liability that cannot lawfully be limited."
      ]],
      ["Governing law", [
        "These terms are governed by the laws of India, and the courts at Coimbatore, Tamil Nadu have jurisdiction over any dispute about this website."
      ]]
    ]
  }
];
