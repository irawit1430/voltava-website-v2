// Structured-data builders (schema.org JSON-LD). Plain functions over the site data: nothing here may state more than the visible pages say.
// Deliberately NOT included: offers / price / aggregateRating / review. Specs and prices are not published and there are no real reviews,
// and structured data must match what the page shows. Add `offers` to scooterEntity() the day a price goes on the page.
import { brand, contact, pageSeo } from "@/data/site";

const U = brand.url;
export const ORG_ID = `${U}/#organization`;
export const abs = (p) => (/^https?:/.test(p) ? p : `${U}${p}`);

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: brand.name,
  alternateName: [brand.short, brand.legalName],
  url: U,
  logo: { "@type": "ImageObject", url: `${U}/brand/voltava-logo.svg` },
  description: pageSeo.home.description,
  email: contact.email.display,
  telephone: contact.phone.display,
  founder: { "@type": "Person", name: contact.person.name, jobTitle: contact.person.role },
  knowsAbout: ["Electric scooters", "Battery management systems (BMS)", "EV charging electronics", "Energy storage systems"],
  address: {
    "@type": "PostalAddress",
    addressLocality: contact.address.city,
    postalCode: contact.address.postalCode,
    addressCountry: "IN",
  },
  areaServed: { "@type": "Country", name: "India" },
  contactPoint: [
    { "@type": "ContactPoint", telephone: contact.phone.display, email: contact.email.display, contactType: "sales", areaServed: "IN", availableLanguage: ["en", "hi"] },
  ],
};

// Home page only: lets Google show "Voltava" as the site name
export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${U}/#website`,
  url: `${U}/`,
  name: brand.short,
  alternateName: [brand.name, "Voltava Energy System Private Limited"],
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
};

// items: [{ name, path }], first is Home
export const breadcrumbs = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

export const faqPage = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const scooterList = (scooters) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Voltava electric scooters",
  itemListElement: scooters.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: `Voltava ${s.name}`, url: abs(`/scooters/${s.slug}`) })),
});

// One blog post (fields from blogPage.posts in @/data/pages)
export const blogPosting = (p) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": `${U}${p.href}#article`,
  headline: p.title,
  description: p.seoDescription || p.excerpt,
  image: [abs(p.og || p.image.src), abs(p.image.src)],
  datePublished: p.isoDate,
  dateModified: p.updated || p.isoDate,
  inLanguage: "en-IN",
  articleSection: p.category,
  keywords: p.keywords?.join(", "),
  mainEntityOfPage: abs(p.href),
  author: { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
});

// MotorizedBicycle is the schema.org vehicle type for a motor-assisted two-wheeler (it is a Product subtype)
export const scooterEntity = (m) => ({
  "@context": "https://schema.org",
  "@type": "MotorizedBicycle",
  "@id": `${U}/scooters/${m.slug}#scooter`,
  name: `Voltava ${m.name}`,
  alternateName: `Voltava ${m.name} electric scooter`,
  description: m.blurb,
  url: abs(`/scooters/${m.slug}`),
  image: [abs(`/media/og/og-${m.slug}.jpg`), abs(m.image)],
  brand: { "@type": "Brand", name: brand.short },
  manufacturer: { "@id": ORG_ID },
  color: m.colour,
  category: "Electric scooter",
});
