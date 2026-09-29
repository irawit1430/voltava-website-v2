/**
 * CompareTable: side-by-side spec comparison of the battery management products, built from productData.specs.
 * A product is included when it lists a "Nominal Voltage" spec (the BMS family). A missing spec renders as an en dash.
 * Server component; the wrapper scrolls sideways on narrow screens and the row headers stay pinned.
 */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import ProductImage from "@/components/ui/ProductImage";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import productData, { productList } from "@/data/products";
import styles from "./products.module.css";

// label: row heading. keys: spec labels that feed it (products word the same spec differently). list: split "A, B, C" into chips.
// bar: draw a relative bar from the leading number, so currents can be compared at a glance.
const ROWS = [
  { label: "Nominal voltage", keys: ["Nominal Voltage"] },
  { label: "Continuous current", keys: ["Max Continuous Current", "Max Current"], bar: true },
  { label: "Peak current", keys: ["Peak Current"], bar: true },
  { label: "Balance current", keys: ["Balance Current"], bar: true },
  { label: "Communication", keys: ["Communication"], list: true },
  { label: "Operating temp", keys: ["Operating Temp"] },
  { label: "Protection", keys: ["Protection"], list: true },
  { label: "Certifications", keys: ["Certifications", "Compliance"], list: true },
];

const spec = (slug, keys) => productData[slug].specs.find((s) => keys.includes(s.label))?.value;
const num = (v) => {
  const m = /-?\d+(\.\d+)?/.exec(v ?? "");
  return m ? parseFloat(m[0]) : null;
};

export default function CompareTable() {
  const cols = productList.filter((p) => spec(p.slug, ["Nominal Voltage"]));
  return (
    <section className={`section section--white ${styles.compare}`} id="compare" aria-labelledby="compare-title">
      <div className="container">
        <SectionHead
          index="02"
          label="Compare"
          title={
            <span id="compare-title">
              BMS <span className="hl">side by side</span>
            </span>
          }
          lead="Voltage, current, communication, temperature and protection for each battery management system, straight from its specification table."
        />
        <Reveal>
          <div className={styles.tableWrap} role="region" aria-label="Battery management system comparison table, scrolls sideways on small screens" tabIndex={0}>
            <table className={styles.table}>
              <caption className="sr-only">Specification comparison of Voltava battery management systems</caption>
              <thead>
                <tr>
                  <th scope="col" className={styles.corner}>
                    <span className={styles.rowHead}>Specification</span>
                  </th>
                  {cols.map((p) => (
                    <th scope="col" key={p.slug} className={styles.colHead}>
                      <Link href={`/products/${p.slug}`} className={styles.colLink}>
                        <span className={styles.thumb}>
                          <ProductImage src={p.image} alt="" width={1254} height={1254} sizes="72px" className={styles.thumbImg} />
                        </span>
                        <span className={styles.colText}>
                          <span className={styles.colName}>{p.title}</span>
                          <span className={styles.colPurpose}>{p.purpose}</span>
                        </span>
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => {
                  const vals = cols.map((p) => spec(p.slug, row.keys));
                  const max = row.bar ? Math.max(...vals.map((v) => num(v) ?? 0)) : 0;
                  return (
                    <tr key={row.label}>
                      <th scope="row" className={styles.rowTh}>
                        <span className={styles.rowHead}>{row.label}</span>
                      </th>
                      {vals.map((v, i) => (
                        <td key={cols[i].slug} className={styles.cell}>
                          {!v ? (
                            <span className={styles.none} aria-label="Not listed">
                              &ndash;
                            </span>
                          ) : row.list ? (
                            <ul className={styles.tags}>
                              {v.split(",").map((t) => (
                                <li key={t}>{t.trim()}</li>
                              ))}
                            </ul>
                          ) : (
                            <>
                              <span className={styles.val}>{v}</span>
                              {row.bar && num(v) && max > 0 && (
                                <span className={styles.bar} aria-hidden="true">
                                  <i style={{ width: `${(num(v) / max) * 100}%` }} />
                                </span>
                              )}
                            </>
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
                <tr>
                  <th scope="row" className={styles.rowTh}>
                    <span className={styles.rowHead}>Details</span>
                  </th>
                  {cols.map((p) => (
                    <td key={p.slug} className={styles.cell}>
                      <Link href={`/products/${p.slug}`} className={styles.viewLink}>
                        Full specification
                        <Icon name="ArrowUpRight" size={16} />
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>
        <p className={styles.swipe} aria-hidden="true">
          Swipe sideways to compare
        </p>
      </div>
    </section>
  );
}
