// Inner-page content. Plain data only. Migrated from the live pages: no fact is dropped.
// Hero titles render as: {before} <accent>{accent}</accent> {after}  (after is optional).
// `products` entries with a slug link to /products/<slug>; entries with slug null are plain labels.

const SLUG = {
  bms120: "72v-120a-smart-bms",
  bms200: "72v-200a-premium-bms",
  ess: "48v-ess-smart-bms",
  btu: "battery-telematics-unit",
  dc: "dc-fast-chargers",
  ems: "ems-controller",
};

/* ---------------------------------------------------------------- Products */

export const productsPage = {
  hero: {
    eyebrow: "Our Products",
    title: { before: "Smart Energy Electronics for a", accent: "Sustainable Future" },
    text: "From battery intelligence to power conversion and energy management, complete electronics solutions designed for the Indian electrification ecosystem.",
  },
  allLabel: "All",
  cardCta: "View Details",
  cta: {
    title: "Need a custom configuration?",
    text: "OEM partners can request custom BMS configurations, protocol integrations, form factors and white-label development.",
    primary: { label: "Discuss Your Requirements", href: "/contact" },
    secondary: { label: "See Custom Solutions", href: "/solutions#custom" },
  },
};

/* --------------------------------------------------------------- Solutions */

export const solutionsPage = {
  hero: {
    eyebrow: "Solutions",
    title: { before: "Engineered Solutions for Every", accent: "Electrification", after: "Challenge" },
    text: "From concept to deployment: complete energy electronics solutions tailored to your industry, scale and technical requirements.",
  },
  itemCta: { label: "Discuss This Solution", href: "/contact" },
  items: [
    {
      id: "ev-battery",
      iconName: "Battery",
      title: "EV Battery Solutions",
      text: "Complete BMS ecosystem for 2W, 3W and 4W electric vehicle manufacturers. From cell-level monitoring to vehicle-level integration, smart battery management designed for Indian EV production.",
      highlights: [
        "Active balancing, SOC/SOH estimation and multi-layer protection on every pack",
        "CAN and BLE for vehicle integration and mobile diagnostics",
        "OEM Integration Kit with hardware and software support on the 72V 200A Premium BMS",
      ],
      products: [
        { label: "72V 120A Smart BMS", slug: SLUG.bms120 },
        { label: "72V 200A Premium BMS", slug: SLUG.bms200 },
        { label: "Battery Telematics Unit", slug: SLUG.btu },
      ],
      useCases: ["Electric Rickshaws", "Electric Scooters", "Light Commercial Vehicles", "Electric Buses"],
    },
    {
      id: "fleet-management",
      iconName: "Truck",
      title: "Fleet Management",
      text: "End-to-end fleet battery intelligence combining telematics hardware, cloud analytics and predictive maintenance to reduce total cost of ownership and maximize fleet uptime.",
      highlights: [
        "GPS, 4G and cell-level battery diagnostics in one unit",
        "Anomaly detection and SOC/SOH tracking on a web dashboard",
        "REST APIs for fleet-management and ERP integration",
      ],
      products: [
        { label: "Battery Telematics Unit", slug: SLUG.btu },
        { label: "Cloud Dashboard", slug: null },
        { label: "Fleet APIs", slug: null },
      ],
      useCases: ["Last-mile Delivery", "Ride-sharing Fleets", "Public Transport", "Logistics Companies"],
    },
    {
      id: "energy-storage",
      iconName: "Sun",
      title: "Energy Storage",
      text: "Integrated BMS and EMS solutions for residential, commercial and industrial energy storage installations with solar hybrid support and grid compatibility.",
      highlights: [
        "48V BMS for LFP, NMC and LTO with parallel bank expansion",
        "EMS control of solar, battery, grid and load over Modbus and CAN",
        "Peak shaving and self-consumption optimization",
      ],
      products: [
        { label: "48V ESS Smart BMS", slug: SLUG.ess },
        { label: "EMS Controller", slug: SLUG.ems },
        { label: "Cloud Monitoring", slug: null },
      ],
      useCases: ["Home Solar Storage", "Commercial ESS", "Telecom Towers", "Microgrids"],
    },
    {
      id: "charging",
      iconName: "Zap",
      title: "Charging Solutions",
      text: "Smart charging electronics from communication modules to full DC fast charger power stacks. OCPP-ready, grid-aware and designed for Indian infrastructure.",
      highlights: [
        "Modular 30kW power modules scaling from 30kW to 120kW",
        "CCS Type 2, CHAdeMO and AC Type 2 connector support",
        "OCPP 2.0 and ISO 15118 with RFID, QR and mobile payments",
      ],
      products: [
        { label: "DC Fast Charger Electronics", slug: SLUG.dc },
        { label: "Smart Charger Module", slug: null },
        { label: "Payment Gateway", slug: null },
      ],
      useCases: ["Highway Stations", "Fleet Depots", "Malls & Offices", "Residential Charging"],
    },
    {
      id: "custom",
      iconName: "Wrench",
      title: "Custom Solutions",
      text: "Tailored engineering for OEM partners who need custom BMS configurations, protocol integrations, form factors or white-label product development.",
      highlights: [
        "Custom voltage ranges and BMS configurations",
        "Protocol integration across CAN, RS485, Modbus and BLE",
        "White-label and private-label product development",
      ],
      products: [
        { label: "Custom BMS Design", slug: null },
        { label: "Protocol Integration", slug: null },
        { label: "White-label Products", slug: null },
      ],
      useCases: ["OEM Partnerships", "Custom Voltage Ranges", "Special Protocols", "Private Label"],
    },
  ],
  cta: {
    title: "Not sure which solution fits?",
    text: "Tell us about your pack, vehicle or site and our engineers will point you to the right electronics.",
    primary: { label: "Talk to Our Team", href: "/contact" },
  },
};

/* -------------------------------------------------------------- Industries */

export const industriesPage = {
  hero: {
    eyebrow: "Industries",
    title: { before: "Powering Every", accent: "Electrified", after: "Tomorrow" },
    text: "From electric mobility to energy storage, our electronics platform serves the entire electrification ecosystem with reliable, intelligent solutions.",
  },
  productsLabel: "Products",
  metricsLabel: "Key Metrics",
  itemCta: { label: "Discuss Your Requirements", href: "/contact" },
  items: [
    {
      slug: "electric-mobility",
      iconName: "Bike",
      image: "/media/industries/electric-mobility.webp",
      title: "Electric Mobility",
      subtitle: "2W / 3W / Commercial EV",
      text: "Powering the next generation of electric vehicles with smart BMS, telematics and charging electronics designed for Indian roads and extreme conditions. From e-rickshaws to electric buses.",
      products: [
        { label: "72V 120A Smart BMS", slug: SLUG.bms120 },
        { label: "72V 200A Premium BMS", slug: SLUG.bms200 },
        { label: "Battery Telematics Unit", slug: SLUG.btu },
      ],
      metrics: ["72V / 20S packs", "Active balancing", "CAN + BLE"],
    },
    {
      slug: "fleet-operators",
      iconName: "Truck",
      image: "/media/industries/commercial-ev.webp",
      title: "Fleet Operators",
      subtitle: "Battery Analytics & Intelligence",
      text: "Real-time fleet intelligence combining GPS tracking, battery diagnostics and predictive analytics. Designed to help lower total cost of ownership with actionable insights on every vehicle in your fleet.",
      products: [
        { label: "Battery Telematics Unit", slug: SLUG.btu },
        { label: "Cloud Dashboard", slug: null },
        { label: "Fleet APIs", slug: null },
      ],
      metrics: ["Real-time Tracking", "TCO-focused analytics", "Predictive Alerts"],
    },
    {
      slug: "energy-storage",
      iconName: "Battery",
      image: "/media/industries/energy-storage.webp",
      title: "Energy Storage",
      subtitle: "ESS Systems",
      text: "Complete BMS and EMS solutions for residential, commercial and industrial energy storage. Solar hybrid ready with grid compatibility and modular architecture for scalable deployments.",
      products: [
        { label: "48V ESS Smart BMS", slug: SLUG.ess },
        { label: "EMS Controller", slug: SLUG.ems },
      ],
      metrics: ["48V / 72V packs", "Long-life design", "Grid-ready design"],
    },
    {
      slug: "renewable-energy",
      iconName: "Sun",
      image: "/media/industries/solar-renewable.webp",
      title: "Renewable Energy",
      subtitle: "Solar Integration",
      text: "Smart electronics for solar-battery hybrid systems enabling efficient energy harvesting, storage and distribution. Designed for India's solar potential and grid infrastructure.",
      products: [
        { label: "48V ESS Smart BMS", slug: SLUG.ess },
        { label: "EMS Controller", slug: SLUG.ems },
        { label: "Smart Charger Module", slug: null },
      ],
      metrics: ["MPPT Support", "Hybrid Ready", "Off-grid Capable"],
    },
    {
      slug: "industrial-applications",
      iconName: "Factory",
      image: "/media/industries/industrial-telecom.webp",
      title: "Industrial Applications",
      subtitle: "Energy Electronics",
      text: "High-reliability energy electronics for telecom towers, industrial UPS, data centers and mission-critical power backup systems requiring 99.9% uptime.",
      products: [
        { label: "48V ESS Smart BMS", slug: SLUG.ess },
        { label: "EMS Controller", slug: SLUG.ems },
        { label: "Custom Solutions", slug: null },
      ],
      metrics: ["High-availability design", "-20°C to 70°C", "Industrial Grade"],
    },
  ],
};

/* -------------------------------------------------------------- Technology */

export const technologyPage = {
  hero: {
    eyebrow: "Technology",
    title: { before: "Engineering That Defines the", accent: "Edge" },
    text: "Our technology platform combines embedded intelligence, advanced communication protocols, cloud analytics and power electronics to deliver next-generation energy systems.",
  },
  items: [
    {
      id: "embedded-systems",
      iconName: "Cpu",
      tag: "Hardware",
      title: "Embedded Systems",
      text: "STM32 and TI-based microcontroller platforms with real-time operating systems for precise battery monitoring, control and safety management.",
      details: ["ARM Cortex-M4/M7", "FreeRTOS / Bare-metal", "Custom PCB Design", "EMC/EMI-aware design"],
    },
    {
      id: "battery-intelligence",
      iconName: "Brain",
      tag: "AI/ML",
      title: "Battery Intelligence",
      text: "Proprietary algorithms for SOC, SOH, and remaining useful life estimation using Kalman filtering, neural networks and physics-based models.",
      details: ["Extended Kalman Filter", "SOC ±2% accuracy target", "Degradation Prediction", "Thermal Modeling"],
    },
    {
      id: "can-communication",
      iconName: "Radio",
      tag: "Protocol",
      title: "CAN Communication",
      text: "Industrial-grade CAN 2.0B implementation for vehicle integration, fleet-level data exchange, and charger-BMS communication.",
      details: ["CAN 2.0B / CAN FD", "J1939 / CANopen", "Custom DBC Files", "Multi-bus Support"],
    },
    {
      id: "ble-diagnostics",
      iconName: "Smartphone",
      tag: "Wireless",
      title: "BLE Diagnostics",
      text: "Bluetooth Low Energy 5.0 for mobile app connectivity, real-time diagnostics, configuration and over-the-air firmware updates.",
      details: ["BLE 5.0", "iOS + Android SDK", "OTA Firmware Update", "Encrypted Pairing"],
    },
    {
      id: "power-electronics",
      iconName: "Zap",
      tag: "Power",
      title: "Power Electronics",
      text: "High-current MOSFET and IGBT topologies with advanced gate driving, thermal management and fault protection for reliable power conversion.",
      details: ["200A+ Continuous", "Active Pre-charge", "Multi-layer Protection", "Automotive Grade"],
    },
    {
      id: "cloud-platform",
      iconName: "Cloud",
      tag: "Software",
      title: "Cloud Platform",
      text: "Scalable cloud infrastructure built on AWS/Azure for fleet analytics, remote monitoring, predictive maintenance and customer dashboards.",
      details: ["Real-time Telemetry", "REST API / MQTT", "Custom Dashboards", "Multi-tenant"],
    },
  ],
  cta: {
    title: "Need a protocol or firmware integration?",
    text: "Our engineers work with OEM teams on CAN databases, BLE apps and custom BMS configurations.",
    primary: { label: "Talk to Our Team", href: "/contact" },
  },
};

/* ------------------------------------------------------------------- About */

export const aboutPage = {
  hero: {
    eyebrow: "About Us",
    title: { before: "Engineering Today.", accent: "Energizing Tomorrow." },
    text: "Innovating intelligent energy solutions for electric mobility, energy storage and a cleaner future. Voltava Energy Systems is an Indian energy electronics company focused on smart, reliable, and sustainable electrification.",
  },
  story: {
    index: "01",
    label: "Who we are",
    title: "An Indian energy electronics company, product-first.",
    paragraphs: [
      "Voltava Energy develops battery management systems, EV charging electronics, energy storage controllers and fleet telematics from Delhi NCR. The same team writes the firmware, lays out the power stage and builds the cloud platform that reads it all back.",
      "We are an engineering company at core. Every product starts with deep technical understanding and rigorous R&D, and every product is built to be specified, integrated and supported by OEMs and fleet operators.",
    ],
  },
  mission: "To build intelligent, scalable, and reliable energy technologies that accelerate the transition toward a smarter and cleaner energy ecosystem.",
  vision: "To become a leading Indian energy technology company powering the future of electric mobility and intelligent energy infrastructure.",
  // The six things the brief says About must communicate.
  pillars: [
    {
      id: "indian-engineering",
      iconName: "MapPin",
      title: "Indian engineering focus",
      text: "Designed and built in India for extreme Indian conditions: heat, dust, voltage fluctuations and rough roads.",
    },
    {
      id: "energy-electronics",
      iconName: "Zap",
      title: "Energy electronics expertise",
      text: "Battery management, power conversion, charging and energy management under one engineering roof.",
    },
    {
      id: "electrification-vision",
      iconName: "Compass",
      title: "Long-term electrification vision",
      text: "Intelligent, scalable and reliable energy systems designed for India and built for the world.",
    },
    {
      id: "product-first",
      iconName: "Package",
      title: "Product-first approach",
      text: "Defined electrical specs, documented protocols and integration support, so hardware can be specified and shipped.",
    },
    {
      id: "embedded-systems",
      iconName: "Cpu",
      title: "Embedded systems capability",
      text: "STM32 and TI-based firmware for measurement, balancing, protection and communication, from bare-metal to RTOS.",
    },
    {
      id: "reliability",
      iconName: "ShieldCheck",
      title: "Reliability engineering",
      text: "Multi-layer safety systems, automotive-grade component selection and a validation-led process.",
    },
  ],
  values: {
    title: "Our Core Values",
    items: [
      { iconName: "FlaskConical", title: "Engineering First", text: "We are an engineering company at core. Every product starts with deep technical understanding and rigorous R&D." },
      { iconName: "Globe", title: "Built for India", text: "Designed for extreme Indian conditions: heat, dust, voltage fluctuations and rough roads. Tested relentlessly." },
      { iconName: "Link", title: "Connected Future", text: "Every product is cloud-ready, IoT-enabled and designed for the connected, data-driven energy ecosystem." },
      { iconName: "Shield", title: "Reliability First", text: "Multi-layer safety systems, automotive-grade components and rigorous testing are designed for high field reliability." },
    ],
  },
  founder: {
    name: "Gaurav Yashaswee",
    role: "Founder & CEO",
    photo: "/media/team/gaurav-yashaswee.webp",
    bio: "Driving Voltava's mission of powering a sustainable tomorrow through smart, reliable, and sustainable energy electronics.",
  },
  cta: {
    title: "Want to Join Our Mission?",
    text: "We're always looking for talented engineers and passionate people to build the future of electrification.",
    primary: { label: "View Careers", href: "/careers" },
    secondary: { label: "Contact Us", href: "/contact" },
  },
};

/* ----------------------------------------------------------------- Careers */

export const careersPage = {
  hero: {
    eyebrow: "Careers",
    title: { before: "Build the Future of", accent: "Electrification" },
    text: "Join a team of passionate engineers and innovators working to make smart energy electronics accessible and reliable for every Indian application.",
  },
  perksTitle: "Why Join Voltava",
  perks: [
    { iconName: "Rocket", title: "Cutting-edge Tech", text: "Work on real-world energy products built for Indian conditions." },
    { iconName: "BookOpen", title: "Learning Culture", text: "Access to courses, conferences and mentorship programs." },
    { iconName: "Coins", title: "Competitive Pay", text: "Industry-competitive salary with ESOP and performance bonuses." },
    { iconName: "Activity", title: "Health Coverage", text: "Comprehensive health insurance for you and your family." },
    { iconName: "Home", title: "Flexible Work", text: "Hybrid work environment with flexible schedules." },
    { iconName: "Target", title: "Real Impact", text: "Your work directly powers India's electrification journey." },
  ],
  openingsTitle: "Open Positions",
  applyCta: { label: "Apply", href: "/contact" },
  openings: [
    {
      id: "embedded-systems-engineer",
      title: "Embedded Systems Engineer",
      team: "Hardware R&D",
      location: "Delhi NCR",
      type: "Full-time",
      text: "Design and develop firmware for BMS and telematics products using STM32 and TI MCUs. Experience with CAN, SPI, I2C and RTOS required.",
      skills: ["STM32", "C/C++", "CAN Bus", "FreeRTOS", "PCB Design"],
    },
    {
      id: "power-electronics-engineer",
      title: "Power Electronics Engineer",
      team: "Power Systems",
      location: "Delhi NCR",
      type: "Full-time",
      text: "Design power conversion circuits for DC fast chargers and BMS systems. Experience with MOSFET/IGBT gate drivers and thermal analysis.",
      skills: ["Power MOSFETs", "Gate Drivers", "Thermal Design", "SPICE", "EMC"],
    },
    {
      id: "full-stack-developer",
      title: "Full Stack Developer",
      team: "Cloud Platform",
      location: "Remote",
      type: "Full-time",
      text: "Build scalable cloud dashboards and APIs for fleet management and remote monitoring. React, Node.js, and IoT experience preferred.",
      skills: ["React", "Node.js", "MongoDB", "MQTT", "AWS"],
    },
    {
      id: "product-manager",
      title: "Product Manager",
      team: "Product",
      location: "Delhi NCR",
      type: "Full-time",
      text: "Drive product strategy and roadmap for BMS and telematics product lines. Work closely with engineering, sales and OEM partners.",
      skills: ["Product Strategy", "EV Industry", "Roadmapping", "Stakeholder Mgmt", "Analytics"],
    },
    {
      id: "field-application-engineer",
      title: "Field Application Engineer",
      team: "Sales Engineering",
      location: "Delhi NCR / Field",
      type: "Full-time",
      text: "Provide technical support to OEM partners during BMS integration, testing and deployment. Travel to customer sites required.",
      skills: ["BMS Integration", "CAN Config", "Technical Support", "Customer Facing", "Testing"],
    },
  ],
  speculative: {
    title: "Don't see your role?",
    text: "If you build embedded, power or cloud systems for energy, write to us with what you have worked on.",
    cta: { label: "Send Us a Note", href: "/contact" },
  },
};

/* -------------------------------------------------------------------- Blog */

export const blogPage = {
  hero: {
    eyebrow: "Blog & Insights",
    title: { before: "Knowledge. Innovation.", accent: "Impact." },
    text: "Technical articles, industry analysis and company updates from the Voltava engineering team.",
  },
  categories: ["Electric Scooters", "Company Vision", "Battery Technology", "Charging Systems", "Fleet Analytics", "ESS Systems", "Engineering Insights"],
  readLabel: "Read",
  comingSoonLabel: "Coming soon",
  // comingSoon posts have no page yet: render them as non-links with slug/href/date/image null.
  // image: { src, w, h } (hero, 16:9 preferred); og: the 1200x630 share card.
  posts: [
    {
      "id": "voltava-cloud-vision",
      "slug": "voltava-cloud-vision",
      "href": "/blog/voltava-cloud-vision",
      "category": "Company Vision",
      "title": "Voltava Cloud: One record for every battery",
      "dek": "A shopkeeper used to get four hours of backup. Now she gets two. What would help her dealer work out why?",
      "excerpt": "Explore the vision for Voltava Cloud, from factory tests and Smart BMS events to dealer diagnostics and a QR-linked digital battery passport.",
      "seoTitle": "Voltava Cloud and the Digital Battery Passport | Voltava Energy",
      "seoDescription": "Explore the vision for Voltava Cloud, from factory tests and Smart BMS events to dealer diagnostics and a QR-linked digital battery passport.",
      "keywords": [
        "Voltava Cloud",
        "digital battery passport",
        "Smart BMS",
        "battery service history"
      ],
      "date": "Dec 15, 2026",
      "isoDate": "2026-12-15",
      "readTime": "2 min",
      "image": {
        "src": "/media/blog/voltava-cloud.jpg",
        "w": 1200,
        "h": 630
      },
      "og": "/media/blog/voltava-cloud.jpg",
      "comingSoon": false
    },
    {
      id: "why-indians-love-electric-scooty",
      slug: "why-indians-love-electric-scooty",
      href: "/blog/why-indians-love-electric-scooty",
      category: "Electric Scooters",
      title: "Why India loves the electric scooty",
      dek: "Simple maths, less paperwork and smarter batteries: what is really pulling Indian riders from petrol to electric, with a running-cost calculator.",
      excerpt: "Petrol at ₹102 a litre, home charging for about ₹16 and no licence for certified low-speed models. Here is the maths, the rules and the questions to ask.",
      seoTitle: "Why Indians Love the Electric Scooty (2026 Guide) | Voltava",
      seoDescription: "Petrol at ₹102 a litre, home charging for about ₹16, no licence for certified low-speed models: why India is switching to the electric scooty.",
      keywords: ["electric scooty", "low speed electric scooter", "electric scooter without licence", "electric scooter running cost", "electric scooter charging cost", "electric scooter Delhi NCR", "BMS"],
      date: "Oct 15, 2026",
      isoDate: "2026-10-15",
      readTime: "7 min",
      image: { src: "/media/blog/scooty-hero.webp", w: 1672, h: 941 },
      og: "/media/og/og-blog-scooty.jpg",
      comingSoon: false,
    },
    {
      id: "powering-indias-intelligent-energy-future",
      slug: "powering-indias-intelligent-energy-future",
      href: "/blog/powering-indias-intelligent-energy-future",
      category: "Company Vision",
      title: "Powering India’s Intelligent Energy Future",
      dek: "Why batteries, chargers and storage need to become connected and intelligent, and what Voltava is building for India's energy transition.",
      excerpt: "Electric mobility, battery storage, renewable integration, and smart energy infrastructure are becoming the backbone of modern economies.",
      seoTitle: "Powering India’s Intelligent Energy Future | Voltava",
      seoDescription: "Electric mobility, battery storage, renewable integration, and smart energy infrastructure are becoming the backbone of modern economies.",
      keywords: ["smart BMS India", "energy storage", "EV charging", "energy intelligence"],
      date: "Jan 15, 2026",
      isoDate: "2026-01-15",
      readTime: "5 min",
      image: { src: "/assets/intelligent-energy.png", w: 1024, h: 1024 },
      og: "/assets/intelligent-energy.png",
      comingSoon: false,
    },
    {
      id: "active-balancing-for-pack-designers",
      slug: null,
      href: null,
      category: "Battery Technology",
      title: "Active balancing, explained for pack designers",
      excerpt: "How active balancing moves charge between cells, what balance current means in practice, and how it protects pack life.",
      date: null,
      isoDate: null,
      readTime: null,
      image: null,
      comingSoon: true,
    },
    {
      id: "reading-soc-soh-temperature-across-a-fleet",
      slug: null,
      href: null,
      category: "Fleet Analytics",
      title: "Reading SOC, SOH and temperature across a fleet",
      excerpt: "What a telematics unit can tell you about pack health before a vehicle leaves the road, and how to act on it.",
      date: null,
      isoDate: null,
      readTime: null,
      image: null,
      comingSoon: true,
    },
  ],
};

/* ----------------------------------------------------------------- Contact */

export const contactPage = {
  hero: {
    eyebrow: "Contact Us",
    title: { before: "Let's Start a", accent: "Conversation" },
    text: "Whether you're an OEM looking for integration, a fleet operator exploring telematics, or an innovator with an energy challenge, we're here to help.",
  },
  interests: [
    "Book a test ride",
    "BMS Solutions",
    "EV Charging Electronics",
    "Energy Storage Systems",
    "Telematics & Fleet Intelligence",
    "OEM Partnership",
    "Dealer",
    "BESS",
    "Careers",
    "Business Partnership",
    "Custom Development",
    "General Inquiry",
  ],
  form: {
    title: "Send us a Message",
    fields: {
      name: { label: "Full Name", placeholder: "Your name", required: true },
      email: { label: "Email", placeholder: "you@company.com", required: true },
      company: { label: "Company", placeholder: "Your company name", required: false },
      phone: { label: "Phone", placeholder: "+91 XXXXX XXXXX", required: false },
      interest: { label: "I'm interested in", placeholder: "Select a topic", required: false },
      message: { label: "Message", placeholder: "Tell us about your project or requirements...", required: true },
    },
    submit: "Send Message",
    submitting: "Sending...",
    successTitle: "Message Sent!",
    successText: "Thank you for reaching out. Our team will get back to you shortly.",
    resetLabel: "Send Another Message",
    errorText: "There was an error sending your message. Please try again later.",
    networkErrorText: "There was a network error. Please try again later.",
  },
};

/* --------------------------------------------------------------------- 404 */

export const notFoundPage = {
  title: "Page not found",
  text: "That page is not here. It may have moved, or the address may be mistyped.",
  links: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Contact", href: "/contact" },
  ],
};
