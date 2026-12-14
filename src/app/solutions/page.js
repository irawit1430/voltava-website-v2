import Link from "next/link";
import Button from "@/components/ui/Button";
import CtaBand from "@/components/ui/CtaBand";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { cta } from "@/data/home";
import { solutionsPage as page } from "@/data/pages";
import { pageSeo, seo, ogDefault } from "@/data/site";
import IndexCard from "./IndexCard";
import SolutionVisual from "./SolutionVisual";
import s from "./solutions.module.css";

const { title, description } = pageSeo.solutions;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/solutions" },
  openGraph: { title, description, url: "/solutions", siteName: seo.siteName, locale: seo.locale, type: "website", images: ogDefault },
  twitter: { card: "summary_large_image", title, description, images: ogDefault },
};

export default function SolutionsPage() {
  const total = String(page.items.length).padStart(2, "0");

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
        crumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
        actions={
          <>
            <Button href={page.cta.primary.href}>{page.cta.primary.label}</Button>
            <Button href="/products" variant="ghost">
              Explore Products
            </Button>
          </>
        }
        visual={
          <IndexCard
            label={`INDEX / ${total} SOLUTIONS`}
            navLabel="Solutions on this page"
            items={page.items.map((it) => ({
              href: `#${it.id}`,
              iconName: it.iconName,
              title: it.title,
              meta: it.useCases.slice(0, 2).join(" · "),
            }))}
          />
        }
      />

      {page.items.map((it, i) => {
        const n = String(i + 1).padStart(2, "0");
        const flip = i % 2 === 1;
        return (
          <section key={it.id} id={it.id} className={`${s.block} ${flip ? `${s.alt} ${s.flip}` : ""}`} aria-labelledby={`${it.id}-title`}>
            <div className={`container ${s.grid}`}>
              <Reveal as="header" className={s.head}>
                <div className={s.numRow}>
                  <span className={s.num} aria-hidden="true">
                    {n}
                  </span>
                  <span className={s.of} aria-hidden="true">
                    / {total}
                  </span>
                  <span className={s.rule} aria-hidden="true" />
                  <span className={s.iconTile}>
                    <Icon name={it.iconName} size={26} />
                  </span>
                </div>
                <h2 id={`${it.id}-title`} className={`h2 ${s.title}`}>
                  {it.title}
                </h2>
              </Reveal>

              <Reveal className={s.body} delay={0.06}>
                <p className={s.text}>{it.text}</p>

                <ul className={s.highlights}>
                  {it.highlights.map((h) => (
                    <li key={h}>
                      <span className={s.tick}>
                        <Icon name="Check" size={14} strokeWidth={2.5} />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>

                <div className={s.group}>
                  <p className={s.groupLabel}>Products</p>
                  <ul className={s.links}>
                    {it.products.map((p) => (
                      <li key={p.label}>
                        {p.slug ? (
                          <Link href={`/products/${p.slug}`} className={s.pill}>
                            {p.label}
                            <Icon name="ArrowUpRight" size={16} />
                          </Link>
                        ) : (
                          <span className={s.pill}>{p.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={s.group}>
                  <p className={s.groupLabel}>Use cases</p>
                  <ul className={s.chips}>
                    {it.useCases.map((u) => (
                      <li key={u} className="chip">
                        {u}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={s.cta}>
                  <Button href={page.itemCta.href} variant="dark">
                    {page.itemCta.label}
                  </Button>
                </div>
              </Reveal>

              <Reveal className={s.visual} delay={0.12}>
                <SolutionVisual id={it.id} label={`FIG. ${n} / ${it.title.toUpperCase()}`} />
              </Reveal>
            </div>
          </section>
        );
      })}

      <CtaBand {...page.cta} lines={cta.lines} />
    </>
  );
}
