export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://voltava.in/sitemap.xml",
    host: "https://voltava.in",
  };
}
