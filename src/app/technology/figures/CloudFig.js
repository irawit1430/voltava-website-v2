/**
 * FIG. 06: cloud platform. Packs report over MQTT into the cloud; a fleet dashboard reads it back.
 * Every number comes from the labelled sample data in src/data/home (fleetIntelligence.dashboard): illustrative, not customer data.
 */
import { fleetIntelligence } from "@/data/home";
import f from "./figures.module.css";

const D = fleetIntelligence.dashboard;
const KPIS = ["online", "soc", "alerts"].map((id) => D.kpis.find((k) => k.id === id));
const TONE = { ok: "var(--green)", info: "var(--blue)", muted: "#7d8c83", warn: "var(--warn)", danger: "var(--danger)" };
const r = (n) => Math.round(n * 10) / 10;

// sparkline points for a KPI tile
function spark(trend, x, y, w, h) {
  const lo = Math.min(...trend);
  const hi = Math.max(...trend);
  const span = hi - lo || 1;
  return trend.map((v, i) => `${r(x + (w * i) / (trend.length - 1))},${r(y + h - (h * (v - lo)) / span)}`).join(" ");
}

const counts = Object.keys(D.statuses).map((k) => ({ key: k, ...D.statuses[k], n: D.vehicles.filter((v) => v.status === k).length }));
const NODES = [60, 160, 260, 360, 460];

export default function CloudFig() {
  return (
    <svg className={f.fig} viewBox="0 0 520 400" role="img" aria-label="Fleet platform: vehicle battery packs send telemetry over MQTT to the cloud, and a web dashboard shows fleet KPIs, per-vehicle state of charge and status counts. Illustrative data.">
      {/* dashboard window */}
      <rect x="20" y="10" width="480" height="200" rx="12" className={f.box} />
      <line x1="20" y1="40" x2="500" y2="40" className={f.lnSoft} />
      {[38, 52, 66].map((x) => (
        <circle key={x} cx={x} cy="25" r="3.5" fill={x === 66 ? "var(--volt)" : "#d5ddd7"} />
      ))}
      <text x="84" y="28.5" className={f.tm}>{D.title}</text>
      <text x="488" y="28.5" className={`${f.tg} ${f.end}`}>{D.label}</text>

      {KPIS.map((k, i) => {
        const x = 32 + i * 156;
        return (
          <g key={k.id}>
            <rect x={x} y="50" width="148" height="52" rx="8" className={f.boxBg} />
            <text x={x + 10} y="66" className={f.tm} style={{ fontSize: "9px" }}>{k.label}</text>
            <text x={x + 10} y="90" className={f.big}>{k.of ? `${k.value}/${k.of}` : `${k.value}${k.unit}`}</text>
            <polyline points={spark(k.trend, x + 84, 62, 52, 28)} className={f.lnGreen} strokeWidth="1.75" />
          </g>
        );
      })}

      <text x="32" y="122" className={f.tm} style={{ fontSize: "9px" }}>Pack SOC · {D.vehicles.length} vehicles</text>
      <line x1="32" y1="198" x2="304" y2="198" className={f.lnSoft} />
      {D.vehicles.map((v, i) => {
        const h = r((v.soc / 100) * 62);
        return <rect key={v.id} x={r(36 + i * 22.6)} y={r(198 - h)} width="15" height={h} rx="3" fill={TONE[D.statuses[v.status].tone]} opacity="0.85" />;
      })}
      {counts.map((c, i) => (
        <g key={c.key}>
          <circle cx="332" cy={r(136 + i * 15)} r="3.5" fill={TONE[c.tone]} />
          <text x="342" y={r(139.5 + i * 15)} className={f.t} style={{ fontSize: "9.5px" }}>{c.label}</text>
          <text x="488" y={r(139.5 + i * 15)} className={`${f.tk} ${f.end}`} style={{ fontSize: "9.5px" }}>{c.n}</text>
        </g>
      ))}

      {/* uplinks: packs -> cloud -> dashboard */}
      {NODES.map((x) => {
        const d = `M${x} 352 V334 H260 V314`;
        return (
          <g key={x}>
            <path d={d} className={f.lnSoft} />
            <path d={d} className={f.flow} />
          </g>
        );
      })}
      <path d="M260 258 V210" className={f.lnSoft} />
      <path d="M260 258 V210" className={f.flow} style={{ stroke: "var(--blue)" }} />

      {/* cloud */}
      <g transform="translate(219 246) scale(3.4)">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" fill="var(--volt-soft)" stroke="var(--green)" strokeWidth="0.5" strokeLinejoin="round" />
      </g>
      <text x="260" y="286" className={`${f.tg} ${f.mid}`}>MQTT · REST</text>

      {/* packs */}
      {NODES.map((x) => (
        <g key={x}>
          <rect x={x - 22} y="352" width="44" height="28" rx="8" className={f.box} strokeWidth="1.25" />
          <rect x={x - 11} y="361" width="19" height="10" rx="2" fill="none" stroke="var(--ink)" strokeWidth="1.25" />
          <rect x={x + 9} y="364" width="2.5" height="4" rx="1" className={f.dark} />
          <rect x={x - 9} y="363" width="10" height="6" rx="1" fill="var(--volt)" />
        </g>
      ))}
      <text x="20" y="396" className={f.tm}>Illustrative data</text>
    </svg>
  );
}
