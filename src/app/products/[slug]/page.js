// /products/[slug]: product detail. Server page; client bits are the hero stage (photo / 3D), the sticky sub-nav,
// the thermal graphic and the gallery's "open 3D" button.
import { notFound } from "next/navigation";
import Link from "next/link";
import Button from "@/components/ui/Button";
import CtaBand from "@/components/ui/CtaBand";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import ProductImage from "@/components/ui/ProductImage";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import SpotlightCard from "@/components/ui/SpotlightCard";
import productData, { productFamilies, productList } from "@/data/products";
import { cta } from "@/data/home";
import { contact, seo } from "@/data/site";
import ProductCard from "../ProductCard";
import DashboardPanel from "./DashboardPanel";
import ProductStage from "./ProductStage";
import SubNav from "./SubNav";
import ThermalRange from "./ThermalRange";
import { CROPS, industriesFor, relatedProducts, splitTitle, tempRange } from "./lib";
import styles from "./productDetail.module.css";

export async function generateStaticParams() {
  return Object.keys(productData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = productData[slug];
  if (!product) return {};
  const { title } = product.seo;
  const description = product.title + " is in development at Voltava Energy. Explore proposed features and design targets for integration.";
  const url = `/products/${slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: seo.siteName, locale: seo.locale, type: "website", images: [{ url: product.image, width: 1254, height: 1254, alt: product.title }] },
    twitter: { card: "summary_large_image", title, description, images: [product.image] },
  };
}

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features" },
  { id: "specs", label: "Specs" },
  { id: "protocols", label: "Protocols" },
  { id: "safety", label: "Safety" },
  { id: "thermal", label: "Thermal" },
  { id: "applications", label: "Applications" },
  { id: "visuals", label: "Visuals" },
  { id: "dashboard", label: "Dashboard" },
];

// index + heading helper: every section is "NN / LABEL" then a display heading with one highlighted word
const num = (id) => String(NAV.findIndex((n) => n.id === id) + 1).padStart(2, "0");
const label = (id) => NAV.find((n) => n.id === id).label;

function Sec({ id, tone = "", children }) {
  return (
    <section id={id} className={`${styles.sec} ${tone ? styles[tone] : ""}`}>
      <div className="container">{children}</div>
    </section>
  );
}

const Head = ({ id, title, lead = undefined, className = "" }) => <SectionHead index={num(id)} label={label(id)} title={title} lead={lead} className={className} />;

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = productData[slug];
  if (!product) return notFound();

  const entry = productList.find((p) => p.slug === slug);
  const family = productFamilies.find((f) => f.id === entry.family);
  const range = tempRange(product.specs);
  const industries = industriesFor(slug);
  const crops = CROPS[slug];
  const glance = product.specs.slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.title + " — in development. Specifications are design targets.",
    image: `${seo.url}${product.image}`,
    category: family.title,
    brand: { "@type": "Brand", name: "Voltava" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <PageHero
        eyebrow={`${family.label} / ${family.title} · In development`}
        title={splitTitle(product.title)}
        text={
          <>
            <span className={styles.tagline}>{product.tagline}</span>
            <span className={styles.overview}>Proposed features and specifications are design targets pending testing and approval. {product.overview}</span>
          </>
        }
        crumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: product.title }]}
        actions={
          <>
            <Button href="/contact">Get a Quote</Button>
            <Button href="/contact" variant="ghost">
              Talk to Expert
            </Button>
            <Button href={contact.whatsapp.href} variant="ghost" arrow={false}>
              <Icon name="MessageCircle" size={18} />
              WhatsApp
            </Button>
          </>
        }
        visual={<ProductStage src={product.image} title={product.title} />}
      />

      <div className={styles.body}>
        <SubNav items={NAV} />

        {/* 01 Overview: the first four specs as instrument readouts */}
        <Sec id="overview">
          <Reveal>
            <Head
              id="overview"
              title={
                <>
                  Built for <span className="hl">{entry.purpose}</span>
                </>
              }
              lead={family.text}
            />
          </Reveal>
          <Reveal>
            <dl className={styles.readouts}>
              {glance.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Sec>

        {/* 02 Key features */}
        <Sec id="features" tone="white">
          <Reveal>
            <Head
              id="features"
              title={
                <>
                  Key <span className="hl">features</span>
                </>
              }
              lead={`What the ${product.title} does.`}
            />
          </Reveal>
          <ol className={styles.features}>
            {product.features.map((f, i) => (
              <Reveal as="li" i={i % 3} key={f.title}>
                <SpotlightCard className={styles.fCard}>
                  <span className={styles.fNum}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={styles.fTitle}>{f.title}</h3>
                  <p className={styles.fDesc}>{f.desc}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </ol>
        </Sec>

        {/* 03 Technical specifications */}
        <Sec id="specs">
          <div className={styles.split}>
            <Reveal>
              <Head
                id="specs"
                className={styles.flush}
                title={
                  <>
                    Technical <span className="hl">specifications</span>
                  </>
                }
                lead="Design specifications for this product. Items marked as targets may change before final release. Any row can be selected and copied."
              />
              <div className={styles.sideAction}>
                <Button href="/contact" variant="ghost" size="sm">
                  Ask about a configuration
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <table className={styles.specs}>
                <caption className="sr-only">Technical specifications of the {product.title}</caption>
                <tbody>
                  {product.specs.map((s) => (
                    <tr key={s.label}>
                      <th scope="row">{s.label}</th>
                      <td>{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </Sec>

        {/* 04 Communication protocols */}
        <Sec id="protocols" tone="mint">
          <div className={styles.split}>
            <Reveal>
              <Head
                id="protocols"
                className={styles.flush}
                title={
                  <>
                    Communication <span className="hl">protocols</span>
                  </>
                }
                lead={`${product.protocols.length} communication interface${product.protocols.length === 1 ? "" : "s"} on this unit, as listed in its specification.`}
              />
            </Reveal>
            <ul className={styles.protocols}>
              {product.protocols.map((p, i) => (
                <Reveal as="li" i={i} step={0.05} key={p}>
                  <span className={styles.dot} aria-hidden="true" />
                  {p}
                </Reveal>
              ))}
            </ul>
          </div>
        </Sec>

        {/* 05 Safety systems */}
        <Sec id="safety" tone="white">
          <Reveal>
            <Head
              id="safety"
              title={
                <>
                  Safety <span className="hl">systems</span>
                </>
              }
              lead={`Protection built into the ${product.title}.`}
            />
          </Reveal>
          <ul className={styles.safety}>
            {product.safety.map((s, i) => (
              <Reveal as="li" i={i % 3} step={0.06} key={s}>
                <span className={styles.shield}>
                  <Icon name="ShieldCheck" size={22} />
                </span>
                <span>{s}</span>
              </Reveal>
            ))}
          </ul>
        </Sec>

        {/* 06 Thermal protection */}
        <Sec id="thermal">
          <div className={`${styles.thermal} ${range ? styles.thermalRange : ""}`}>
            <Reveal>
              <Head
                id="thermal"
                className={styles.flush}
                title={
                  <>
                    Thermal <span className="hl">protection</span>
                  </>
                }
              />
              <ul className={styles.bullets}>
                {product.thermal.map((t) => (
                  <li key={t}>
                    <Icon name="Check" size={18} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            {range && (
              <Reveal delay={0.1}>
                <div className={styles.rangeCard}>
                  <ThermalRange min={range[0]} max={range[1]} />
                </div>
              </Reveal>
            )}
          </div>
        </Sec>

        {/* 07 Application industries */}
        <Sec id="applications" tone="mint">
          <Reveal>
            <Head
              id="applications"
              title={
                <>
                  Application <span className="hl">industries</span>
                </>
              }
              lead={`Where the ${product.title} is used.`}
            />
          </Reveal>
          <ul className={styles.apps}>
            {product.applications.map((a, i) => (
              <Reveal as="li" i={i} step={0.06} key={a}>
                <Link href="/industries" className={styles.app}>
                  {a}
                  <Icon name="ArrowUpRight" size={18} />
                </Link>
              </Reveal>
            ))}
          </ul>
          {industries.length > 0 && (
            <p className={styles.industryLinks}>
              <span>Industry pages</span>
              {industries.map((i) => (
                <Link key={i.slug} href={`/industries#${i.slug}`}>
                  {i.title}
                </Link>
              ))}
            </p>
          )}
        </Sec>

        {/* 08 Product visuals: the render plus two close-ups */}
        <Sec id="visuals" tone="white">
          <Reveal>
            <Head
              id="visuals"
              title={
                <>
                  Product <span className="hl">visuals</span>
                </>
              }
              lead={`Concept renders of the ${product.title}, with close-ups.`}
            />
          </Reveal>
          <div className={styles.gallery}>
            <Reveal className={`${styles.tile} ${styles.tileMain}`}>
              <ProductImage
                src={product.image}
                alt={`${product.title}, studio view (concept render)`}
                width={1254}
                height={1254}
                sizes="(min-width: 1000px) 700px, 92vw"
                className={styles.tileImg}
              />
              <span className={styles.tileLabel}>Studio view</span>
            </Reveal>
            {crops.slice(0, 2).map((c, i) => (
              <Reveal
                key={i}
                delay={0.08 * (i + 1)}
                className={`${styles.tile} ${styles.tileCrop}`}
                role="img"
                aria-label={`${product.title}, close-up ${i === 0 ? "A" : "B"} (concept render)`}
                style={{ "--img": `url(${product.image})`, "--fx": `${c.x}%`, "--fy": `${c.y}%` }}
              >
                <span className={styles.tileLabel}>Detail {i === 0 ? "A" : "B"}</span>
              </Reveal>
            ))}
          </div>
        </Sec>

        {/* 09 Dashboard visuals */}
        <Sec id="dashboard">
          <Reveal>
            <Head
              id="dashboard"
              title={
                <>
                  Dashboard <span className="hl">visuals</span>
                </>
              }
              lead={`Sample screens showing the kind of data the ${product.title} feeds. Values are illustrative.`}
            />
          </Reveal>
          <Reveal>
            <figure className={styles.dash}>
              <DashboardPanel slug={slug} product={product} />
              <figcaption>{product.dashboardNote}</figcaption>
            </figure>
          </Reveal>
        </Sec>
      </div>

      {/* Related */}
      <section className={`${styles.sec} ${styles.white}`} aria-labelledby="related-title">
        <div className="container">
          <Reveal>
            <SectionHead
              label="Keep exploring"
              title={
                <span id="related-title">
                  Related <span className="hl">products</span>
                </span>
              }
            />
          </Reveal>
          <ul className={styles.related}>
            {relatedProducts(slug).map((p, i) => (
              <Reveal as="li" i={i} key={p.slug} className={styles.relatedItem}>
                <ProductCard product={p} index={productList.indexOf(p)} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        eyebrow={product.title}
        title={`Interested in the ${product.title}?`}
        text="Get in touch with our team for pricing, samples and technical consultation."
        primary={{ label: "Get a Quote", href: "/contact" }}
        secondary={{ label: "View All Products", href: "/products" }}
        lines={cta.lines}
      />
    </>
  );
}
