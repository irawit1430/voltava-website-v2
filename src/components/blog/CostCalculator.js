"use client";

/**
 * CostCalculator: petrol vs electric running cost for a daily distance. Every input is editable, defaults are cited in the post.
 * Assumptions (stated under the result): petrol scooter 45 km/litre; electric uses 2 units (kWh) for a 70 km charge.
 */
import { useId, useState } from "react";
import styles from "./CostCalculator.module.css";

const KMPL = 45; // ponytail: one average figure; let the reader edit it if they want model-level accuracy
const KWH_PER_KM = 2 / 70;
const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

export default function CostCalculator() {
  const id = useId();
  const [km, setKm] = useState(35);
  const [petrol, setPetrol] = useState(102);
  const [unit, setUnit] = useState(8);
  const [kmpl, setKmpl] = useState(KMPL);

  const perKmP = petrol / Math.max(kmpl, 1);
  const perKmE = unit * KWH_PER_KM;
  const yearKm = km * 365;
  const saved = (perKmP - perKmE) * yearKm;

  const field = (key, label, value, set, min, max, step, suffix) => (
    <label className={styles.field} htmlFor={`${id}-${key}`}>
      <span>
        {label}
        <b>
          {value}
          {suffix}
        </b>
      </span>
      <input id={`${id}-${key}`} type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} />
    </label>
  );

  return (
    <div className={styles.calc}>
      <div className={styles.inputs}>
        <p className={styles.kicker}>Your numbers</p>
        {field("km", "You ride", km, setKm, 5, 120, 1, " km/day")}
        {field("petrol", "Petrol price", petrol, setPetrol, 80, 130, 0.5, " ₹/litre")}
        {field("kmpl", "Petrol scooter mileage", kmpl, setKmpl, 30, 65, 1, " km/litre")}
        {field("unit", "Electricity at home", unit, setUnit, 3, 12, 0.5, " ₹/unit")}
      </div>
      <div className={styles.out} aria-live="polite">
        <p className={styles.kicker}>Every year you would spend</p>
        <div className={styles.bars}>
          <div className={styles.bar} style={{ "--p": 1 }}>
            <span>Petrol</span>
            <b>{inr(perKmP * yearKm)}</b>
            <i />
          </div>
          <div className={`${styles.bar} ${styles.ev}`} style={{ "--p": Math.max(perKmE / perKmP, 0.04) }}>
            <span>Electric</span>
            <b>{inr(perKmE * yearKm)}</b>
            <i />
          </div>
        </div>
        <p className={styles.saved}>
          You keep <b>{inr(saved)}</b> a year
          <small>
            {perKmP.toFixed(2)} ₹/km on petrol vs {perKmE.toFixed(2)} ₹/km on electricity
          </small>
        </p>
        <p className={styles.note}>
          Fuel and electricity only. Assumes 2 units per 70 km charge; real use varies with load, speed and weather. Servicing, insurance and battery are not included.
        </p>
      </div>
    </div>
  );
}
