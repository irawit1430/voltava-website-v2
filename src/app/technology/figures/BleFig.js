/** FIG. 04: BLE. Rings radiate from the BMS to a phone; the phone shows an (illustrative) live pack view. */
import f from "./figures.module.css";

const RINGS = [0, 1, 2]; // staggered by 0.9s in CSS

export default function BleFig() {
  return (
    <svg className={f.fig} viewBox="0 0 520 400" role="img" aria-label="Bluetooth Low Energy: signal rings radiate from the BMS to a phone that shows live pack data and a firmware update in progress, over an encrypted link.">
      {/* rings, behind everything */}
      {RINGS.map((i) => (
        <circle key={i} cx="152" cy="204" r="150" className={`${f.ring} ${f[`ring${i}`]}`} />
      ))}

      {/* link */}
      <path d="M152 197 H338" className={f.lnSoft} />
      <path d="M152 197 H338" className={f.flow} />
      <path d="M338 211 H152" className={f.lnSoft} />
      <path d="M338 211 H152" className={f.flow} style={{ stroke: "var(--blue)" }} />

      {/* BMS */}
      <rect x="40" y="166" width="112" height="76" rx="12" className={f.dark} />
      <rect x="40" y="166" width="112" height="14" rx="12" fill="#26352d" />
      <rect x="62" y="186" width="68" height="40" rx="8" fill="var(--volt)" />
      <path d="M100 191 l-13 20 h9 l-4 13 15-22 h-9 z" fill="var(--ink)" opacity="0.85" />
      <circle cx="54" cy="173" r="3" fill="var(--volt)" />
      <text x="96" y="264" className={`${f.tk} ${f.mid}`}>BMS</text>

      {/* phone */}
      <rect x="338" y="72" width="112" height="256" rx="24" className={f.dark} />
      <rect x="346" y="82" width="96" height="236" rx="17" className={f.screen} />
      <rect x="376" y="88" width="36" height="6" rx="3" fill="#26352d" />
      <text x="394" y="122" className={`${f.tw} ${f.mid}`} style={{ fontSize: "8.5px", fill: "#94a99c" }}>Live pack</text>
      <circle cx="394" cy="170" r="29" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="6" />
      <circle cx="394" cy="170" r="29" fill="none" stroke="var(--volt)" strokeWidth="6" strokeLinecap="round" pathLength="100" strokeDasharray="72 100" transform="rotate(-90 394 170)" />
      <text x="394" y="176" className={`${f.tw} ${f.mid}`} style={{ fontSize: "15px", fontFamily: "var(--font-display)", letterSpacing: "-0.02em", textTransform: "none" }}>72%</text>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="358" y={222 + i * 16} width="72" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
          <rect x="358" y={222 + i * 16} width={[58, 52, 62][i]} height="6" rx="3" fill="var(--volt)" opacity={[1, 0.8, 0.9][i]} />
        </g>
      ))}
      <text x="358" y="286" className={f.tw} style={{ fontSize: "8.5px", fill: "#94a99c" }}>OTA</text>
      <rect x="380" y="279" width="50" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
      <rect x="380" y="279" width="30" height="6" rx="3" fill="var(--volt)" className={f.breathe} />

      {/* chips */}
      <g>
        <rect x="192" y="34" width="76" height="24" rx="12" className={f.box} strokeWidth="1.25" />
        <text x="230" y="50" className={`${f.tk} ${f.mid}`}>BLE 5.0</text>
      </g>
      <g>
        <rect x="150" y="332" width="148" height="24" rx="12" className={f.boxSoft} />
        <text x="224" y="348" className={`${f.tg} ${f.mid}`}>Encrypted pairing</text>
      </g>
      <g>
        <rect x="316" y="344" width="156" height="24" rx="12" className={f.box} strokeWidth="1.25" />
        <text x="394" y="360" className={`${f.tk} ${f.mid}`}>iOS + Android SDK</text>
      </g>
      <text x="40" y="396" className={f.tm}>Illustrative data</text>
    </svg>
  );
}
