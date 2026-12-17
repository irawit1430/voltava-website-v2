import Image from "next/image";
import Link from "next/link";
import energy from "@/app/energy.module.css";
import s from "./FeaturedCarousel.module.css";

export default function JournalHero({ post, featured = undefined, chapters = undefined, children = undefined }) {
  const words = post.title.split(" ");
  return (
    <div className={energy.hero}>
      <div className={energy.wrap}>
        <div aria-live={featured ? "polite" : undefined} className={s.copy}>
          <p className={energy.tag}>
            {featured ? "Voltava Journal" : <><Link href="/">Home</Link> / <Link href="/blog">Journal</Link></>} · {post.category}
          </p>
          <h1>{words.slice(0, -2).join(" ")} <em>{words.slice(-2).join(" ")}</em></h1>
          <p>{post.dek || post.excerpt}</p>
          <div className={energy.actions}>
            {featured ? <Link className={energy.cta} href={post.href}>Read the article</Link>
              : <a className={energy.cta} href="#article">Start reading ↓</a>}
            <div className={s.controls}>{children || <Link href="/blog">All articles →</Link>}</div>
          </div>
        </div>
        <figure className={s.cover}>
          <Image src={post.image.src} width={post.image.w} height={post.image.h} alt={post.image.alt || ""} priority />
          <figcaption><time dateTime={post.isoDate}>{post.date}</time> · {post.readTime} read{chapters ? " · " + chapters + " chapters" : ""}</figcaption>
        </figure>
      </div>
    </div>
  );
}
