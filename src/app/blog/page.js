import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/ui/CtaBand";
import Frame from "@/components/ui/Frame";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { blogPage as b } from "@/data/pages";
import { contact, pageSeo, ogDefault } from "@/data/site";
import styles from "./blog.module.css";

const { title, description } = pageSeo.blog;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog", siteName: "Voltava Energy Systems", locale: "en_IN", type: "website", images: ogDefault },
};

// Categories carry no icon in the data
const CATEGORY_ICON = {
  "Company Vision": "Compass",
  "Battery Technology": "Battery",
  "Charging Systems": "Plug",
  "Fleet Analytics": "Activity",
  "ESS Systems": "Sun",
  "Engineering Insights": "CircuitBoard",
};

const live = b.posts.filter((p) => !p.comingSoon);
const soon = b.posts.filter((p) => p.comingSoon);
const [featured] = live;

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow={b.hero.eyebrow}
        title={b.hero.title}
        text={b.hero.text}
        actions={
          // static tags, deliberately not filters
          <div className={styles.topicsWrap}>
            <p id="topics-label" className={styles.topicsLabel}>
              Topics
            </p>
            <ul className={styles.topics} aria-labelledby="topics-label">
              {b.categories.map((c) => (
                <li key={c}>
                  <Icon name={CATEGORY_ICON[c]} size={16} />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      {/* 01 / latest */}
      <section className={`section ${styles.latest}`}>
        <div className="container">
          <Reveal as="p" className={`eyebrow ${styles.latestLabel}`}>
            01 / Latest
          </Reveal>

          {featured && (
            <Reveal>
              <Frame as="article" label="FEATURED" className={styles.featured}>
                <div className={styles.media}>
                  <Image
                    src={featured.image}
                    alt={`Illustration: ${featured.title}`}
                    width={1024}
                    height={1024}
                    sizes="(min-width: 1000px) 520px, (min-width: 640px) 80vw, 92vw"
                    className={styles.img}
                  />
                </div>
                <div className={styles.body}>
                  <p className={styles.cat}>
                    <Icon name={CATEGORY_ICON[featured.category]} size={14} />
                    {featured.category}
                  </p>
                  <h3 className={styles.featuredTitle}>
                    {/* stretched link: the whole card is one target */}
                    <Link href={featured.href} className={styles.stretch}>
                      {featured.title}
                    </Link>
                  </h3>
                  <p className={styles.excerpt}>{featured.excerpt}</p>
                  <ul className={styles.meta}>
                    <li>
                      <Icon name="Calendar" size={15} />
                      <time dateTime={featured.isoDate}>{featured.date}</time>
                    </li>
                    <li>
                      <Icon name="Clock" size={15} />
                      {featured.readTime} read
                    </li>
                  </ul>
                  <span className={styles.read} aria-hidden="true">
                    {b.readLabel} article
                    <span className={styles.readArrow}>
                      <Icon name="ArrowRight" size={16} />
                    </span>
                  </span>
                </div>
              </Frame>
            </Reveal>
          )}

          {soon.length > 0 && (
            <>
              <p className={`eyebrow ${styles.soonLabel}`}>02 / {b.comingSoonLabel}</p>
              <ul className={styles.soonGrid}>
                {soon.map((p, i) => (
                  <Reveal as="li" key={p.id} i={i}>
                    {/* not a link: there is no page yet */}
                    <article className={styles.soon}>
                      <div className={styles.soonTop}>
                        <span className={styles.soonIcon}>
                          <Icon name={CATEGORY_ICON[p.category]} size={22} />
                        </span>
                        <span className={styles.tag}>
                          <i aria-hidden="true" />
                          {b.comingSoonLabel}
                        </span>
                      </div>
                      <p className={styles.cat}>{p.category}</p>
                      <h3 className={styles.soonTitle}>{p.title}</h3>
                      <p className={styles.excerpt}>{p.excerpt}</p>
                    </article>
                  </Reveal>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <CtaBand
        title="Questions about batteries, charging or storage?"
        text="Tell us about your pack, vehicle or site and our engineers will point you to the right electronics."
        primary={{ label: "Talk to Our Team", href: "/contact" }}
        secondary={{ label: "Explore Products", href: "/products" }}
        lines={[
          { label: "Email", value: contact.email.display, href: contact.email.href },
          { label: "WhatsApp", value: contact.whatsapp.display, href: contact.whatsapp.href },
        ]}
      />
    </>
  );
}
