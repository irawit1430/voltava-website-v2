/**
 * FleetIntelligenceSection (home 07): copy + four feature points on the light page, then a large dark device screen with the
 * illustrative fleet dashboard (the contrast moment). Server component; only <FleetDashboard> is client code.
 * Data: fleetIntelligence in src/data/home. The dot-matrix India map is built once here, at module load.
 */
import Button from "@/components/ui/Button";
import DeviceScreen from "@/components/ui/DeviceScreen";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { fleetIntelligence } from "@/data/home";
import FleetDashboard from "./FleetDashboard";
import { buildMap } from "./fleetMap";
import styles from "./FleetIntelligenceSection.module.css";

const { dashboard } = fleetIntelligence;
const MAP = buildMap(dashboard.mapBounds, dashboard.vehicles);

export default function FleetIntelligenceSection() {
  const { index, label, title, text, features, cta } = fleetIntelligence;

  return (
    <section className={`section section--mint ${styles.section}`} id="fleet">
      <div className="container">
        <div className={styles.top}>
          <Reveal className={styles.head}>
            <SectionHead index={index} label={label} title={title} lead={text} />
          </Reveal>

          <ul className={styles.features}>
            {features.map((f, i) => (
              <Reveal as="li" key={f.title} i={i} className={styles.feature}>
                <span className={styles.fIcon}>
                  <Icon name={f.iconName} size={20} />
                </span>
                <h3 className={styles.fTitle}>{f.title}</h3>
                <p className={styles.fText}>{f.text}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal className={styles.cta} delay={0.1}>
            <Button href={cta.href}>{cta.label}</Button>
          </Reveal>
        </div>

        <Reveal y={48} duration={1} className={styles.stage}>
          <DeviceScreen title={dashboard.title} label={dashboard.label} className={styles.screen}>
            <FleetDashboard dashboard={dashboard} map={MAP} />
          </DeviceScreen>
          <p className={styles.fig}>
            <span>FIG. {index}</span> / {dashboard.title}, {dashboard.label.toLowerCase()}. Every value on this screen is sample data, not customer data.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
