import Image from "next/image";
import Button from "@/components/ui/Button";
import CtaBand from "@/components/ui/CtaBand";
import Frame from "@/components/ui/Frame";
import Icon from "@/components/ui/Icon";
import Marquee from "@/components/ui/Marquee";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import SpotlightCard from "@/components/ui/SpotlightCard";
import VideoLoop from "@/components/ui/VideoLoop";
import { aboutPage as a } from "@/data/pages";
import { contact, pageSeo, taglines, values, ogDefault } from "@/data/site";
import styles from "./about.module.css";

const { title, description } = pageSeo.about;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about", siteName: "Voltava Energy Systems", locale: "en_IN", type: "website", images: ogDefault },
};

// The business-card values carry no icon in the data, so they get one here
const VALUE_ICON = { safe: "ShieldCheck", reliable: "Gauge", sustainable: "Sun", "future-ready": "Rocket" };

// Splits "a b c" into ["a b ", "c"] so the last word can take the lime highlight
const splitLast = (text) => {
  const at = text.lastIndexOf(" ");
  return at < 0 ? ["", text] : [text.slice(0, at + 1), text.slice(at + 1)];
};

const tickerItems = [taglines.card[0], taglines.card[2], taglines.pillars, taglines.india].map((line, i) => (
  <span key={line} className={`${styles.tick} ${i % 2 ? styles.tickAlt : ""}`}>
    {line}
    <Icon name="Zap" size={28} strokeWidth={1.5} className={styles.tickBolt} />
  </span>
));

export default function AboutPage() {
  const [storyLead, storyAccent] = splitLast(a.story.title);
  const [valuesLead, valuesAccent] = splitLast(a.values.title);

  return (
    <>
      <PageHero
        eyebrow={a.hero.eyebrow}
        title={a.hero.title}
        text={a.hero.text}
        actions={
          <>
            <Button href="/products">Explore Products</Button>
            <Button href="/careers" variant="ghost">
              View Careers
            </Button>
          </>
        }
        visual={
          <Frame label="FIG. 01 / CONCEPT RENDER" className={styles.heroFrame}>
            <VideoLoop
              src="/media/video/energy-flow.mp4"
              poster="/media/video/energy-flow-poster.webp"
              className={styles.heroVideo}
              alt="Close-up of a circuit board with lime current traces lighting up"
            />
          </Frame>
        }
      />

      {/* 01 / story */}
      <section className={`section ${styles.story}`} aria-labelledby="story-title">
        <div className="container">
          <Reveal as="p" className="eyebrow">
            {a.story.index} / {a.story.label}
          </Reveal>
          <Reveal as="h2" id="story-title" className={styles.statement}>
            {storyLead}
            <span className="hl">{storyAccent}</span>
          </Reveal>

          <div className={styles.storyGrid}>
            <Reveal as="dl" className={styles.facts}>
              <div>
                <dt>Based in</dt>
                <dd>{contact.address.display}</dd>
              </div>
              <div>
                <dt>Led by</dt>
                <dd>
                  {a.founder.name}
                  <span>{a.founder.role}</span>
                </dd>
              </div>
            </Reveal>
            <div className={styles.storyText}>
              {a.story.paragraphs.map((p, i) => (
                <Reveal as="p" key={p} i={i + 1} className={i === 0 ? styles.storyLead : undefined}>
                  {p}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className={styles.ticker}>
        <Marquee items={tickerItems} speed={60} gap={56} />
      </div>

      {/* 02 / mission + vision */}
      <section className={`section ${styles.mvSection}`}>
        <div className="container">
          <Reveal className={styles.mv}>
            {[
              { id: "mission", label: "Mission", text: a.mission, icon: "Target" },
              { id: "vision", label: "Vision", text: a.vision, icon: "Eye" },
            ].map((c, i) => (
              <section key={c.id} className={styles.mvCol} aria-labelledby={`${c.id}-title`}>
                <div className={styles.mvHead}>
                  <h2 id={`${c.id}-title`} className="eyebrow">
                    02.{i + 1} / {c.label}
                  </h2>
                  <span className={styles.mvIcon}>
                    <Icon name={c.icon} size={22} />
                  </span>
                </div>
                <p className={styles.mvText}>{c.text}</p>
              </section>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 03 / pillars: asymmetric bento */}
      <section className="section section--mint" aria-labelledby="pillars-title">
        <div className="container">
          <Reveal>
            <SectionHead
              index="03"
              label="Pillars"
              title={
                <span id="pillars-title">
                  Six pillars behind every <span className="hl">product</span>
                </span>
              }
            />
          </Reveal>
          <div className={styles.bento}>
            {a.pillars.map((p, i) => {
              const feature = i === 0 || i === a.pillars.length - 1;
              return (
                <Reveal key={p.id} i={i % 3} className={feature ? styles.span2 : undefined}>
                  <SpotlightCard as="article" className={`${styles.tile} ${feature ? styles.feature : ""}`}>
                    <div className={styles.tileTop}>
                      <span className={styles.tileIcon}>
                        <Icon name={p.iconName} size={22} />
                      </span>
                      <span className={styles.tileNo}>P/{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className={styles.tileTitle}>{p.title}</h3>
                    <p className={styles.tileText}>{p.text}</p>
                    {feature && <Icon name={p.iconName} size={220} strokeWidth={0.75} className={styles.tileMark} />}
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04 / values */}
      <section className="section section--white" aria-labelledby="values-title">
        <div className="container">
          <Reveal>
            <SectionHead
              index="04"
              label="Values"
              title={
                <span id="values-title">
                  {valuesLead}
                  <span className="hl">{valuesAccent}</span>
                </span>
              }
            />
          </Reveal>
          <ol className={styles.values}>
            {values.map((v, i) => (
              <Reveal as="li" key={v.id} i={i} className={styles.value}>
                <div className={styles.valueTop}>
                  <span className={styles.valueNo}>{String(i + 1).padStart(2, "0")}</span>
                  <Icon name={VALUE_ICON[v.id]} size={22} className={styles.valueIcon} />
                </div>
                <h3 className={styles.valueWord}>{v.label}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </ol>

          <ul className={styles.principles} aria-label="Principles">
            {a.values.items.map((v, i) => (
              <Reveal as="li" key={v.title} i={i} className={styles.principle}>
                <Icon name={v.iconName} size={20} className={styles.principleIcon} />
                <div>
                  <h4>{v.title}</h4>
                  <p>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 / founder */}
      <section className="section" aria-labelledby="founder-name">
        <div className="container">
          <Reveal>
            <article className={styles.founder}>
              <Frame label="FOUNDER" className={styles.portrait} style={{ "--frame-bg": "var(--bg-mint)" }}>
                <Image
                  src={a.founder.photo}
                  alt={`${a.founder.name}, ${a.founder.role} of Voltava Energy Systems`}
                  width={308}
                  height={308}
                  sizes="168px"
                  className={styles.avatar}
                />
              </Frame>
              <div className={styles.founderBody}>
                <p className="eyebrow">05 / Leadership</p>
                <h2 id="founder-name" className={styles.founderName}>
                  {a.founder.name}
                </h2>
                <p className={styles.founderRole}>{a.founder.role}</p>
                <p className={styles.founderBio}>{a.founder.bio}</p>
                <ul className={styles.founderLinks}>
                  <li>
                    <a href={contact.email.href}>
                      <Icon name="Mail" size={18} />
                      {contact.email.display}
                    </a>
                  </li>
                  <li>
                    <a href={contact.phone.href}>
                      <Icon name="Phone" size={18} />
                      {contact.phone.display}
                    </a>
                  </li>
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <CtaBand {...a.cta} />
    </>
  );
}
