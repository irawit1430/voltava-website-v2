/**
 * ProductCard: studio-photo card used by the listing grid and the "related products" row.
 * Props: product (an entry of productList), index (0-based position in the full range, shown as 01..06), priority (eager first image).
 * Server-safe (no hooks). The whole card is one link; the arrow chip lights up on hover / focus.
 */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import ProductImage from "@/components/ui/ProductImage";
import { productFamilies } from "@/data/products";
import { productsPage } from "@/data/pages";
import styles from "./productCard.module.css";

export default function ProductCard({ product, index = 0, priority = false }) {
  const family = productFamilies.find((f) => f.id === product.family);
  return (
    <Link href={`/products/${product.slug}`} className={styles.card}>
      <div className={styles.stage}>
        <span className={styles.tag}>{family?.label}</span>
        <span className={styles.idx} aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <ProductImage
          src={product.image}
          alt={`${product.title}, concept render`}
          width={1254}
          height={1254}
          priority={priority}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw"
          className={styles.img}
        />
      </div>
      <div className={styles.body}>
        <p className={styles.purpose}>{product.purpose}</p>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.blurb}>{product.short}</p>
        <ul className={styles.chips} aria-label="Key specifications">
          {product.chips.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <div className={styles.foot}>
          <span className={styles.more}>{productsPage.cardCta}</span>
          <span className={styles.arrow} aria-hidden="true">
            <Icon name="ArrowUpRight" size={18} />
          </span>
        </div>
      </div>
    </Link>
  );
}
