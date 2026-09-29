/**
 * FIG. 02: battery intelligence. Noisy, drifting raw SOC vs. the filtered estimate (+ a band), and an SOH forecast below.
 * Illustrative curves, drawn with plain arithmetic so server and client render identical numbers.
 */
import f from "./figures.module.css";

const N = 44;
// hand-typed jitter (px) so the "raw" trace looks like a real measurement
const NOISE = [0, 1.5, -1, 2, -2.5, 1, 3, -2, 2.5, -3, 1.5, 3.5, -2.5, 2, -4, 3, -1.5, 4.5, -3.5, 2, 5, -4, 3, -2, 5.5, -4.5, 3.5, -5, 6, -3.5, 4, -6, 5, -2.5, 6.5, -5, 4, -6.5, 7, -4, 5, -7, 6, -3, 0];

const r = (n) => Math.round(n * 10) / 10;
const idx = Array.from({ length: N + 1 }, (_, i) => i);
const ekf = idx.map((i) => {
  const t = i / N;
  return [r(56 + 440 * t), r(56 + 158.4 * (0.8 * t + 0.2 * t * t))];
});
const raw = ekf.map(([x, y], i) => [x, r(y + NOISE[i] + 10 * (i / N) * (i / N))]);
const pts = (a) => a.map((p) => `${p[0]},${p[1]}`).join(" ");
const d = (a) => `M${a.map((p) => `${p[0]} ${p[1]}`).join(" L")}`;

// SOH: history, forecast and a widening uncertainty cone
const hist = Array.from({ length: 31 }, (_, i) => {
  const t = i / 30;
  return [r(56 + 244 * t), r(306 + 22 * (0.4 * t + 0.6 * t * t))];
});
const fc = Array.from({ length: 25 }, (_, i) => {
  const t = i / 24;
  return [r(300 + 196 * t), r(328 + 30 * (0.5 * t + 0.5 * t * t)), r(2 + 15 * t)];
});
const cone = [...fc.map(([x, y, u]) => [x, r(y - u)]), ...[...fc].reverse().map(([x, y, u]) => [x, r(y + u)])];

export default function IntelligenceFig() {
  return (
    <svg className={f.fig} viewBox="0 0 520 400" role="img" aria-label="Chart: a noisy raw state-of-charge measurement drifts, while the Kalman-filtered estimate stays smooth inside a plus or minus two percent band. Below, a state-of-health curve continues into a dashed degradation forecast.">
      {/* legend */}
      <line x1="56" y1="24" x2="76" y2="24" stroke="#7d8c83" strokeWidth="1.5" />
      <text x="82" y="28" className={f.tm}>Raw</text>
      <line x1="126" y1="24" x2="146" y2="24" className={f.lnGreen} strokeWidth="2.5" />
      <text x="152" y="28" className={f.t}>EKF estimate</text>
      <rect x="262" y="18" width="20" height="12" rx="6" fill="var(--volt)" opacity="0.4" />
      <text x="288" y="28" className={f.t}>±2% band</text>

      {/* SOC plot */}
      {[56, 146, 236].map((y) => (
        <line key={y} x1="56" y1={y} x2="496" y2={y} className={f.lnSoft} />
      ))}
      {[["100%", 60], ["50%", 150], ["0%", 240]].map(([l, y]) => (
        <text key={l} x="46" y={y} className={`${f.tm} ${f.end}`}>{l}</text>
      ))}
      <text x="496" y="258" className={`${f.tm} ${f.end}`}>Time</text>
      <polyline points={pts(ekf)} fill="none" stroke="var(--volt)" strokeOpacity="0.32" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={pts(raw)} fill="none" stroke="#7d8c83" strokeWidth="1.25" strokeLinejoin="round" />
      <polyline points={pts(ekf)} className={f.lnGreen} strokeWidth="2.5" />
      <path d={d(ekf)} pathLength="1" className={f.blip} />

      {/* SOH plot */}
      <text x="56" y="290" className={f.tm}>SOH · degradation forecast</text>
      <line x1="56" y1="378" x2="496" y2="378" className={f.lnSoft} />
      <polygon points={pts(cone)} fill="var(--blue)" opacity="0.1" />
      <polyline points={pts(hist)} className={f.ln} />
      <polyline points={pts(fc)} className={f.lnBlue} strokeDasharray="5 5" />
      <line x1="300" y1="298" x2="300" y2="378" className={f.lnDash} />
      <circle cx="300" cy="328" r="4.5" className={f.dot} />
      <text x="300" y="294" className={`${f.tk} ${f.mid}`}>Now</text>
      <text x="496" y="316" className={`${f.tg} ${f.end}`}>Remaining useful life</text>
      <text x="496" y="396" className={`${f.tm} ${f.end}`}>Illustrative curves</text>
    </svg>
  );
}
