// Site-wide facts: brand, taglines, contact, navigation, footer, SEO.
// Plain data only (no JSX, no icon imports). Icon fields are lucide-react names as strings.
import { productList } from "./products.js";
import { scooters } from "./scooters.js";

export const brand = {
  name: "Voltava Energy",
  short: "Voltava",
  legalName: "Voltava Energy System Private Limited",
  url: "https://voltava.in",
  descriptor: "Smart energy electronics for EV, charging and ESS",
};

export const taglines = {
  primary: "Engineering the Future of Electrification",
  connected: "Smart Energy Electronics for a Connected Future",
  pillars: "Battery Intelligence. Charging Innovation. Energy Electronics.",
  india: "Built for Indian Conditions. Ready for Global Electrification.",
  // Business-card lines
  card: ["Powering a Sustainable Tomorrow", "Engineering Today. Energizing Tomorrow.", "Smart. Reliable. Sustainable."],
};

export const values = [
  { id: "safe", label: "Safe", text: "Multi-layer protection and fail-safe disconnects are designed in, not added on." },
  { id: "reliable", label: "Reliable", text: "Automotive-grade component selection, with validation against heat, dust, voltage swings and rough roads as the standard we design to." },
  { id: "sustainable", label: "Sustainable", text: "Longer pack life and smarter energy use mean fewer batteries built and less energy wasted." },
  { id: "future-ready", label: "Future Ready", text: "CAN, BLE, cloud and OTA support from day one, so hardware keeps up with software." },
];

export const contact = {
  person: { name: "Gaurav Yashaswee", role: "Founder & CEO", photo: "/media/team/gaurav-yashaswee.webp" },
  phone: { display: "+91 92176 67723", href: "tel:+919217667723" },
  email: { display: "gaurav@voltava.in", href: "mailto:gaurav@voltava.in" },
  website: { display: "www.voltava.in", href: "https://www.voltava.in" },
  address: { display: "Delhi NCR, India 110070", city: "Delhi NCR", country: "India", postalCode: "110070" },
  whatsapp: { display: "Chat on WhatsApp", href: "https://wa.me/919217667723" },
};

// href is null until real profile URLs exist. Use liveSocials so no dead "#" links render.
export const socials = [
  { id: "linkedin", label: "LinkedIn", href: null },
  { id: "youtube", label: "YouTube", href: null },
  { id: "instagram", label: "Instagram", href: null },
];
export const liveSocials = socials.filter((s) => s.href);

export const nav = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Technology", href: "/technology" },
  { label: "Industries", href: "/industries" },
  { label: "Scooters", href: "/scooters" },
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const navCta = { label: "Get in Touch", href: "/contact" };

export const footer = {
  blurb: "Intelligent energy electronics for electrification, energy storage and a renewable future. Designed and built in India.",
  wordmark: "VOLTAVA",
  groups: [
    {
      title: "Products",
      links: [
        ...productList.map((p) => ({ label: p.title, href: `/products/${p.slug}` })),
        { label: "View All Products", href: "/products" },
      ],
    },
    {
      title: "Scooters",
      links: [
        ...scooters.map((s) => ({ label: `Voltava ${s.name}`, href: `/scooters/${s.slug}` })),
        { label: "Book a Test Ride", href: "/contact?interest=test-ride" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Blog & Insights", href: "/blog" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Technology", href: "/technology" },
        { label: "Solutions", href: "/solutions" },
        { label: "Industries", href: "/industries" },
        { label: "Support", href: "/contact" },
      ],
    },
  ],
  // No policy pages exist yet: href stays null so the footer can render plain text or hide them.
  legal: [
    { label: "Privacy Policy", href: null },
    { label: "Terms & Conditions", href: null },
  ],
};

export const seo = {
  siteName: brand.name,
  url: brand.url,
  locale: "en_IN",
  description:
    "Voltava is developing smart energy electronics, including BMS, EV charging and ESS, for mobility, energy storage and charging in India and beyond.",
  keywords: [
    "Smart BMS India",
    "Battery Management System",
    "Active Balance BMS",
    "ESS BMS",
    "EV Charging Electronics",
    "Fleet Battery Analytics",
    "Energy Electronics India",
  ],
};

// Share card used by every page that has no image of its own (1200x630)
export const ogDefault = [{ url: "/media/og/og-default.jpg", width: 1200, height: 630, alt: "Voltava Energy" }];

// title <= 60 chars, description <= 155 chars. Titles already include the brand: do not add a template.
export const pageSeo = {
  home: {
    title: "Voltava Energy | Battery Storage, Smart BMS and Cloud",
    description:
      "Explore Voltava’s planned LFP storage, smart BMS and battery cloud. Compare electricity costs or discuss a dealer or export pilot in India.",
  },
  scooters: {
    title: "Voltava Electric Scooters | CITY, LITE, CARGO, MAX",
    description:
      "Compare Voltava electric scooters: CITY for commuting, LITE for easy riding, CARGO for deliveries and MAX for comfort. Book a test ride in Delhi NCR.",
  },
  products: {
    title: "Smart BMS, EV Charger & ESS Products | Voltava",
    description:
      "Explore Voltava's Battery Management System range: 72V Active Balance BMS, 48V ESS BMS, battery telematics, DC fast charger electronics and EMS controller.",
  },
  solutions: {
    title: "EV, Fleet, ESS & Charging Solutions | Voltava",
    description:
      "Complete energy electronics: EV battery management, fleet battery analytics, ESS BMS and EV charging electronics, plus custom OEM development.",
  },
  industries: {
    title: "Industries: EV, Fleet, Solar & Storage | Voltava",
    description:
      "Energy electronics for electric mobility, fleet operators, energy storage, solar and industrial power. Smart BMS India, engineered for Indian conditions.",
  },
  technology: {
    title: "Embedded BMS, CAN & BLE Technology | Voltava",
    description:
      "STM32 and TI embedded systems, SOC/SOH battery intelligence, CAN, BLE diagnostics and power electronics behind Voltava's Battery Management System range.",
  },
  about: {
    title: "About Voltava | Energy Electronics India",
    description:
      "Voltava is an Indian energy electronics company building smart BMS, charging and ESS electronics. Product-first, reliability-led engineering.",
  },
  blog: {
    title: "Voltava Journal: Electric Scooters, Batteries & BMS",
    description:
      "Plain-language guides to electric scooters, running costs, low-speed rules, batteries, BMS and charging, from battery engineers in Delhi NCR.",
  },
  careers: {
    title: "Careers at Voltava | Embedded & Power Electronics",
    description:
      "Explore potential roles at Voltava in Delhi NCR for embedded, power electronics, cloud and field application engineers building smart BMS and energy electronics.",
  },
  contact: {
    title: "Contact Voltava | Talk to Our Engineering Team",
    description:
      "Talk to Voltava about Battery Management Systems, EV charging electronics, ESS BMS or OEM integration. Delhi NCR. Call +91 92176 67723 or WhatsApp.",
  },
};
