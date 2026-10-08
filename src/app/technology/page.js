import Button from "@/components/ui/Button";
import CtaBand from "@/components/ui/CtaBand";
import Frame from "@/components/ui/Frame";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import IndexCard from "@/app/solutions/IndexCard";
import { cta, techStack } from "@/data/home";
import { technologyPage as page } from "@/data/pages";
import { pageSeo, seo, ogDefault } from "@/data/site";
import BleFig from "./figures/BleFig";
import CanFig from "./figures/CanFig";
import CloudFig from "./figures/CloudFig";
import EmbeddedFig from "./figures/EmbeddedFig";
import IntelligenceFig from "./figures/IntelligenceFig";
import PowerFig from "./figures/PowerFig";
import s from "../solutions/solutions.module.css"; // shared block / head / body / visual layout
import t from "./technology.module.css";

const { title, description } = pageSeo.technology;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/technology" },
  openGraph: { title, description, url: "/technology", siteName: seo.siteName, locale: seo.locale, type: "website", images: ogDefault },
  twitter: { card: "summary_large_image", title, description, images: ogDefault },
};

// One purpose-built illustration per deep-dive
const FIGS = {
  "embedded-systems": { Fig: EmbeddedFig, label: "Embedded MCU" },
  "battery-intelligence": { Fig: IntelligenceFig, label: "SOC / SOH estimation" },
  "can-communication": { Fig: CanFig, label: "CAN differential bus" },
  "ble-diagnostics": { Fig: BleFig, label: "BLE link" },
  "power-electronics": { Fig: PowerFig, label: "Power stage" },
  "cloud-platform": { Fig: CloudFig, label: "Fleet platform" },
};

const NODE_ICON = { cells: "Battery", bms: "Cpu", can: "Cable", ble: "Smartphone", cloud: "Cloud" };

export default function TechnologyPage() {
  const total = String(page.items.length).padStart(2, "0");
  const arch = techStack.architecture;

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
        crumbs={[{ label: "Home", href: "/" }, { label: "Technology" }]}
        actions={
          <>
            <Button href={page.cta.primary.href}>{page.cta.primary.label}</Button>
            <Button href="/products" variant="ghost">
              See the Products
            </Button>
          </>
        }
        visual={
          <IndexCard
            label={`INDEX / ${total} DISCIPLINES`}
            navLabel="Technologies on this page"
            items={page.items.map((it) => ({ href: `#${it.id}`, iconName: it.iconName, title: it.title, meta: it.tag }))}
          />
        }
      />

      {page.items.map((it, i) => {
        const n = String(i + 1).padStart(2, "0");
        const flip = i % 2 === 1;
        const { Fig, label } = FIGS[it.id];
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
                <p className={`eyebrow ${t.tag}`}>{it.tag}</p>
                <h2 id={`${it.id}-title`} className={`h2 ${s.title} ${t.title}`}>
                  {it.title}
                </h2>
              </Reveal>

              <Reveal className={s.body} delay={0.06}>
                <p className={s.text}>{it.text}</p>
                <ul className={t.specs}>
                  {it.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className={s.visual} delay={0.12}>
                <Frame label={`FIG. ${n} / ${label.toUpperCase()}`} className={s.plate}>
                  <div className={t.stage}>
                    <Fig />
                  </div>
                </Frame>
              </Reveal>
            </div>
          </section>
        );
      })}

      <section className={`section section--white ${t.arch}`} aria-labelledby="architecture-title">
        <div className="container">
          <Reveal>
            <div className={t.archHead}>
              <p className="eyebrow">{`${String(page.items.length + 1).padStart(2, "0")} / Architecture`}</p>
              <h2 id="architecture-title" className="h2">
                {arch.title}
              </h2>
              <p className="lead">{arch.alt}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ol className={t.chain}>
              {arch.nodes.map((node, i) => (
                <li key={node.id} className={t.node}>
                  <span className={t.nIdx}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={t.nIcon}>
                    <Icon name={NODE_ICON[node.id]} size={24} />
                  </span>
                  <div className={t.nText}>
                    <h3 className={t.nLabel}>{node.label}</h3>
                    <p className={t.nCap}>{node.caption}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <CtaBand {...page.cta} lines={cta.lines} />
    </>
  );
}
