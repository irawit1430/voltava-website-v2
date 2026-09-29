/**
 * DeviceScreen: dark "device screen" frame for dashboards on the light page (the only dark surface besides the hardware).
 * Props: title (mono title-bar text), label (chip text, default "Illustrative data"; pass "" or null to hide it),
 *        children, className, dense (tighter padding), ...native div props.
 * Inside, children can use these CSS variables (dark-mode-local, defined on the frame):
 *   --ds-text (primary text)  --ds-muted (captions, 7:1 on the screen)  --ds-line (hairlines)  --ds-panel (raised tile bg)
 *   --ds-accent (lime)  --ds-warn  --ds-danger
 * h1-h4 and <strong> inside are recoloured to --ds-text; Sparkline and Gauge pick --ds-accent / --ds-text / --ds-muted automatically.
 * The frame is overflow:hidden and has min-width:0, so it is safe as a grid/flex child.
 * Server component.
 */
import styles from "./DeviceScreen.module.css";

export default function DeviceScreen({ title, label = "Illustrative data", children, className = "", dense = false, ...rest }) {
  return (
    <div role="group" aria-label={title || undefined} className={`${styles.screen} ${dense ? styles.dense : ""} ${className}`} {...rest}>
      <div className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {title && <span className={styles.title}>{title}</span>}
        {label && (
          <span className={styles.chip}>
            <i aria-hidden="true" />
            {label}
          </span>
        )}
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
