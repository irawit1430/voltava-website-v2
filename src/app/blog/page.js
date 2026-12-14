import FeaturedCarousel from "@/components/blog/FeaturedCarousel";
import PostCard from "@/components/blog/PostCard";
import Reveal from "@/components/ui/Reveal";
import TestRideCTA from "@/components/scooters/TestRideCTA";
import JsonLd from "@/components/seo/JsonLd";
import { blogPage as b } from "@/data/pages";
import { pageSeo, seo } from "@/data/site";
import { abs, breadcrumbs } from "@/lib/seo";
import styles from "./blog.module.css";

const { title, description } = pageSeo.blog;
const live = b.posts.filter((p) => !p.comingSoon).sort((x, y) => y.isoDate.localeCompare(x.isoDate));
const soon = b.posts.filter((p) => p.comingSoon);

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog", siteName: seo.siteName, locale: seo.locale, type: "website", images: [{ url: live[0].og, width: 1200, height: 630, alt: live[0].title }] },
  twitter: { card: "summary_large_image", title, description, images: [live[0].og] },
};

const blogLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Voltava Journal",
  url: abs("/blog"),
  inLanguage: "en-IN",
  blogPost: live.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(p.href), datePublished: p.isoDate })),
};

export default function BlogPage() {
  return (
    <>
      <JsonLd data={[blogLd, breadcrumbs([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])]} />
      <FeaturedCarousel posts={live} />

      {/* giant ghost word behind the intro, after the "Plant." layout reference */}
      <section className={styles.intro} aria-label="About the journal">
        <span className={styles.ghost} aria-hidden="true">
          Journal
        </span>
        <div className={`container ${styles.introInner}`}>
          <Reveal className={styles.introCopy}>
            <p className="eyebrow">The Voltava Journal</p>
            <h2 className={styles.introTitle}>
              Notes from <em>battery people</em>.
            </h2>
            <p className={styles.introText}>
              Plain-language guides on electric scooters, batteries, charging and the rules, written by the engineers who design battery electronics in
              Delhi NCR.
            </p>
          </Reveal>
          <ul className={styles.topics} aria-label="Topics">
            {b.categories.map((c, n) => (
              <li key={c}>
                <span>{String(n + 1).padStart(2, "0")}</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.list} aria-label="All articles">
        <div className="container">
          <div className={styles.listHead}>
            <p className="eyebrow">
              {String(live.length).padStart(2, "0")} articles · {String(soon.length).padStart(2, "0")} coming soon
            </p>
          </div>
          <ul className={styles.grid}>
            {live.map((p, n) => (
              <Reveal as="li" key={p.id} i={n} className={n === 0 ? styles.wide : undefined}>
                <PostCard post={p} big={n === 0} />
              </Reveal>
            ))}
            {soon.map((p, n) => (
              <Reveal as="li" key={p.id} i={live.length + n}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <TestRideCTA />
    </>
  );
}
