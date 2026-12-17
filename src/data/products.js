import { Zap, Battery, Sun, Radio, Plug, Cpu } from 'lucide-react';

const productData = {
  "72v-120a-smart-bms": {
    title: "72V 120A Smart BMS",
    tagline: "Intelligent Battery Management for Fleet & E-Rickshaw",
    iconName: "Zap",
    slug: "72v-120a-smart-bms",
    image: "/media/products/72v-120a-smart-bms.webp",
    seo: {
      title: "72V 120A Smart BMS for E-Rickshaw & Fleet | Voltava",
      description: "72V 20S Active Balance BMS with 120A continuous current, CAN 2.0B, BLE 5.0 and RS485. Built for e-rickshaws, electric 3W and fleet packs in India.",
    },
    protocols: ["CAN 2.0B", "BLE 5.0", "RS485"],
    thermal: [
      "Integrated temperature monitoring across the pack.",
      "Thermal shutdown protection across -20°C to 70°C.",
      "Over-temperature protection (OTP) is part of the standard protection set.",
    ],
    dashboardNote: "Live pack voltage, current, SOC/SOH, per-cell voltages, temperature and balancing status over BLE on the phone, and through the 4G/WiFi gateway on the fleet dashboard.",
    overview: "The 72V 120A Smart BMS is Voltava's flagship battery management system designed for electric three-wheelers, e-rickshaws and light commercial vehicles. It features active cell balancing, real-time SOC/SOH estimation, and comprehensive safety systems built for extreme Indian conditions.",
    features: [
      { title: "Active Cell Balancing", desc: "Precision balancing across all cells for longer pack life and uniform performance." },
      { title: "SOC/SOH Analytics", desc: "Advanced state-of-charge and state-of-health estimation using estimation algorithms." },
      { title: "CAN Communication", desc: "Industrial-grade CAN bus for vehicle integration, fleet management and charger communication." },
      { title: "BLE Diagnostics", desc: "Bluetooth Low Energy for mobile app monitoring, configuration and firmware updates." },
      { title: "Cloud Connectivity", desc: "4G/WiFi gateway support for remote monitoring, analytics and OTA updates." },
      { title: "Thermal Management", desc: "Integrated temperature monitoring with thermal shutdown protection across -20°C to 70°C." },
    ],
    specs: [
      { label: "Nominal Voltage", value: "72V (20S)" },
      { label: "Max Continuous Current", value: "120A" },
      { label: "Peak Current", value: "200A (10s)" },
      { label: "Balance Current", value: "100mA (Active)" },
      { label: "Communication", value: "CAN 2.0B, BLE 5.0, RS485" },
      { label: "Operating Temp", value: "-20°C to 70°C" },
      { label: "Protection", value: "OVP, UVP, OCP, OTP, SCP" },
      { label: "Compliance target", value: "AIS-156" },
    ],
    applications: ["E-Rickshaw", "Electric 3W", "Light Commercial EV", "Last-Mile Delivery"],
    safety: ["Overcurrent Protection (OCP)", "Overvoltage Protection (OVP)", "Undervoltage Protection (UVP)", "Over-temperature Protection (OTP)", "Short Circuit Protection (SCP)", "Cell Disconnect Isolation"],
  },
  "72v-200a-premium-bms": {
    title: "72V 200A Premium BMS",
    tagline: "High-Current BMS for Commercial Electric Vehicles",
    iconName: "Battery",
    slug: "72v-200a-premium-bms",
    image: "/media/products/72v-200a-premium-bms.webp",
    seo: {
      title: "72V 200A Premium BMS for Commercial EV | Voltava",
      description: "72V 200A Battery Management System with dual CAN, pre-charge, predictive analytics and OEM integration support for commercial EVs and electric buses.",
    },
    protocols: ["Dual CAN", "BLE", "RS485", "UART"],
    thermal: [
      "Active cooling interface: fan and pump control output for active thermal management systems.",
      "Advanced thermal management across an operating range of -20°C to 75°C.",
      "Fire-resistant enclosure by design, with automotive-grade components.",
    ],
    dashboardNote: "Pack and cell telemetry from both CAN channels, with remaining-useful-life estimates plus pre-charge and cooling-output status.",
    overview: "Engineered for commercial EVs and heavy-duty applications, the 72V 200A Premium BMS targets high current handling with advanced thermal management, predictive analytics and OEM integration.",
    features: [
      { title: "200A Continuous", desc: "High-current MOSFET topology for sustained heavy-load commercial operations." },
      { title: "Predictive Analytics", desc: "ML-based degradation prediction and remaining useful life estimation." },
      { title: "Dual CAN Interface", desc: "Separate CAN channels for vehicle and fleet/charger communication." },
      { title: "Pre-charge Circuit", desc: "Intelligent pre-charge for safe capacitor charging and inrush current limiting." },
      { title: "Active Cooling Interface", desc: "Fan/pump control output for active thermal management systems." },
      { title: "OEM Integration Kit", desc: "Complete hardware and software integration support for OEM partners." },
    ],
    specs: [
      { label: "Nominal Voltage", value: "72V (20S)" },
      { label: "Max Continuous Current", value: "200A" },
      { label: "Peak Current", value: "350A (10s)" },
      { label: "Balance Current", value: "200mA (Active)" },
      { label: "Communication", value: "Dual CAN, BLE, RS485, UART" },
      { label: "Operating Temp", value: "-20°C to 75°C" },
      { label: "Protection", value: "Full 8-layer protection" },
      { label: "Compliance target", value: "AIS-156, CE" },
    ],
    applications: ["Commercial EV", "Electric Bus", "Cargo Vehicles", "Industrial EV"],
    safety: ["8-layer protection system", "Hardware + software redundancy", "Isolated measurement channels", "Fail-safe disconnect", "Fire-resistant enclosure (design target)", "Automotive-grade components"],
  },
  "48v-ess-smart-bms": {
    title: "48V ESS Smart BMS",
    tagline: "Solar-Ready BMS for Energy Storage Systems",
    iconName: "Sun",
    slug: "48v-ess-smart-bms",
    image: "/media/products/48v-ess-smart-bms.webp",
    seo: {
      title: "48V ESS Smart BMS for Solar Energy Storage | Voltava",
      description: "48V ESS BMS for LFP, NMC and LTO packs with CAN, RS485 and Modbus RTU. Solar hybrid, grid-tie and telecom backup ready. Designed in India.",
    },
    protocols: ["CAN", "RS485", "Modbus RTU"],
    thermal: [
      "Thermal runaway propagation prevention across the battery bank.",
      "Smoke and gas detection interface for stationary installations.",
      "Operating range of -10°C to 60°C.",
    ],
    dashboardNote: "Installation view of state of charge, charge and discharge power, parallel-bank status and alerts, for remote monitoring across sites.",
    overview: "Purpose-built for stationary energy storage, the 48V ESS BMS supports solar hybrid configurations, grid-tie applications and modular battery architectures for residential and commercial installations.",
    features: [
      { title: "Solar MPPT Support", desc: "Integrated support for solar charge controller communication and MPPT optimization." },
      { title: "Grid-Tie Ready", desc: "Compatible with grid-interactive inverters for net metering and peak shaving." },
      { title: "Modular Architecture", desc: "Support for parallel battery bank expansion and hot-swap capability." },
      { title: "Long-Life Optimization", desc: "Calendar aging compensation and depth-of-discharge optimization toward a 10+ year life target." },
      { title: "Remote Monitoring", desc: "Cloud dashboard for installation monitoring, alerts and performance reporting." },
      { title: "Multi-Chemistry", desc: "Configurable for LFP, NMC and LTO cell chemistries." },
    ],
    specs: [
      { label: "Nominal Voltage", value: "48V (16S LFP / 13S NMC)" },
      { label: "Max Current", value: "100A" },
      { label: "Communication", value: "CAN, RS485, Modbus RTU" },
      { label: "Operating Temp", value: "-10°C to 60°C" },
      { label: "Target efficiency", value: ">99.5%" },
      { label: "Supported Chemistry", value: "LFP, NMC, LTO" },
      { label: "Protection", value: "Full ESS protection suite" },
      { label: "Compliance target", value: "IEC 62619, UL 1973" },
    ],
    applications: ["Residential ESS", "Commercial ESS", "Solar Hybrid", "Telecom Backup"],
    safety: ["Ground fault detection", "Arc flash protection", "Smoke/gas detection interface", "Emergency shutdown", "Thermal runaway propagation prevention", "UL/IEC-aligned isolation (compliance target)"],
  },
  "battery-telematics-unit": {
    title: "Battery Telematics Unit",
    tagline: "Fleet Intelligence & Remote Battery Diagnostics",
    iconName: "Radio",
    slug: "battery-telematics-unit",
    image: "/media/products/battery-telematics-unit.webp",
    seo: {
      title: "Battery Telematics Unit for Fleet Analytics | Voltava",
      description: "4G and GPS telematics with cell-level diagnostics, OTA updates and REST APIs. Fleet battery analytics for EV fleets, logistics and ride-sharing.",
    },
    protocols: ["CAN", "RS485", "UART", "4G LTE Cat-1", "REST API"],
    thermal: [
      "Operating range of -20°C to 70°C with an IP67 design target.",
      "Remote battery diagnostics surface thermal anomalies to the fleet dashboard.",
    ],
    dashboardNote: "Fleet view with per-vehicle SOC/SOH, geofence events, anomaly alerts and update status, refreshed every 1 to 60 seconds as configured.",
    overview: "The Voltava Battery Telematics Unit (BTU) enables real-time fleet monitoring, remote battery diagnostics and predictive analytics through 4G connectivity and cloud integration.",
    features: [
      { title: "Real-time GPS", desc: "High-accuracy GPS tracking with geofencing and route analytics." },
      { title: "4G Connectivity", desc: "Always-connected 4G LTE modem for reliable data transmission." },
      { title: "Battery Diagnostics", desc: "Remote cell-level monitoring, SOC/SOH tracking and anomaly detection." },
      { title: "Cloud Dashboard", desc: "Web-based fleet management dashboard with alerts, reports and analytics." },
      { title: "OTA Updates", desc: "Over-the-air firmware updates for BMS and telematics unit." },
      { title: "API Integration", desc: "RESTful APIs for fleet management system and ERP integration." },
    ],
    specs: [
      { label: "Connectivity", value: "4G LTE Cat-1" },
      { label: "Positioning", value: "GPS + GLONASS" },
      { label: "Interface", value: "CAN, RS485, UART, I/O" },
      { label: "Power", value: "9-90V DC input" },
      { label: "Storage", value: "32GB onboard" },
      { label: "Update Frequency", value: "1-60 seconds configurable" },
      { label: "Operating Temp", value: "-20°C to 70°C" },
      { label: "Ingress Protection", value: "IP67 target" },
    ],
    applications: ["Fleet Management", "Ride-sharing", "Logistics", "Public Transport"],
    safety: ["Encrypted data transmission", "Tamper detection", "Secure boot", "Data backup", "Failsafe offline mode", "Watchdog timer"],
  },
  "dc-fast-chargers": {
    title: "DC Fast Charger Electronics",
    tagline: "High-Power Charging Infrastructure Electronics",
    iconName: "Plug",
    slug: "dc-fast-chargers",
    image: "/media/products/dc-fast-chargers.webp",
    seo: {
      title: "DC Fast Charger Electronics, 30-120 kW | Voltava",
      description: "Modular 30 kW power modules for 30-120 kW DC fast chargers. OCPP 2.0, ISO 15118, CCS2 and CHAdeMO. EV charging electronics engineered in India.",
    },
    protocols: ["OCPP 2.0", "ISO 15118", "4G", "Ethernet", "WiFi"],
    thermal: [
      "Cable temperature monitoring on the charging cable.",
      "Cloud-based charger monitoring and diagnostics expose faults to operators remotely.",
    ],
    dashboardNote: "Per-station charger status with session state, power delivered, cable temperature and fault log from cloud-based monitoring.",
    overview: "Voltava's DC fast charger electronics deliver reliable, efficient power conversion with smart grid integration, OCPP readiness and scalable modular architecture from 30kW to 120kW.",
    features: [
      { title: "Modular Power", desc: "Scalable 30kW power modules for 30kW to 120kW charging stations." },
      { title: "OCPP 2.0", desc: "Designed around OCPP 2.0 for charge point management and billing." },
      { title: "Multi-Standard", desc: "CCS Type 2, CHAdeMO and AC Type 2 connector support." },
      { title: "Smart Grid", desc: "Load management, demand response and dynamic power allocation." },
      { title: "Payment Integration", desc: "RFID, QR code and mobile payment gateway support." },
      { title: "Remote Management", desc: "Cloud-based charger monitoring, diagnostics and firmware updates." },
    ],
    specs: [
      { label: "Power Range", value: "30kW - 120kW" },
      { label: "Input Voltage", value: "380-480V AC (3-phase)" },
      { label: "Output Voltage", value: "200-1000V DC" },
      { label: "Target efficiency", value: ">95%" },
      { label: "Standards", value: "CCS2, CHAdeMO, AC Type 2" },
      { label: "Protocol", value: "OCPP 2.0, ISO 15118" },
      { label: "Communication", value: "4G, Ethernet, WiFi" },
      { label: "Protection", value: "IP54, Surge, RCD" },
    ],
    applications: ["Highway Charging", "Fleet Depots", "Commercial Premises", "Public Stations"],
    safety: ["Residual current detection", "Ground fault protection", "Surge protection", "Emergency stop", "Cable temperature monitoring", "ISO 15118 security"],
  },
  "ems-controller": {
    title: "EMS Controller",
    tagline: "Intelligent Energy Management & Optimization",
    iconName: "Cpu",
    slug: "ems-controller",
    image: "/media/products/ems-controller.webp",
    seo: {
      title: "EMS Controller for Solar and Battery Storage | Voltava",
      description: "Energy management controller for solar, battery, grid and load. Peak shaving, Modbus TCP/RTU and CAN control of ESS installations up to 10MW.",
    },
    protocols: ["Modbus TCP", "Modbus RTU", "CAN", "Ethernet", "WiFi", "4G"],
    thermal: [
      "Operating range of -10°C to 55°C.",
      "DIN rail mount with IP20 enclosure, intended for installation inside a cabinet.",
    ],
    dashboardNote: "Power-flow view across solar, battery, grid and load, with peak-shaving events, energy cost tracking and ROI reporting.",
    overview: "The Voltava EMS Controller optimizes power flow between solar, battery, grid and load in energy storage installations, maximizing self-consumption and minimizing energy costs.",
    features: [
      { title: "Power Flow Optimization", desc: "Real-time optimization of energy flow between all system components." },
      { title: "Peak Shaving", desc: "Automated peak demand management to reduce electricity costs." },
      { title: "Solar Forecasting", desc: "Weather-based solar generation prediction for optimal scheduling." },
      { title: "Grid Services", desc: "Frequency regulation, demand response and virtual power plant capability." },
      { title: "Multi-Source Control", desc: "Coordinated control of multiple batteries, inverters and generators." },
      { title: "Analytics Dashboard", desc: "Comprehensive energy analytics, cost tracking and ROI reporting." },
    ],
    specs: [
      { label: "Control Interface", value: "Modbus TCP/RTU, CAN" },
      { label: "Supported Inverters", value: "SMA, Fronius, Huawei, GoodWe" },
      { label: "Max System Size", value: "10MW" },
      { label: "Processing", value: "ARM Cortex-A53" },
      { label: "Connectivity", value: "Ethernet, WiFi, 4G" },
      { label: "Update Cycle", value: "100ms control loop" },
      { label: "Operating Temp", value: "-10°C to 55°C" },
      { label: "Enclosure", value: "DIN rail mount, IP20" },
    ],
    applications: ["Commercial ESS", "Microgrid", "Industrial Power", "Solar Farms"],
    safety: ["Islanding detection", "Anti-reverse power", "Overcurrent protection", "Watchdog timer", "Secure communication", "Backup battery"],
  },
};

// Icon map for client-side rendering
export const iconMap = {
  Zap, Battery, Sun, Radio, Plug, Cpu
};

// Listing metadata. Title, tagline, icon and image come from productData so they cannot drift.
// `family` matches the ids in productFamilies. `chips` are the spec tags used on cards.
const listing = [
  {
    slug: "72v-120a-smart-bms",
    family: "bms",
    purpose: "Fleet & E-Rickshaw",
    short: "Active-balancing smart BMS for 72V fleet and e-rickshaw packs, with CAN, BLE and cloud connectivity.",
    chips: ["72V", "120A", "Active Balance", "CAN + BLE", "Cloud Ready"],
  },
  {
    slug: "72v-200a-premium-bms",
    family: "bms",
    purpose: "Commercial EV",
    short: "High-current premium BMS for commercial EVs, with SOC/SOH estimation, thermal management and OEM integration support.",
    chips: ["72V", "200A", "SOC/SOH", "Thermal Mgmt", "OEM Ready"],
  },
  {
    slug: "48v-ess-smart-bms",
    family: "ess",
    purpose: "Solar ESS Systems",
    short: "Solar-ready BMS for 48V energy storage, with MPPT communication, grid-tie compatibility and modular expansion.",
    chips: ["48V", "ESS", "Solar Ready", "Modular", "Grid Safe"],
  },
  {
    slug: "battery-telematics-unit",
    family: "telematics",
    purpose: "Fleet Analytics",
    short: "GPS and 4G telematics that put cell-level battery diagnostics and OTA updates on a fleet dashboard.",
    chips: ["GPS + 4G", "Cloud", "Real-time", "Fleet API", "OTA"],
  },
  {
    slug: "dc-fast-chargers",
    family: "charging",
    purpose: "Charging Infrastructure",
    short: "Power modules and control electronics for 30kW to 120kW DC fast charging, with OCPP 2.0 and smart grid integration.",
    chips: ["30-120kW", "CCS/CHAdeMO", "OCPP", "Smart Grid", "Modular"],
  },
  {
    slug: "ems-controller",
    family: "ess",
    purpose: "Energy Optimization",
    short: "Controller that optimizes power flow between solar, battery, grid and load in energy storage installations.",
    chips: ["EMS", "Power Flow", "Grid Tie", "Analytics", "Modbus"],
  },
];

// Ordered list for cards, grids, footers and nav. Order follows the brief.
export const productList = listing.map((l) => {
  const p = productData[l.slug];
  return { ...l, title: p.title, tagline: p.tagline, iconName: p.iconName, image: p.image };
});

// Filter groups for the products page. `label` is the filter pill text ("All" is added by the page).
export const productFamilies = [
  { id: "bms", label: "BMS", title: "Battery Management", text: "Smart BMS for 72V mobility packs, from fleet and e-rickshaw to commercial EV." },
  { id: "ess", label: "ESS", title: "Energy Storage", text: "BMS and EMS electronics for solar-hybrid and stationary storage." },
  { id: "charging", label: "Chargers", title: "Charging", text: "Modular DC fast charger electronics from 30kW to 120kW." },
  { id: "telematics", label: "Telematics", title: "Fleet Intelligence", text: "Battery telematics and remote diagnostics for fleets." },
].map((f) => ({ ...f, slugs: productList.filter((p) => p.family === f.id).map((p) => p.slug) }));

export default productData;
