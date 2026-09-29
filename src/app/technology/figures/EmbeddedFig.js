/** FIG. 01: embedded MCU. Cell sense in, comms + gate drive out, firmware tasks running underneath. */
import f from "./figures.module.css";

const LEFT = ["M96 132 H116 V112 H134", "M96 158 H116 V140 H134"]; // cell sense -> MCU
const RIGHT = ["M386 112 H404 V132 H424", "M386 140 H404 V158 H424"]; // MCU -> CAN / BLE
const TOP = ["M230 48 V36", "M290 48 V36"]; // MCU -> gate drive
const DOWN = ["M200 264 V286", "M260 264 V286", "M320 264 V286"]; // MCU <-> firmware
const TASKS = ["Measure", "Balance", "Protect", "Comms"];

export default function EmbeddedFig() {
  const leftPins = [84, 112, 140, 168, 196, 224];
  const topPins = [172, 201, 230, 259, 288, 317, 346];
  return (
    <svg className={f.fig} viewBox="0 0 520 400" role="img" aria-label="Block diagram of a microcontroller: cell sensing in, CAN and BLE out, a gate driver on top, and firmware tasks for measuring, balancing, protecting and communicating running underneath.">
      {/* traces */}
      {[...LEFT, ...RIGHT, ...TOP, ...DOWN].map((d) => (
        <path key={d} d={d} className={f.lnSoft} />
      ))}
      {[...LEFT, ...RIGHT, ...TOP, ...DOWN].map((d) => (
        <path key={`p${d}`} d={d} className={f.flow} />
      ))}

      {/* satellites */}
      <rect x="12" y="118" width="84" height="56" rx="10" className={f.box} />
      <text x="54" y="143" className={`${f.tk} ${f.mid}`}>Cell</text>
      <text x="54" y="159" className={`${f.tk} ${f.mid}`}>sense</text>
      <rect x="424" y="118" width="84" height="56" rx="10" className={f.box} />
      <text x="466" y="143" className={`${f.tk} ${f.mid}`}>CAN</text>
      <text x="466" y="159" className={`${f.tk} ${f.mid}`}>BLE</text>
      <rect x="212" y="6" width="96" height="30" rx="8" className={f.box} />
      <text x="260" y="25" className={`${f.tk} ${f.mid}`}>Gate drive</text>

      {/* package + pins */}
      {leftPins.map((y) => (
        <g key={y}>
          <line x1="134" y1={y} x2="150" y2={y} className={f.ln} strokeWidth="2.5" />
          <line x1="370" y1={y} x2="386" y2={y} className={f.ln} strokeWidth="2.5" />
        </g>
      ))}
      {topPins.map((x) => (
        <g key={x}>
          <line x1={x} y1="48" x2={x} y2="64" className={f.ln} strokeWidth="2.5" />
          <line x1={x} y1="248" x2={x} y2="264" className={f.ln} strokeWidth="2.5" />
        </g>
      ))}
      <rect x="150" y="64" width="220" height="184" rx="12" className={f.box} />
      <circle cx="162" cy="76" r="2.5" className={f.dark} />

      {/* die */}
      <rect x="166" y="80" width="188" height="152" rx="8" className={f.boxBg} />
      <rect x="178" y="92" width="164" height="44" rx="8" className={f.boxSoft} />
      <rect x="178" y="92" width="164" height="44" rx="8" fill="none" stroke="var(--volt)" strokeWidth="3" className={f.breathe} />
      <text x="260" y="118" className={`${f.tg} ${f.mid}`}>Cortex-M4/M7</text>
      {["ADC", "CAN", "SPI", "PWM"].map((n, i) => (
        <g key={n}>
          <rect x={178 + i * 42.7} y="148" width="36" height="34" rx="6" className={f.box} strokeWidth="1.25" />
          <text x={196 + i * 42.7} y="169" className={`${f.tm} ${f.mid}`} style={{ fontSize: "9px", letterSpacing: "0.04em" }}>{n}</text>
        </g>
      ))}
      <rect x="178" y="194" width="164" height="26" rx="6" fill="none" className={f.lnDash} />
      <text x="260" y="211" className={`${f.tm} ${f.mid}`}>Flash · SRAM</text>

      {/* firmware strip */}
      <rect x="40" y="286" width="440" height="90" rx="14" className={f.box} />
      <text x="56" y="308" className={f.tm}>Firmware · FreeRTOS / bare-metal</text>
      {TASKS.map((n, i) => {
        const x = 50 + i * 108;
        return (
          <g key={n}>
            <rect x={x} y="322" width="96" height="40" rx="10" className={f.boxSoft} />
            <rect x={x} y="322" width="96" height="40" rx="10" className={`${f.volt} ${f.seq}`} style={{ animationDelay: `${i}s` }} data-on={i === 0 ? "" : undefined} />
            <text x={x + 48} y="346" className={`${f.tk} ${f.mid}`}>{n}</text>
          </g>
        );
      })}
    </svg>
  );
}
