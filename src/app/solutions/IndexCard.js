/**
 * IndexCard: hairline "table of contents" card used as the hero visual on Solutions and Technology.
 * Props: label (Frame caption), navLabel (aria-label), items [{ href, iconName, title, meta }].
 * Server component; rows are plain in-page anchors.
 */
import Link from "next/link";
import Frame from "@/components/ui/Frame";
import Icon from "@/components/ui/Icon";
import styles from "./IndexCard.module.css";

export default function IndexCard({ label, navLabel, items }) {
  return (
    <Frame label={label} className={styles.frame}>
      <nav aria-label={navLabel}>
        <ol className={styles.list}>
          {items.map((it, i) => (
            <li key={it.href}>
              <Link href={it.href} className={styles.row}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.icon}>
                  <Icon name={it.iconName} size={20} />
                </span>
                <span className={styles.text}>
                  <span className={styles.title}>{it.title}</span>
                  {it.meta && <span className={styles.meta}>{it.meta}</span>}
                </span>
                <Icon name="ArrowUpRight" size={18} className={styles.arrow} />
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </Frame>
  );
}
