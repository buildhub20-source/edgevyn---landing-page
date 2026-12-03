// Content for the generated service, product and About pages (tools/build-pages.mjs).
// Everything here comes from what the homepage already states about Edgevyn and its products.
// Do not add facts that are not true (cities, years, client names, numbers): leave them out instead.

export const SITE = "https://edgevyn.com";
export const EMAIL = "buildhub20@gmail.com";
export const PHONE = "+91 93603 79929";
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
    slug: "web-development", short: "Web and full-stack",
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
    slug: "erp-crm-lms-development", short: "Enterprise software",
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
    slug: "ecommerce-website-development", short: "E-commerce and websites",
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
    slug: "ai-automation", short: "AI and automation",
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
    slug: "mobile-app-development", short: "Mobile apps",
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
    slug: "backend-development", short: "Backend and distributed systems",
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
    slug: "cloud-devops-data", short: "Cloud, DevOps and data",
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
    slug: "ui-ux-design", short: "UI/UX and product design",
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
    slug: "testing-security-support", short: "Quality, security and support",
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
    slug: "gradus-mind-lms", name: "Gradus Mind LMS", category: "Education", schema: "EducationalApplication",
    live: "https://gradusmind.com", liveLabel: "gradusmind.com",
    title: "Gradus Mind LMS: Learning Platform for Colleges and Academies",
    desc: "Gradus Mind is the learning platform Edgevyn built and runs: courses, live classes, coding tests and certificates employers can verify.",
    lede: "One learning platform for colleges, institutes and corporate academies: courses, live classes, coding tests and certificates employers can verify.",
    shots: [["lms.jpg", "Gradus Mind LMS home page at gradusmind.com."], ["lms-app.jpg", "Gradus Mind LMS admin dashboard: learning health, completion, active learners and a leaderboard."]],
    features: ["Courses and live classes in one place", "Coding tests with automatic grading", "Certificates employers can verify", "Learning health and leaderboards for admins"],
    for: "Colleges, institutes and corporate academies that run courses and assessments.",
    services: ["erp-crm-lms-development", "web-development"]
  },
  {
    slug: "school-erp", name: "School ERP", category: "Schools", schema: "BusinessApplication",
    live: "https://schoolerpmanagement.netlify.app/login", liveLabel: "Open the demo",
    title: "School ERP: Fees, Attendance, Transport and Stock in One System",
    desc: "Edgevyn's School ERP handles fees, attendance, transport, stock and purchasing, with reorder alerts and parent and driver apps in English and Tamil.",
    lede: "Fees, attendance, transport, stock and purchasing from one system, with reorder alerts and parent and driver apps in English and Tamil.",
    shots: [["erp-app.jpg", "School ERP inventory and procurement dashboard: vendors, open requests, stock value, reorder alerts and the purchase pipeline."]],
    features: ["Fee collection and attendance", "Stock, vendors and purchase approvals", "Reorder alerts before stock runs out", "Parent and driver apps in English and Tamil"],
    for: "Schools that want one system instead of registers, spreadsheets and chat groups.",
    services: ["erp-crm-lms-development", "mobile-app-development"]
  },
  {
    slug: "cafe-studio", name: "Cafe Studio", category: "Food and hospitality", schema: "DesignApplication",
    live: "https://cafestudiogm.netlify.app", liveLabel: "Open Cafe Studio",
    title: "Cafe Studio: Plan Your Cafe Floor in 2D and 3D",
    desc: "Cafe Studio by Edgevyn: place real fittings on a measured plan, watch seats, area and cost update live, then walk through the cafe in 3D.",
    lede: "Plan a cafe before you build it: place real fittings, watch seats and cost update live, then walk through it in 3D.",
    shots: [["cafe.jpg", "Cafe Studio floor plan with fittings, seating and live area, cover and cost numbers."]],
    features: ["Place real fittings on a measured plan", "Seats, area and supply cost update live", "Lighting and clearance checks", "Walk through the finished cafe in 3D"],
    for: "Cafe owners and designers planning a new space or a refit.",
    services: ["web-development", "ui-ux-design"]
  },
  {
    slug: "vastra-boutique", name: "Vastra Boutique", category: "Retail", schema: "ShoppingApplication",
    live: "https://vastra-boutique-demo-a4f40325.netlify.app", liveLabel: "Open the store",
    title: "Vastra Boutique: Phone-first Online Store for Boutiques",
    desc: "Vastra Boutique is a phone-first online store by Edgevyn for boutiques and saree shops, with UPI and COD, store-visit booking and same-day delivery.",
    lede: "A phone-first store for boutiques and saree shops, with UPI and COD, size alerts, store-visit booking and same-day local delivery.",
    shots: [["vastra.jpg", "Vastra Boutique online store home page with featured collections."]],
    features: ["UPI, cards and cash on delivery", "Size alerts and easy exchange", "Book a store visit online", "Same-day delivery in town"],
    for: "Boutiques, saree shops and clothing stores selling online and in person.",
    services: ["ecommerce-website-development", "mobile-app-development"]
  },
  {
    slug: "the-patisserie", name: "The Patisserie", category: "Bakeries", schema: "ShoppingApplication",
    live: "https://the-patisserie-karur-erode.netlify.app", liveLabel: "Open the shop",
    title: "The Patisserie: Online Cake Shop with a 3D Cake Designer",
    desc: "The Patisserie is an online cake shop built by Edgevyn: two kitchens on one site, eggless options, a 3D cake designer and wedding enquiries.",
    lede: "An online cake shop with two kitchens on one site, eggless options, a 3D cake designer and wedding enquiries.",
    shots: [["patisserie.jpg", "The Patisserie online cake shop home page."]],
    features: ["Two kitchens on one site", "Eggless options on every cake", "A 3D cake designer", "Orders on WhatsApp and wedding enquiries"],
    for: "Bakeries and cake shops taking orders online.",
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
