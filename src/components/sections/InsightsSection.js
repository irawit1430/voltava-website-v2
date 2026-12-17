/**
 * InsightsSection (home 09): one large featured article and two "Coming soon" cards (not links), plus the blog topics
 * as static tags (they do not filter anything, so they are not buttons). Server component.
 * Data: insights in src/data/home (posts come from blogPage), blogPage.categories for the topic tags.
 */
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { insights } from "@/data/home";
import { blogPage } from "@/data/pages";
import styles from "./InsightsSection.module.css";

// A quiet icon per blog category for the placeholder cards
const CATEGORY_ICON = {
  "Company Vision": "Compass",
  "Battery Technology": "Battery",
  "Charging Systems": "Plug",
  "Fleet Analytics": "Activity",
  "ESS Systems": "Layers",
  "Engineering Insights": "Cpu",
};

export default function InsightsSection() {
  const { index, label, title, text, posts, cta } = insights;
  const featured = posts.find((p) => !p.comingSoon && p.href);
  const soon = posts.filter((p) => p.comingSoon);

  return (
    <section className={`section section--white ${styles.section}`} id="insights">
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <SectionHead index={index} label={label} title={title} lead={text} />
          </Reveal>
          <Reveal className={styles.viewAll} delay={0.1}>
            <Button href={cta.href} variant="ghost">
              View all insights
            </Button>
          </Reveal>
        </div>

        <Reveal className={styles.topics}>
          <p className={styles.topicsLabel}>Topics we write about</p>
          <ul className={styles.tags} aria-label="Blog topics">
            {blogPage.categories.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Reveal>

        <div className={styles.grid}>
          {featured && (
            <Reveal className={styles.featuredWrap} i={1}>
              <article className={styles.featured}>
                {featured.image && (
                  <div className={styles.media}>
                    <Image
                      src={featured.image.src}
                      alt=""
                      width={1024}
                      height={1024}
                      sizes="(min-width: 1000px) 720px, 100vw"
                      className={styles.img}
                    />
                    <span className={styles.chip}>{featured.category}</span>
                  </div>
                )}
                <div className={styles.body}>
                  <p className={styles.meta}>
                    <time dateTime={featured.isoDate}>{featured.date}</time>
                    {featured.readTime && <span>{featured.readTime} read</span>}
                  </p>
                  <h3 className={styles.title}>
                    <Link href={featured.href} className={styles.stretch}>
                      {featured.title}
                    </Link>
                  </h3>
                  <p className={styles.excerpt}>{featured.excerpt}</p>
                  <span className={styles.read} aria-hidden="true">
                    {blogPage.readLabel} article
                    <Icon name="ArrowRight" size={16} />
                  </span>
                </div>
              </article>
            </Reveal>
          )}

          <div className={styles.soon}>
            {soon.map((p, n) => (
              <Reveal key={p.id} i={n + 2}>
                <article className={styles.soonCard}>
                  <div className={styles.soonTop}>
                    <span className={styles.soonIcon}>
                      <Icon name={CATEGORY_ICON[p.category] || "BookOpen"} size={18} />
                    </span>
                    <span className={styles.tag}>
                      <Icon name="Clock" size={12} strokeWidth={2} />
                      {blogPage.comingSoonLabel}
                    </span>
                  </div>
                  <p className={styles.cat}>{p.category}</p>
                  <h3 className={styles.soonTitle}>{p.title}</h3>
                  <p className={styles.soonText}>{p.excerpt}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
