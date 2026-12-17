import productData from "@/data/products";
import { scooters } from "@/data/scooters";
import { blogPage } from "@/data/pages";

export const dynamic = "force-static";

const BASE = "https://voltava.in";

export default function sitemap() {
  // Bump a date when that page's content really changes (Google uses lastmod only if it proves reliable)
  const SCOOTERS = new Date("2026-10-08");
  const SITE = new Date("2026-09-29");
  const page = (path, priority, changeFrequency = "monthly") => ({
    url: `${BASE}${path}`,
    lastModified: path === "" || path.startsWith("/scooters") ? SCOOTERS : SITE,
    changeFrequency,
    priority,
  });

  return [
    page("", 1, "weekly"),
    page("/scooters", 0.9),
    ...scooters.map((s) => page(`/scooters/${s.slug}`, 0.8)),
    page("/products", 0.9),
    ...Object.keys(productData).map((slug) => page(`/products/${slug}`, 0.8)),
    page("/solutions", 0.8),
    page("/technology", 0.8),
    page("/industries", 0.7),
    page("/about", 0.7),
    { ...page("/blog", 0.6, "weekly"), lastModified: new Date("2026-12-15") },
    ...blogPage.posts.filter((p) => !p.comingSoon).map((p) => ({ ...page(p.href, 0.6, "yearly"), lastModified: new Date(p.updated || p.isoDate) })),
    page("/careers", 0.5),
    page("/contact", 0.8),
  ];
}
