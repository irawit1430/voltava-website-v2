/**
 * BatteryPeople (home 04): where the scooters come from. Voltava's existing electronics (BMS, charging, storage) as three product tiles.
 * Server component. Data: productList in @/data/products (real product pages), no new claims about the scooters.
 */
import Link from "next/link";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import ProductImage from "@/components/ui/ProductImage";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { productList } from "@/data/products";
import styles from "./BatteryPeople.module.css";

const PICKS = ["72v-120a-smart-bms", "dc-fast-chargers", "48v-ess-smart-bms"];
const tiles = PICKS.map((slug) => productList.find((p) => p.slug === slug)).filter(Boolean);

export default function BatteryPeople() {
  return (
    <section className={styles.section} id="battery-people" aria-label="Made by battery people">
      <div className="container">
        <div className={styles.layout}>
          <Reveal className={styles.copy}>
            <SectionHead
              index="04"
              label="Where it comes from"
              title={
                <>
                  Made by <span className="hl">battery people</span>.
                </>
              }
              lead="Voltava Energy Systems designs battery management, charging and energy storage electronics in Delhi NCR. The scooters grow out of that work."
            />
            <Button href="/products" variant="dark">
              See our electronics
            </Button>
          </Reveal>

          <ul className={styles.tiles}>
            {tiles.map((p, n) => (
              <Reveal as="li" key={p.slug} i={n} delay={0.1}>
                <Link href={`/products/${p.slug}`} className={styles.tile}>
                  <ProductImage
                    src={p.image}
                    alt=""
                    width={1254}
                    height={1254}
                    sizes="(min-width: 1000px) 16vw, 40vw"
                    className={styles.img}
                  />
                  <span className={styles.row}>
                    <span className={styles.title}>{p.title}</span>
                    <Icon name="ArrowUpRight" size={18} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
