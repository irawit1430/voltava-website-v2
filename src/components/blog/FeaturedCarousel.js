"use client";

/**
 * FeaturedCarousel: the /blog hero. One live post at a time on a rounded full-bleed image, serif title, a ring counter (01/02),
 * prev/next arrows and a facts row bottom-right (category, read time, date). Props: posts (live blogPage.posts items).
 * The first post is server-rendered as normal HTML, so crawlers see a real link and title without JS.
 */
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import styles from "./FeaturedCarousel.module.css";

export default function FeaturedCarousel({ posts }) {
  const [i, setI] = useState(0);
  const p = posts[i];
  const n = posts.length;
  const go = (d) => setI((i + d + n) % n);

  return (
    <section className={styles.wrap} aria-roledescription="carousel" aria-label="Featured articles">
      <div className={styles.stage}>
        {posts.map((q, j) => (
          <Image
            key={q.id}
            src={q.image.src}
            alt=""
            fill
            priority={j === 0}
            sizes="100vw"
            className={`${styles.img} ${j === i ? styles.on : ""}`}
          />
        ))}
        <div className={styles.shade} aria-hidden="true" />

        <div key={p.id} className={styles.copy} aria-live="polite">
          {n > 1 && (
            <p className={styles.ring} style={{ "--p": (i + 1) / n }}>
              <span>
                {i + 1}/{n}
              </span>
            </p>
          )}
          <p className={styles.eyebrow}>{p.category} · Voltava Journal</p>
          <h1 className={styles.title}>{p.title}</h1>
          <p className={styles.dek}>{p.dek || p.excerpt}</p>
          <Link href={p.href} className={styles.read}>
            Read the article
            <span aria-hidden="true">
              <Icon name="ArrowRight" size={16} />
            </span>
          </Link>
        </div>

        <dl className={styles.facts}>
          <div>
            <dt>Topic</dt>
            <dd>{p.category}</dd>
          </div>
          <div>
            <dt>Read</dt>
            <dd>{p.readTime}</dd>
          </div>
          <div>
            <dt>Published</dt>
            <dd>{p.date}</dd>
          </div>
        </dl>

        {n > 1 && (
          <>
            <button type="button" className={`${styles.arrow} ${styles.prev}`} aria-label="Previous article" onClick={() => go(-1)}>
              <Icon name="ArrowRight" size={18} style={{ transform: "scaleX(-1)" }} />
            </button>
            <button type="button" className={`${styles.arrow} ${styles.next}`} aria-label="Next article" onClick={() => go(1)}>
              <Icon name="ArrowRight" size={18} />
            </button>
          </>
        )}
      </div>
    </section>
  );
}
