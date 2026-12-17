// /products: hero with the range lineup, filterable product grid, BMS comparison table, custom-configuration CTA.
import Frame from "@/components/ui/Frame";
import PageHero from "@/components/ui/PageHero";
import ProductImage from "@/components/ui/ProductImage";
import CtaBand from "@/components/ui/CtaBand";
import productData from "@/data/products";
import { productsPage } from "@/data/pages";
import { pageSeo, ogDefault } from "@/data/site";
import ProductBrowser from "./ProductBrowser";
import CompareTable from "./CompareTable";
import styles from "./products.module.css";

const { title, description } = pageSeo.products;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/products" },
  openGraph: { title, description, url: "/products", type: "website", images: ogDefault },
  twitter: { card: "summary_large_image", title, description, images: ogDefault },
};

// Three renders staged together; decorative, the named products follow in the grid
const LINEUP = [
  { slug: "72v-200a-premium-bms", cls: styles.s1 },
  { slug: "dc-fast-chargers", cls: styles.s2 },
  { slug: "battery-telematics-unit", cls: styles.s3 },
];

export default function ProductsPage() {
  const h = productsPage.hero;
  return (
    <>
      <PageHero
        eyebrow={h.eyebrow}
        title={h.title}
        text="Products in development. Specifications are design targets pending validation. Contact us to discuss your application and availability."
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        visual={
          <Frame label="FIG. 00 / THE RANGE" aria-hidden="true">
            <div className={styles.lineup}>
              {LINEUP.map(({ slug, cls }, i) => (
                <ProductImage
                  key={slug}
                  src={productData[slug].image}
                  alt=""
                  width={1254}
                  height={1254}
                  priority={i === 0}
                  sizes="(min-width: 1000px) 380px, 60vw"
                  className={`${styles.shot} ${cls}`}
                />
              ))}
            </div>
            <span className={styles.figNote}>Concept renders</span>
          </Frame>
        }
      />
      <ProductBrowser />
      <CompareTable />
      <CtaBand {...productsPage.cta} />
    </>
  );
}
