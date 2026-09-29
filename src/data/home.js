// Homepage content, one export per section, in page order.
// Plain data only. Icon fields are lucide-react names as strings.
// Anything with sample: true is illustrative and must be shown with an "Illustrative data" label.
import { contact, taglines, values } from "./site.js";
import { productList } from "./products.js";
import { blogPage } from "./pages.js";

/* ------------------------------------------------------------ 1. Hero */

export const hero = {
  eyebrow: "Voltava Energy Systems · Delhi NCR, India",
  headline: { lead: "Intelligence That Powers", accent: "Electrification" },
  subheadline: "Smart energy electronics for EV, charging and ESS.",
  body: "We design and manufacture battery management systems, charging infrastructure and energy storage electronics for India and beyond.",
  primaryCta: { label: "Explore Products", href: "/products" },
  secondaryCta: { label: "Talk to Our Team", href: "/contact" },
  visualAlt: "The Voltava product family: 72V smart BMS with spec callouts, telematics unit, DC fast charger, ESS BMS and EMS controller.",
  featureStrip: [
    { iconName: "MapPin", text: "India Designed & Manufactured" },
    { iconName: "Brain", text: "Advanced Battery Intelligence" },
    { iconName: "Shield", text: "Rugged & Reliable" },
    { iconName: "Radio", text: "Connected & Future Ready" },
  ],
};

/* ------------------------------------------------ 2. Brand introduction */

export const brandIntro = {
  index: "01",
  label: "Brand introduction",
  title: "The electronics between the battery and everything that depends on it.",
  statement:
    "Voltava is an Indian energy electronics company. We design the smart BMS on the pack, the telematics on the vehicle, the electronics inside the charger and the controller on the site, so batteries, chargers and storage can be monitored, protected and optimized as one system.",
  tagline: taglines.india,
  pillars: [
    {
      id: "indian-engineering",
      iconName: "MapPin",
      title: "Indian engineering focus",
      text: "Designed in Delhi NCR for heat, dust, voltage fluctuations and rough roads, then tested against them.",
      proof: "Delhi NCR · India",
    },
    {
      id: "product-first",
      iconName: "Package",
      title: "Product-first",
      text: "Hardware you can specify: defined electrical specs, documented protocols and integration support for OEMs.",
      proof: "6 products · 1 ecosystem",
    },
    {
      id: "embedded-systems",
      iconName: "Cpu",
      title: "Embedded systems",
      text: "STM32 and TI-based firmware handles measurement, balancing, protection and communication in real time.",
      proof: "STM32 / TI · FreeRTOS",
    },
    {
      id: "reliability",
      iconName: "ShieldCheck",
      title: "Reliability engineering",
      text: "Multi-layer protection, automotive-grade component selection and a validation-led process.",
      proof: "OVP · UVP · OCP · OTP · SCP",
    },
  ],
  values: values.map((v) => v.label),
  cta: { label: "About Voltava", href: "/about" },
};

/* --------------------------------------------- 3. Product ecosystem */

export const productEcosystem = {
  index: "02",
  label: "Product ecosystem",
  title: "Six products. One energy stack.",
  text: "From the BMS on the pack to the controller on the site, the products share CAN, BLE, RS485 and Modbus, so batteries, chargers and storage report into one picture.",
  protocols: ["CAN", "BLE", "RS485", "Modbus", "OCPP", "4G"],
  items: productList.map((p, i) => ({
    slug: p.slug,
    href: `/products/${p.slug}`,
    title: p.title,
    family: p.family,
    purpose: p.purpose,
    blurb: p.short,
    chips: p.chips,
    iconName: p.iconName,
    image: p.image,
    featured: i === 0, // flagship: give it the large bento tile
  })),
  cta: { label: "View All Products", href: "/products" },
};

/* ------------------------------------------------ 4. Industries served */

export const industries = {
  index: "03",
  label: "Industries served",
  title: "Powering every electrified tomorrow.",
  text: "One electronics platform across mobility, fleets, storage, solar and industry.",
  items: [
    {
      slug: "electric-mobility",
      href: "/industries#electric-mobility",
      title: "Electric Mobility",
      subtitle: "2W / 3W / Commercial EV",
      text: "Smart BMS, telematics and charging electronics for electric two-wheelers, three-wheelers and commercial EVs, built for Indian roads and extreme conditions.",
      chips: ["72V / 20S packs", "Active balancing", "CAN + BLE"],
      iconName: "Bike",
      image: "/media/industries/electric-mobility.webp",
      productSlugs: ["72v-120a-smart-bms", "72v-200a-premium-bms", "battery-telematics-unit"],
    },
    {
      slug: "fleet-operators",
      href: "/industries#fleet-operators",
      title: "Fleet Operators",
      subtitle: "Battery analytics",
      text: "Real-time diagnostics, predictive maintenance and fleet-level battery analytics that reduce cost of ownership and keep commercial EV fleets on the road.",
      chips: ["Real-time Analytics", "Predictive Maintenance", "Cloud Dashboard"],
      iconName: "Truck",
      image: "/media/industries/commercial-ev.webp",
      productSlugs: ["battery-telematics-unit"],
    },
    {
      slug: "energy-storage",
      href: "/industries#energy-storage",
      title: "Energy Storage",
      subtitle: "ESS systems",
      text: "Complete BMS and EMS electronics for residential, commercial and industrial energy storage, with solar integration and a modular architecture that scales.",
      chips: ["48V-800V Range", "Grid Compatible", "Modular Design"],
      iconName: "Battery",
      image: "/media/industries/energy-storage.webp",
      productSlugs: ["48v-ess-smart-bms", "ems-controller"],
    },
    {
      slug: "renewable-energy",
      href: "/industries#renewable-energy",
      title: "Renewable Energy",
      subtitle: "Solar integration",
      text: "Electronics for solar-battery hybrid systems that harvest, store and distribute energy efficiently, designed around India's solar potential and grid conditions.",
      chips: ["MPPT Integration", "Hybrid Inverters", "Off-grid Ready"],
      iconName: "Sun",
      image: "/media/industries/solar-renewable.webp",
      productSlugs: ["48v-ess-smart-bms", "ems-controller"],
    },
    {
      slug: "industrial-applications",
      href: "/industries#industrial-applications",
      title: "Industrial Applications",
      subtitle: "Energy electronics",
      text: "High-reliability energy electronics for telecom towers, industrial UPS and mission-critical power backup.",
      chips: ["Uptime-focused design", "Wide temp range", "-20°C to 70°C"],
      iconName: "Factory",
      image: "/media/industries/industrial-telecom.webp",
      productSlugs: ["48v-ess-smart-bms", "ems-controller"],
    },
  ],
  cta: { label: "All Industries", href: "/industries" },
};

/* ---------------------------------------------- 5. Technology stack */

export const techStack = {
  index: "04",
  label: "Technology stack",
  title: "Engineering that defines the edge.",
  text: "Embedded intelligence, industrial protocols and cloud analytics in one platform, from the MCU on the board to the dashboard in your browser.",
  items: [
    {
      id: "embedded-systems",
      iconName: "Cpu",
      label: "Hardware",
      title: "Embedded Systems",
      text: "STM32 and TI-based control with real-time firmware for battery monitoring, power control and safety management.",
      chips: ["STM32", "TI MCU", "Cortex-M4/M7", "FreeRTOS"],
    },
    {
      id: "battery-intelligence",
      iconName: "Brain",
      label: "AI/ML",
      title: "Battery Intelligence",
      text: "SOC and SOH analytics using Kalman filtering, neural networks and physics-based models for state estimation and remaining-life prediction.",
      chips: ["SOC ±2% target", "Extended Kalman Filter", "Degradation prediction"],
    },
    {
      id: "can-communication",
      iconName: "Radio",
      label: "Protocol",
      title: "CAN Communication",
      text: "Industrial-grade CAN 2.0B for vehicle integration, fleet-level data exchange and charger-BMS communication.",
      chips: ["CAN 2.0B / CAN FD", "J1939 / CANopen", "Custom DBC"],
    },
    {
      id: "ble-diagnostics",
      iconName: "Smartphone",
      label: "Wireless",
      title: "BLE Diagnostics",
      text: "Bluetooth Low Energy 5.0 for mobile monitoring, configuration, diagnostics and firmware updates.",
      chips: ["BLE 5.0", "iOS + Android SDK", "Encrypted pairing"],
    },
    {
      id: "power-electronics",
      iconName: "Zap",
      label: "Power",
      title: "Power Electronics",
      text: "High-current MOSFET and IGBT topologies with gate driving, pre-charge, thermal management and fault protection.",
      chips: ["200A+ continuous", "Active pre-charge", "Multi-layer protection"],
    },
    {
      id: "cloud-platform",
      iconName: "Cloud",
      label: "Software",
      title: "Cloud Platform",
      text: "Scalable cloud infrastructure for fleet analytics, remote monitoring, predictive maintenance and customer dashboards.",
      chips: ["REST API / MQTT", "Real-time telemetry", "Multi-tenant"],
    },
  ],
  // Diagram: Cells -> STM32 BMS -> CAN -> BLE -> Cloud, with animated current pulses along the links.
  architecture: {
    title: "One signal path, cell to cloud",
    nodes: [
      { id: "cells", label: "Cells", caption: "20S pack with per-cell voltage and temperature sensing" },
      { id: "bms", label: "STM32 BMS", caption: "SOC/SOH, active balancing and protection" },
      { id: "can", label: "CAN", caption: "Vehicle, charger and fleet bus" },
      { id: "ble", label: "BLE", caption: "Phone diagnostics and configuration" },
      { id: "cloud", label: "Cloud", caption: "Fleet analytics, alerts and OTA updates" },
    ],
    alt: "Cells feed the STM32 BMS, which talks CAN to the vehicle and charger, BLE to a phone and, through telematics, to the cloud.",
  },
  cta: { label: "Explore the Technology", href: "/technology" },
};

/* ------------------------------------------------- 6. Why Voltava */

export const whyVoltava = {
  index: "05",
  label: "Why Voltava",
  title: { before: "Engineering Excellence.", accent: "Indian at Heart." },
  text: "Voltava combines deep electronics expertise with real-world understanding of Indian conditions to build products that are reliable, intelligent and future-ready.",
  bullets: [
    "In-house R&D and product development",
    "Designed for extreme Indian conditions",
    "Advanced testing and validation",
    "Scalable manufacturing & quality control",
    "Cloud platform and mobile applications",
  ],
  // Goals, not achievements: tiles with target: true are shown with a "Target" tag. Only "6" is a present-day fact.
  stats: [
    { value: 50, suffix: "+", label: "Product variants", target: true },
    { value: 25, suffix: "+", label: "OEM & fleet partners", target: true },
    { value: 100, suffix: "K+", label: "Packs powering Indian roads", target: true },
    { value: 10, suffix: "+", label: "Patents to file", target: true },
    { value: 6, suffix: "", label: "Core products in the ecosystem" },
    { value: 1, suffix: "", label: "Mission – Smarter Energy Future" },
  ],
  statsNote: "Tiles tagged Target are our goals for the next phase, not shipped numbers.",
  cta: { label: "Know More About Us", href: "/about" },
};

/* ----------------------------------------- 7. Engineering capability */

export const engineeringCapability = {
  index: "06",
  label: "Engineering capability",
  title: "From gate driver to cloud dashboard.",
  text: "The disciplines behind each product, practiced by one team so hardware, firmware and software fit together.",
  items: [
    {
      id: "embedded-firmware",
      iconName: "Cpu",
      title: "Embedded firmware",
      text: "C/C++ firmware on STM32 and TI MCUs, on FreeRTOS or bare-metal, covering measurement, protection, balancing and communication.",
      chips: ["STM32", "TI", "FreeRTOS", "C/C++"],
    },
    {
      id: "power-stage-pcb",
      iconName: "CircuitBoard",
      title: "Power-stage & PCB design",
      text: "MOSFET and IGBT power stages, gate drive, pre-charge and thermal design, laid out on custom PCBs.",
      chips: ["MOSFET / IGBT", "Gate drive", "Pre-charge", "Custom PCB"],
    },
    {
      id: "battery-algorithms",
      iconName: "Gauge",
      title: "Battery algorithms",
      text: "SOC, SOH and remaining-useful-life estimation with Kalman filtering, neural networks and physics-based thermal models.",
      chips: ["SOC ±2% target", "SOH", "RUL", "Thermal model"],
    },
    {
      id: "validation-reliability",
      iconName: "FlaskConical",
      title: "Validation & reliability testing",
      text: "Advanced testing and validation against Indian operating conditions: heat, dust, voltage fluctuation and rough roads.",
      chips: ["-20°C to 70°C", "Heat + dust", "Voltage swings", "Multi-layer protection"],
    },
    {
      id: "protocol-stacks",
      iconName: "Cable",
      title: "Protocol stacks",
      text: "CAN, BLE, RS485 and Modbus in the field, OCPP and ISO 15118 on the charger, with custom DBC files for your vehicle bus.",
      chips: ["CAN 2.0B", "BLE 5.0", "RS485", "Modbus", "OCPP 2.0"],
    },
    {
      id: "manufacturing-qa",
      iconName: "Factory",
      title: "Manufacturing & QA",
      text: "Scalable manufacturing and quality control in India, with OEM integration support and white-label development.",
      chips: ["Made in India", "OEM integration", "White-label"],
    },
  ],
  // Sticky exploded-view scroll: one step per layer of the BMS, top to bottom.
  anatomy: {
    title: "Inside the BMS",
    text: "Hover or tap a point on the unit to see what sits behind it.",
    steps: [
      {
        id: "enclosure",
        label: "Enclosure",
        title: "Protective enclosure",
        text: "Houses the electronics for the pack. The 72V 200A Premium BMS is designed with a fire-resistant enclosure and automotive-grade components.",
        chips: ["Fire-resistant design", "Automotive-grade"],
      },
      {
        id: "power-stage",
        label: "Power stage",
        title: "Power stage",
        text: "High-current MOSFET topology switches the pack, with an intelligent pre-charge circuit that limits inrush into capacitive loads.",
        chips: ["120A / 200A continuous", "Pre-charge", "Fail-safe disconnect"],
      },
      {
        id: "control-board",
        label: "Control board",
        title: "Control board",
        text: "An STM32 microcontroller runs SOC/SOH estimation, protection logic and the CAN, BLE and RS485 stacks.",
        chips: ["STM32", "CAN 2.0B", "BLE 5.0", "RS485"],
      },
      {
        id: "cell-sense",
        label: "Cell-sense",
        title: "Cell-sense",
        text: "Per-cell voltage and temperature measurement feeds active balancing, moving charge between cells to keep the pack uniform.",
        chips: ["Per-cell sensing", "Active balancing", "OVP · UVP · OTP"],
      },
    ],
  },
};

/* ---------------------------------------------- 8. Fleet Intelligence */

export const fleetIntelligence = {
  index: "07",
  label: "Fleet intelligence",
  title: "Every pack in the fleet, in one view.",
  text: "The Battery Telematics Unit streams cell-level data to the cloud, so operators see state of charge, state of health and temperature per vehicle and act before a fault becomes downtime.",
  features: [
    {
      iconName: "Eye",
      title: "Cell-level visibility",
      text: "SOC, SOH, voltage and temperature for every pack, refreshed every 1 to 60 seconds as configured.",
    },
    {
      iconName: "BellRing",
      title: "Predictive alerts",
      text: "Anomaly detection and degradation trends flag packs before they cost you uptime.",
    },
    {
      iconName: "Wrench",
      title: "Remote diagnostics and OTA",
      text: "Inspect a fault and push BMS and telematics firmware without a workshop visit.",
    },
    {
      iconName: "Webhook",
      title: "Open APIs",
      text: "REST APIs and MQTT telemetry plug into your fleet-management system or ERP.",
    },
  ],
  cta: { label: "See the Telematics Unit", href: "/products/battery-telematics-unit" },
  // Illustrative dashboard. Every value below is sample data, not customer data.
  dashboard: {
    sample: true,
    label: "Illustrative data",
    title: "Fleet overview",
    // Bounds for projecting lat/lng onto the dot-matrix India map.
    mapBounds: { lat: [6, 37], lng: [68, 98] },
    kpis: [
      { id: "online", label: "Vehicles online", value: 11, of: 12, unit: "", trend: [9, 10, 10, 11, 11, 12, 11, 11] },
      { id: "soc", label: "Average SOC", value: 66, unit: "%", trend: [58, 61, 63, 66, 64, 67, 65, 66] },
      { id: "soh", label: "Average SOH", value: 94, unit: "%", trend: [94, 94, 94, 94, 94, 94, 94, 94] },
      { id: "alerts", label: "Open alerts", value: 3, unit: "", trend: [1, 2, 1, 2, 4, 3, 3, 3] },
    ],
    statuses: {
      driving: { label: "Driving", tone: "ok" },
      charging: { label: "Charging", tone: "info" },
      idle: { label: "Idle", tone: "muted" },
      alert: { label: "Alert", tone: "warn" },
      offline: { label: "Offline", tone: "danger" },
    },
    vehicles: [
      { id: "VLT-3W-0142", city: "Delhi", lat: 28.61, lng: 77.21, type: "Electric 3W", soc: 82, soh: 96, tempC: 31, status: "driving" },
      { id: "VLT-3W-0158", city: "Gurugram", lat: 28.46, lng: 77.03, type: "E-rickshaw", soc: 64, soh: 94, tempC: 33, status: "driving" },
      { id: "VLT-LCV-0207", city: "Noida", lat: 28.54, lng: 77.39, type: "Light commercial", soc: 47, soh: 92, tempC: 36, status: "driving" },
      { id: "VLT-2W-0311", city: "Jaipur", lat: 26.91, lng: 75.79, type: "Delivery 2W", soc: 91, soh: 97, tempC: 29, status: "charging" },
      { id: "VLT-3W-0093", city: "Lucknow", lat: 26.85, lng: 80.95, type: "E-rickshaw", soc: 23, soh: 90, tempC: 44, status: "alert" },
      { id: "VLT-LCV-0412", city: "Ahmedabad", lat: 23.02, lng: 72.57, type: "Light commercial", soc: 76, soh: 95, tempC: 34, status: "driving" },
      { id: "VLT-3W-0275", city: "Mumbai", lat: 19.08, lng: 72.88, type: "Electric 3W", soc: 58, soh: 93, tempC: 32, status: "idle" },
      { id: "VLT-2W-0188", city: "Pune", lat: 18.52, lng: 73.86, type: "Delivery 2W", soc: 88, soh: 98, tempC: 30, status: "charging" },
      { id: "VLT-LCV-0164", city: "Hyderabad", lat: 17.39, lng: 78.49, type: "Light commercial", soc: 69, soh: 94, tempC: 35, status: "driving" },
      { id: "VLT-3W-0334", city: "Bengaluru", lat: 12.97, lng: 77.59, type: "E-rickshaw", soc: 71, soh: 96, tempC: 32, status: "driving" },
      { id: "VLT-2W-0129", city: "Chennai", lat: 13.08, lng: 80.27, type: "Delivery 2W", soc: 37, soh: 91, tempC: 37, status: "offline" },
      { id: "VLT-3W-0246", city: "Kolkata", lat: 22.57, lng: 88.36, type: "Electric 3W", soc: 54, soh: 92, tempC: 35, status: "idle" },
    ],
    alerts: [
      { id: "a1", level: "warn", state: "open", vehicle: "VLT-3W-0093", title: "Pack temperature 44°C and rising", detail: "Lucknow · SOC 23%. Thermal derating advised.", ago: "2 min ago" },
      { id: "a2", level: "danger", state: "open", vehicle: "VLT-2W-0129", title: "No telemetry for 12 min", detail: "Chennai · last known SOC 37%.", ago: "12 min ago" },
      { id: "a3", level: "info", state: "open", vehicle: "VLT-LCV-0207", title: "Cell imbalance 38 mV", detail: "Noida · active balancing engaged.", ago: "26 min ago" },
      { id: "a4", level: "ok", state: "resolved", vehicle: "Fleet", title: "OTA update completed", detail: "6 units updated to the latest BMS firmware.", ago: "1 h ago" },
    ],
  },
};

/* ------------------------------------------------- 9. Product roadmap */

export const roadmap = {
  index: "08",
  label: "Product roadmap",
  title: "Where the platform goes next.",
  text: "Hardware ships today. The software layer around it is where we are building next.",
  note: "Directional plan, not a delivery commitment. No dates are promised.",
  horizons: [
    {
      id: "now",
      label: "Now",
      title: "Shipping today",
      text: "Six products across battery management, fleet telematics, charging and energy management.",
      items: [
        { iconName: "Zap", title: "Smart BMS range", text: "72V 120A, 72V 200A and 48V ESS with CAN, BLE and RS485.", href: "/products" },
        { iconName: "Radio", title: "Battery Telematics Unit", text: "GPS, 4G and cell-level diagnostics with OTA updates.", href: "/products/battery-telematics-unit" },
        { iconName: "Plug", title: "DC fast charger electronics", text: "Modular 30kW to 120kW power stacks with OCPP 2.0.", href: "/products/dc-fast-chargers" },
        { iconName: "Cpu", title: "EMS Controller", text: "Power-flow optimization across solar, battery, grid and load.", href: "/products/ems-controller" },
      ],
    },
    {
      id: "next",
      label: "Next",
      title: "In development",
      text: "The tools operators and engineers use around the hardware.",
      items: [
        { iconName: "LayoutDashboard", title: "Fleet dashboards", text: "Customer-facing web dashboards for pack health, alerts and reports.", href: null },
        { iconName: "RefreshCw", title: "OTA update support", text: "Managed firmware rollouts for BMS and telematics units across a fleet.", href: null },
        { iconName: "Download", title: "Technical downloads", text: "Datasheets, DBC files and integration guides in one place.", href: null },
      ],
    },
    {
      id: "later",
      label: "Later",
      title: "On the horizon",
      text: "Deeper self-service for partners and larger fleets.",
      items: [
        { iconName: "UserRound", title: "Customer portals", text: "Sign in to see your units, orders, documents and support tickets.", href: null },
        { iconName: "Cloud", title: "Cloud analytics", text: "Fleet-scale degradation and usage analytics built on the telemetry stream.", href: null },
        { iconName: "SlidersHorizontal", title: "Product configurators", text: "Specify a BMS for your pack: voltage, current and protocols.", href: null },
      ],
    },
  ],
};

/* ------------------------------------------- 10. Blogs & Insights */

export const insights = {
  index: "09",
  label: "Insights",
  title: "Knowledge. Innovation. Impact.",
  text: "Technical articles and company updates from the Voltava engineering team.",
  posts: blogPage.posts.slice(0, 3),
  cta: { label: "View All Blogs", href: "/blog" },
};

/* ------------------------------------------------ 11. Contact CTA */

export const cta = {
  eyebrow: taglines.primary,
  title: "Let's Build a Smarter Energy Future Together",
  text: "Partner with Voltava for reliable, intelligent and future-ready energy solutions. From concept to production, we engineer it all.",
  primary: { label: "Talk to Our Team", href: "/contact" },
  secondary: { label: contact.whatsapp.display, href: contact.whatsapp.href, external: true },
  lines: [
    { label: "Call", value: contact.phone.display, href: contact.phone.href },
    { label: "Email", value: contact.email.display, href: contact.email.href },
  ],
};
