/**
 * Scene: the layered backdrop of one scooter, split in two parts so the rider can stand between them.
 *   SceneBack  (z 1)  bg -> clouds -> ghost model name -> ground
 *   SceneFront (z 6)  the ground's flowery bottom edge, drawn in FRONT of the wheels
 * Props: m (item of src/data/scooters; m.scene picks the art style in `scenes`), fade (cross-fade in, used when switching models), priority (LCP image).
 * Clouds carry data-cloud: ScooterHero lets visitors drag them (offset in --gx / --gy). Server-safe (no hooks). Layers move by their own depth through the --mx / --my / --sy variables set on the stage (see ScooterHero).
 */
import Image from "next/image";
import { scenes, clouds } from "@/data/scooters";
import styles from "./Scene.module.css";

const dir = "/media/scooters";
const script = (name) => name[0] + name.slice(1).toLowerCase(); // CARGO -> Cargo

export function SceneBack({ m, fade = false, priority = false }) {
  const sc = scenes[m.scene];
  return (
    <div className={`${styles.back} ${fade ? styles.fade : ""}`} aria-hidden="true">
      <div className={`${styles.layer} ${styles.bg}`}>
        <Image src={`${dir}/${sc.bg}.webp`} alt="" fill priority={priority} sizes="100vw" className={styles.fill} />
      </div>

      {clouds.map((c) => (
        <Image
          key={c.n}
          src={`${dir}/${sc.clouds}-${c.n}.webp`}
          alt=""
          width={900}
          height={400}
          className={styles.cloud}
          data-cloud=""
          draggable={false}
          style={{ left: `${c.left}%`, top: `${c.top}%`, width: `${c.w}%`, "--d": c.depth, "--dur": `${c.dur}s` }}
        />
      ))}

      {sc.sparks?.map(([x, y], n) => (
        <i key={n} className={styles.spark} style={{ left: `${x}%`, top: `${y}%`, "--n": n }} />
      ))}

      {sc.ghost !== "baked" && (
        <div className={`${styles.ghost} ${sc.ghost === "script" ? styles.script : ""}`}>
          <span>{sc.ghost === "script" ? script(m.name) : m.name}</span>
        </div>
      )}

      <div className={`${styles.layer} ${styles.ground}`}>
        <Image src={`${dir}/${sc.ground}.webp`} alt="" fill priority={priority} sizes="100vw" className={styles.fillBottom} />
      </div>
    </div>
  );
}

export function SceneFront({ m, fade = false }) {
  const sc = scenes[m.scene];
  return (
    <div className={`${styles.layer} ${styles.groundFront} ${fade ? styles.fade : ""}`} aria-hidden="true">
      <Image src={`${dir}/${sc.ground}.webp`} alt="" fill sizes="100vw" className={styles.fillBottom} />
    </div>
  );
}
