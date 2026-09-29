import Frame from "@/components/ui/Frame";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import styles from "./not-found.module.css";

export const metadata = {
  title: "Page not found | Voltava",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className={`${styles.wrap} bp-grid`}>
      <span className={styles.ghost} aria-hidden="true">
        404
      </span>
      <div className={`container ${styles.inner}`}>
        <Logo variant="mark" className={styles.mark} />
        <p className="eyebrow">Error / 404</p>
        <h1 className="display">
          This circuit is <span className="hl">open</span>.
        </h1>
        <p className="lead">The page you are looking for has moved, or never existed. Head back to a live route.</p>

        <Frame label="Status" className={styles.readout}>
          <dl>
            <div>
              <dt>Signal</dt>
              <dd>Lost</dd>
            </div>
            <div>
              <dt>Route</dt>
              <dd>404 / Not found</dd>
            </div>
            <div>
              <dt>Fix</dt>
              <dd>Return home</dd>
            </div>
          </dl>
        </Frame>

        <div className={styles.actions}>
          <Button href="/">Back to home</Button>
          <Button href="/products" variant="ghost">
            Browse products
          </Button>
        </div>
      </div>
    </section>
  );
}
