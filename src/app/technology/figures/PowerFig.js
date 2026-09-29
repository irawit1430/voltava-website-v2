/**
 * FIG. 05: power stage. A MOSFET half-bridge between pack rails, a gate driver, an inductor and load,
 * with the shunt feeding an over-current signal back to the driver. Current alternates high-side / freewheel.
 */
import f from "./figures.module.css";

const PHASE_A = "M36 150 V44 H252 V200 H440 V356 H36 V178"; // Q1 on: pack -> Q1 -> inductor -> load -> back
const PHASE_B = "M252 200 H440 V356 H252 V200"; // Q2 on: inductor current freewheels through the low side

export default function PowerFig() {
  return (
    <svg className={f.fig} viewBox="0 0 520 400" role="img" aria-label="Power stage schematic: a battery pack feeds a MOSFET half-bridge whose switch node drives an inductor and load. A gate driver switches the two MOSFETs and a shunt on the return rail feeds an over-current signal back to it. Current flows through the high-side switch, then freewheels through the low-side switch.">
      <defs>
        {/* N-MOSFET, drain (52,0) top, source (52,80) bottom, gate lead at (0,40), body diode on the right */}
        <g id="pw-mos">
          <path d="M0 40 H18 M18 22 V58 M26 18 V28 M26 34 V46 M26 52 V62 M26 22 H52 V0 M26 58 H52 V80 M26 40 H40 V58" className={f.ln} />
          <path d="M52 12 H76 V32 M76 48 V68 H52" className={f.ln} />
          <path d="M68 48 H84 L76 33 Z" className={f.dark} />
          <path d="M68 32 H84" className={f.ln} />
          <path d="M43 36 L34 40 L43 44 Z" className={f.dark} />
        </g>
      </defs>

      {/* rails + pack */}
      <path d="M36 44 H252 M252 356 H470 M36 178 V356 M36 44 V150" className={f.ln} />
      <path d="M24 150 H48 M30 158 H42 M24 170 H48 M30 178 H42" className={f.ln} strokeWidth="2.5" />
      <text x="56" y="154" className={f.tm}>+</text>
      <text x="56" y="182" className={f.tm}>−</text>
      <text x="16" y="210" className={f.tm}>Pack</text>

      {/* half-bridge */}
      <use href="#pw-mos" x="200" y="84" />
      <use href="#pw-mos" x="200" y="236" />
      <path d="M252 164 V236 M252 44 V84 M252 316 V356" className={f.ln} />
      <circle cx="252" cy="200" r="4" className={f.dot} />
      <text x="290" y="122" className={f.tk}>Q1</text>
      <text x="290" y="274" className={f.tk}>Q2</text>
      <text x="234" y="190" className={`${f.tm} ${f.end}`} style={{ fontSize: "9px" }}>SW</text>

      {/* inductor + load */}
      <path d="M252 200 H300" className={f.ln} />
      <path d="M300 200 a9 9 0 0 1 18 0 a9 9 0 0 1 18 0 a9 9 0 0 1 18 0 a9 9 0 0 1 18 0" className={f.ln} />
      <path d="M372 200 H440 V232 M440 296 V356" className={f.ln} />
      <rect x="416" y="232" width="48" height="64" rx="10" className={f.box} />
      <text x="440" y="268" className={`${f.tk} ${f.mid}`}>Load</text>

      {/* gate driver + PWM */}
      <text x="126" y="90" className={`${f.tm} ${f.mid}`}>PWM in</text>
      <path d="M92 122 H104 V106 H120 V122 H136 V106 H152 V122 M126 124 V140" className={f.ln} />
      <rect x="84" y="140" width="84" height="124" rx="12" className={f.boxSoft} />
      <text x="126" y="196" className={`${f.tg} ${f.mid}`}>Gate</text>
      <text x="126" y="212" className={`${f.tg} ${f.mid}`}>driver</text>
      <path d="M168 168 H184 V124 H200 M168 236 H184 V276 H200" className={f.ln} />

      {/* shunt + over-current sense */}
      <rect x="110" y="349" width="32" height="14" rx="2" className={f.box} strokeWidth="1.25" />
      <text x="126" y="384" className={`${f.tm} ${f.mid}`}>Shunt</text>
      <path d="M126 349 V264" className={f.lnGreen} strokeDasharray="4 4" />
      <text x="134" y="312" className={f.tg} style={{ fontSize: "9px" }}>OCP</text>

      {/* current: phase A (high side), phase B (freewheel) */}
      <g className={f.phaseA}>
        <path d={PHASE_A} className={f.flow} style={{ stroke: "var(--volt)", strokeWidth: 3.5 }} />
      </g>
      <g className={f.phaseB}>
        <path d={PHASE_B} className={f.flow} style={{ stroke: "var(--volt)", strokeWidth: 3.5 }} />
      </g>
      <text x="340" y="66" className={`${f.tg} ${f.phaseA}`}>High-side on</text>
      <text x="340" y="66" className={`${f.tg} ${f.phaseB}`}>Low-side · freewheel</text>
    </svg>
  );
}
