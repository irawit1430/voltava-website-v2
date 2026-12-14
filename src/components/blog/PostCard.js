/**
 * PostCard: one post in a grid. Live posts are one big link (image, category, title, excerpt, meta); comingSoon posts are
 * not links and show a "Coming soon" tag instead of an image. Props: post (blogPage.posts item), big (featured layout).
 */
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import styles from "./PostCard.module.css";

export default function PostCard({ post, big = false }) {
  if (post.comingSoon) {
    return (
      <article className={`${styles.card} ${styles.soon}`}>
        <span className={styles.tag}>
          <i aria-hidden="true" />
          Coming soon
        </span>
        <p className={styles.cat}>{post.category}</p>
        <h3 className={styles.title}>{post.title}</h3>
        <p className={styles.excerpt}>{post.excerpt}</p>
      </article>
    );
  }
  return (
    <article className={`${styles.card} ${big ? styles.big : ""}`}>
      <div className={styles.media}>
        <Image
          src={post.image.src}
          alt=""
          width={post.image.w}
          height={post.image.h}
          sizes={big ? "(min-width: 1000px) 640px, 94vw" : "(min-width: 1000px) 400px, 94vw"}
          className={styles.img}
        />
      </div>
      <div className={styles.body}>
        <p className={styles.cat}>{post.category}</p>
        <h3 className={styles.title}>
          {/* stretched link: the whole card is one target */}
          <Link href={post.href} className={styles.stretch}>
            {post.title}
          </Link>
        </h3>
        <p className={styles.excerpt}>{big ? post.dek || post.excerpt : post.excerpt}</p>
        <p className={styles.meta}>
          <time dateTime={post.isoDate}>{post.date}</time>
          <span aria-hidden="true">·</span>
          {post.readTime} read
        </p>
        <span className={styles.read} aria-hidden="true">
          Read article <Icon name="ArrowRight" size={16} />
        </span>
      </div>
    </article>
  );
}
