import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Counter from "@/components/ui/Counter";
import CtaBand from "@/components/ui/CtaBand";
import Frame from "@/components/ui/Frame";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { cta } from "@/data/home";
import { industriesPage as page } from "@/data/pages";
import { pageSeo, seo, ogDefault } from "@/data/site";
import IndustryNav from "./IndustryNav";
import s from "./industries.module.css";

const { title, description } = pageSeo.industries;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/industries" },
  openGraph: { title, description, url: "/industries", siteName: seo.siteName, locale: seo.locale, type: "website", images: ogDefault },
  twitter: { card: "summary_large_image", title, description, images: ogDefault },
};

// The data carries no alt text for the photos; these describe what each one shows.
const ALT = {
  "electric-mobility": "An electric rickshaw and an electric scooter parked on a tree-lined city street in morning light",
  "fleet-operators": "White electric delivery vans plugged into DC chargers at a fleet depot at sunset",
  "energy-storage": "Wall-mounted battery storage cabinets with tidy orange and black cabling in a clean plant room",
  "renewable-energy": "Rows of solar panels on a rooftop under a clear blue sky",
  "industrial-applications": "A telecom tower equipment cabinet on a concrete pad at sunset",
};

// A metric like "50+ Variants" -> counts up; anything else ("Real-time Tracking", "-20°C to 70°C") is shown as plain text.
function parseMetric(m) {
  const num = /^(\d+(?:\.\d+)?)([K%+]*)\s+(.+)$/.exec(m);
  if (num) return { value: Number(num[1]), decimals: (num[1].split(".")[1] || "").length, suffix: num[2], label: num[3] };
  const words = m.split(" ");
  return words.length === 2 ? { text: words[0], label: words[1] } : { text: m, label: "" };
}

// Hero visual: three linked plates from the rows below
const MOSAIC = [
  { slug: "electric-mobility", tall: true },
  { slug: "renewable-energy" },
  { slug: "industrial-applications" },
];

export default function IndustriesPage() {
  const total = String(page.items.length).padStart(2, "0");
  const bySlug = Object.fromEntries(page.items.map((it) => [it.slug, it]));

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
        actions={
          <>
            <Button href={page.itemCta.href}>{page.itemCta.label}</Button>
            <Button href="/solutions" variant="ghost">
              See Solutions
            </Button>
          </>
        }
        visual={
          <Frame label={`FIG. 00 / ${total} SECTORS`} className={s.mosaicFrame}>
            <div className={s.mosaic}>
              {MOSAIC.map((m, i) => {
                const it = bySlug[m.slug];
                return (
                  <Link key={m.slug} href={`#${m.slug}`} className={`${s.mtile} ${m.tall ? s.tall : ""}`}>
                    <Image src={it.image} alt="" fill sizes="(min-width: 1000px) 30vw, 60vw" priority={i === 0} className={s.mimg} />
                    <span className={s.mlabel}>
                      <Icon name={it.iconName} size={16} />
                      {it.title}
                    </span>
                  </Link>
                );
              })}
            </div>
          </Frame>
        }
      />

      <div className={s.list}>
        <IndustryNav items={page.items.map(({ slug, title: t }) => ({ slug, title: t }))} label="Industries on this page" />

        {page.items.map((it, i) => {
          const n = String(i + 1).padStart(2, "0");
          return (
            <section key={it.slug} id={it.slug} className={`${s.row} ${i % 2 ? s.alt : ""} ${i % 2 ? s.flip : ""}`} aria-labelledby={`${it.slug}-title`}>
              <div className={`container ${s.grid}`}>
                <Reveal className={s.photoCol}>
                  <Frame label={`PLATE ${n}`} className={s.plate}>
                    <div className={s.photo}>
                      <Image src={it.image} alt={ALT[it.slug]} fill sizes="(min-width: 1000px) 56vw, 92vw" className={s.img} />
                      <span className={s.index}>
                        {n} / {total}
                      </span>
                      <span className={s.mark}>
                        <Icon name={it.iconName} size={24} />
                      </span>
                    </div>
                  </Frame>
                </Reveal>

                <Reveal className={s.body} delay={0.08}>
                  <p className="eyebrow">{it.subtitle}</p>
                  <h2 id={`${it.slug}-title`} className={`h2 ${s.title}`}>
                    {it.title}
                  </h2>
                  <p className={s.text}>{it.text}</p>

                  <div className={s.group}>
                    <p className={s.groupLabel}>{page.productsLabel}</p>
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
                    <p className={s.groupLabel}>{page.metricsLabel}</p>
                    <ul className={s.metrics}>
                      {it.metrics.map((m, k) => {
                        const v = parseMetric(m);
                        return (
                          <li key={m} className={s.metric}>
                            <span className={s.mi} aria-hidden="true">
                              M{k + 1}
                            </span>
                            <span className={`${s.mv} ${v.text ? s.mvText : ""}`}>
                              {v.text ?? <Counter value={v.value} suffix={v.suffix} decimals={v.decimals} />}
                            </span>
                            {v.label && <span className={s.ml}>{v.label}</span>}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className={s.cta}>
                    <Button href={page.itemCta.href} variant="dark">
                      {page.itemCta.label}
                    </Button>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand {...cta} />
    </>
  );
}
