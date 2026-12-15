/**
 * ArticleShell: the frame of every blog post.
 *   cover   rounded full-bleed image, serif title over it, facts bottom-right (read time, date, sections)
 *   brief   dark "In 30 seconds" card + numbered key figures (optional)
 *   body    sticky "On this page" contents (+ share links) beside the article
 *   then    `after` (e.g. an FAQ), related posts and the closing `cta`
 * Also renders BlogPosting + BreadcrumbList JSON-LD. Server component.
 * Props: post (blogPage.posts item), toc [{ id, label }] (ids match the h2 ids in children), brief { points: [], figures: [{ value, label }] },
 *        children (article body), after, cta (nodes), related (posts).
 * Article blocks (stats, callout, table, checklist, figure...) are classes in Article.module.css: import it in the post.
 */
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/seo/JsonLd";
import PostCard from "./PostCard";
import { brand } from "@/data/site";
import { blogPosting, breadcrumbs } from "@/lib/seo";
import a from "./Article.module.css";

export default function ArticleShell({ post, toc = [], brief = null, children, after = null, cta = null, related = [] }) {
  const url = `${brand.url}${post.href}`;
  const text = encodeURIComponent(`${post.title}: ${url}`);
  const share = [
    { label: "WhatsApp", href: `https://wa.me/?text=${text}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "X", href: `https://twitter.com/intent/tweet?text=${text}` },
  ];
  return (
    <>
      <JsonLd
        data={[
          blogPosting(post),
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: post.href },
          ]),
        ]}
      />

      <header className={a.coverWrap}>
        <div className={a.cover}>
          <Image src={post.image.src} alt={post.image.alt || ""} fill priority sizes="100vw" className={a.coverImg} />
          <div className={a.shade} aria-hidden="true" />
          <div className={a.coverInner}>
            <nav className={a.crumbs} aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/blog">Journal</Link>
                </li>
                <li aria-current="page">{post.category}</li>
              </ol>
            </nav>
            <p className={a.eyebrow}>{post.category} · Delhi NCR</p>
            <h1 className={a.title}>{post.title}</h1>
            {post.dek && <p className={a.dek}>{post.dek}</p>}
            <a href="#article" className={a.start}>
              Start reading
              <span aria-hidden="true">
                <Icon name="ChevronDown" size={16} />
              </span>
            </a>
          </div>
          <dl className={a.facts}>
            <div>
              <dt>Read</dt>
              <dd>{post.readTime}</dd>
            </div>
            <div>
              <dt>Published</dt>
              <dd>
                <time dateTime={post.isoDate}>{post.date}</time>
              </dd>
            </div>
            {toc.length > 0 && (
              <div>
                <dt>Chapters</dt>
                <dd>{toc.length}</dd>
              </div>
            )}
          </dl>
        </div>

        {brief && (
          <div className={a.brief}>
            <div className={a.briefCard}>
              <p>In 30 seconds</p>
              <ul>
                {brief.points.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <ol className={a.figures}>
              {brief.figures.map((f) => (
                <li key={f.label}>
                  <b>{f.value}</b>
                  <span>{f.label}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </header>

      <div id="article" className={`container ${a.layout}`}>
        <aside className={a.side}>
          {toc.length > 0 && (
            <nav className={a.toc} aria-label="On this page">
              <p>On this page</p>
              <ol>
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className={a.byline}>
            <p>
              By <strong>{brand.name}</strong>
            </p>
            <ul className={a.share} aria-label="Share this article">
              {share.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                    <Icon name="ArrowUpRight" size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
        <article className={a.prose}>{children}</article>
      </div>

      {after}

      {related.length > 0 && (
        <section className={a.related} aria-label="Keep reading">
          <div className="container">
            <p className="eyebrow">Keep reading</p>
            <ul className={a.relatedGrid}>
              {related.map((p) => (
                <li key={p.id}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {cta}
    </>
  );
}
