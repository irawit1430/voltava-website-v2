/** FIG. 03: CAN. Four nodes on a terminated twisted pair, and the differential waveform they actually put on it. */
import f from "./figures.module.css";

const BITS = [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1]; // 0 = dominant, 1 = recessive
const X0 = 66;
const BW = 35;
const LEVEL = { hi: 192, mid: 232, lo: 272, d1: 316, d0: 352 };
const NODES = [
  { x: 120, label: "BMS" },
  { x: 220, label: "Charger" },
  { x: 320, label: "Vehicle" },
  { x: 420, label: "Fleet" },
];

// square-wave path: y for each bit from `pick`
function wave(pick) {
  let d = `M${X0} ${pick(BITS[0])}`;
  BITS.forEach((b, i) => {
    const x = X0 + BW * i;
    d += `${i ? ` V${pick(b)}` : ""} H${x + BW}`;
  });
  return d;
}

export default function CanFig() {
  const h = wave((b) => (b ? LEVEL.mid : LEVEL.hi));
  const l = wave((b) => (b ? LEVEL.mid : LEVEL.lo));
  const diff = wave((b) => (b ? LEVEL.d0 : LEVEL.d1));
  return (
    <svg className={f.fig} viewBox="0 0 520 400" role="img" aria-label="CAN bus: four nodes share a terminated twisted pair, CAN high and CAN low. Below, the two signals sit at 2.5 volts for a 1 bit and split to 3.5 and 1.5 volts for a 0 bit, and the receiver reads their difference.">
      {/* bus */}
      <line x1="60" y1="52" x2="460" y2="52" className={f.lnGreen} strokeWidth="2" />
      <line x1="60" y1="76" x2="460" y2="76" className={f.lnBlue} strokeWidth="2" />
      <path d="M60 52 H460" className={f.flow} />
      <path d="M460 76 H60" className={f.flow} style={{ stroke: "var(--blue)" }} />
      {[60, 460].map((x) => (
        <g key={x}>
          <line x1={x} y1="52" x2={x} y2="58" className={f.ln} />
          <rect x={x - 6} y="58" width="12" height="12" className={f.box} strokeWidth="1.25" />
          <line x1={x} y1="70" x2={x} y2="76" className={f.ln} />
        </g>
      ))}
      <text x="60" y="38" className={f.tm}>120 Ω</text>
      <text x="460" y="38" className={`${f.tm} ${f.end}`}>120 Ω</text>
      <text x="472" y="56" className={f.tm} style={{ fontSize: "9px" }}>CAN_H</text>
      <text x="472" y="80" className={f.tm} style={{ fontSize: "9px" }}>CAN_L</text>
      {NODES.map((n) => (
        <g key={n.x}>
          <line x1={n.x - 9} y1="52" x2={n.x - 9} y2="106" className={f.lnGreen} />
          <line x1={n.x + 9} y1="76" x2={n.x + 9} y2="106" className={f.lnBlue} />
          <circle cx={n.x - 9} cy="52" r="3" className={f.dot} />
          <circle cx={n.x + 9} cy="76" r="3" className={f.dot} />
          <rect x={n.x - 34} y="106" width="68" height="34" rx="9" className={f.box} />
          <text x={n.x} y="127" className={`${f.tk} ${f.mid}`}>{n.label}</text>
        </g>
      ))}

      {/* waveform */}
      <text x="66" y="172" className={f.tm}>Differential signalling</text>
      <line x1="266" y1="169" x2="292" y2="169" className={f.lnGreen} strokeWidth="2" />
      <text x="298" y="172" className={f.t}>H</text>
      <line x1="316" y1="169" x2="342" y2="169" className={f.lnBlue} strokeWidth="2" />
      <text x="348" y="172" className={f.t}>L</text>
      {[["3.5 V", LEVEL.hi], ["2.5 V", LEVEL.mid], ["1.5 V", LEVEL.lo]].map(([lab, y]) => (
        <g key={lab}>
          <line x1={X0} y1={y} x2={X0 + BW * BITS.length} y2={y} className={f.lnSoft} strokeDasharray="2 4" />
          <text x="58" y={Number(y) + 3.5} className={`${f.tm} ${f.end}`} style={{ fontSize: "9px" }}>{lab}</text>
        </g>
      ))}
      <path d={l} className={f.lnBlue} strokeWidth="2" />
      <path d={h} className={f.lnGreen} strokeWidth="2" />

      <text x="66" y="302" className={f.tm}>H − L</text>
      {BITS.map((b, i) => !b && <rect key={i} x={X0 + BW * i} y={LEVEL.d1} width={BW} height={LEVEL.d0 - LEVEL.d1} fill="var(--volt-soft)" />)}
      <line x1={X0} y1={LEVEL.d0} x2={X0 + BW * BITS.length} y2={LEVEL.d0} className={f.lnSoft} />
      <path d={diff} className={f.ln} strokeWidth="2" />
      <text x="58" y={LEVEL.d1 + 3.5} className={`${f.tm} ${f.end}`} style={{ fontSize: "9px" }}>2 V</text>
      <text x="58" y={LEVEL.d0 + 3.5} className={`${f.tm} ${f.end}`} style={{ fontSize: "9px" }}>0 V</text>
      {BITS.map((b, i) => (
        <text key={i} x={X0 + BW * i + BW / 2} y="378" className={`${b ? f.tm : f.tg} ${f.mid}`}>{b}</text>
      ))}

      {/* scan cursor */}
      <g className={f.scan}>
        <line x1="0" y1="184" x2="0" y2="362" stroke="var(--volt)" strokeWidth="2" strokeDasharray="4 3" />
        <path d="M-5 180 H5 L0 188 Z" className={f.volt} stroke="var(--ink)" strokeWidth="1" />
      </g>
    </svg>
  );
}
