"use client";
import { useState } from "react";
import Image from "next/image";
import s from "./energy.module.css";

const range = [
  [
    "Battery storage",
    "Energy storage",
    "for everyday",
    "backup.",
    "Our first 5.12 kWh lithium iron phosphate pack is in development for homes and small businesses. We’re looking for inverter dealers to test it in Rajasthan.",
    "ess",
    "Rack-mounted energy storage concept",
  ],
  [
    "Smart BMS",
    "A closer look",
    "at every",
    "cell.",
    "Our 16-cell battery management system is designed to track voltage and temperature and help technicians investigate faults.",
    "bms",
    "Battery management electronics concept",
  ],
  [
    "GridOS",
    "When should",
    "you store",
    "power?",
    "Our planned energy management software will compare local tariffs, solar output and battery performance. Try a simplified cost comparison below.",
    "ems",
    "Energy management controller concept",
  ],
];

export function Showcase() {
  const [active, setActive] = useState(0);
  const [label, one, two, three, copy, image, alt] = range[active];
  return (
    <section className={s.hero} aria-label="Products in development">
      <div className={s.wrap}>
        <div aria-live="polite">
          <p className={s.tag}>Voltava Energy · Product development</p>
          <h1>
            {one}
            <br />
            {two}
            <br />
            <em>{three}</em>
          </h1>
          <p>{copy}</p>
          <div className={s.actions}>
            <a
              className={s.cta}
              href={active === 2 ? "#economics" : "#partners"}
            >
              {active === 2 ? "Compare costs" : "Discuss a pilot"} ↗
            </a>
            <a href="#cloud">Explore Cloud ↓</a>
          </div>
        </div>
        <figure className={s.visual}>
          <Image
            src={"/media/hero/" + image + ".webp?v=energy2"}
            alt={alt}
            width={1100}
            height={904}
            loading="eager"
            fetchPriority="high"
            unoptimized
          />
          <figcaption>
            0{active + 1} / 03　 {label} · Concept render
          </figcaption>
        </figure>
      </div>
      <div className={s.selector} role="group" aria-label="Select a product">
        {range.map(([name], i) => (
          <button
            key={name}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}

const fields = [
  ["Direct electricity (₹/kWh)", 10],
  ["Charging energy (₹/kWh)", 4],
  ["Round-trip efficiency (%)", 90],
  ["Installed cost (₹)", 3000000],
  ["Usable AC energy (kWh)", 250],
  ["Full cycles per year", 300],
  ["Annual maintenance (₹)", 60000],
  ["Project life (years)", 10],
  ["Discount rate (%)", 10],
];

export function StorageCheck() {
  const [values, set] = useState(() => fields.map(([, v]) => String(v)));
  const [direct, charge, eff, cost, kwh, cycles, annual, years, rate] =
    values.map(Number);
  const valid =
    values.every((v) => v.trim() !== "" && Number.isFinite(+v) && +v >= 0) &&
    eff >= 1 &&
    eff <= 100 &&
    kwh > 0 &&
    cycles > 0 &&
    years > 0 &&
    years <= 100 &&
    rate <= 100;
  const r = rate / 100;
  const factor = r ? r / -Math.expm1(-years * Math.log1p(r)) : 1 / years;
  const stored =
    (charge * 100) / eff + (cost * factor + annual) / (kwh * cycles);
  const delta = Number((direct - stored).toFixed(2));
  return (
    <section id="economics" className={s.calc}>
      <div className={s.wrap}>
        <div>
          <p className={s.tag}>GridOS · Cost calculator</p>
          <h2>Buy power or store it?</h2>
          <p>
            Compare the price at the time you need power with the cost of
            charging earlier. Change the example values to match your site.
          </p>
          <div className={s.result} aria-live="polite">
            {valid && Number.isFinite(stored) ? (
              <>
                <strong>₹{stored.toFixed(2)} / kWh</strong>
                Stored energy including charging losses, equipment and
                maintenance.
                <b>
                  {delta === 0
                    ? "Both costs are equal to the nearest paisa."
                    : (delta > 0 ? "Storage" : "Direct power") +
                      " costs ₹" +
                      Math.abs(delta).toFixed(2) +
                      " less per kWh."}
                </b>
              </>
            ) : (
              "Enter all values. Energy and cycles must be positive. Use 1–100% efficiency, up to 100 years and 0–100% discount rate."
            )}
          </div>
        </div>
        <div>
          <div className={s.fields}>
            {fields.map(([name], i) => (
              <label key={name}>
                {name}
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={values[i]}
                  onChange={(e) =>
                    set(values.map((v, j) => (i === j ? e.target.value : v)))
                  }
                />
              </label>
            ))}
            <button onClick={() => set(fields.map(([, v]) => String(v)))}>
              Reset example ↺
            </button>
          </div>
          <details>
            <summary>How we calculate cost</summary>
            <p>
              We divide annualised equipment cost plus maintenance by annual
              delivered energy, then add charging cost adjusted for efficiency.
              This estimate excludes replacement, taxes, demand charges, backup
              value and grid service revenue. It uses your inputs only.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
