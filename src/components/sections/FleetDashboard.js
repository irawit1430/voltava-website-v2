"use client";

/**
 * FleetDashboard: the illustrative fleet screen (KPIs, dot-matrix India map, vehicle table, alert feed).
 * Rendered inside <DeviceScreen> by FleetIntelligenceSection. All numbers are sample data from src/data/home.
 * Props: dashboard (fleetIntelligence.dashboard), map (buildMap() result from ./fleetMap, built once on the server).
 * A gentle simulation drifts SOC / temperature and walks a highlight across the vehicles while the screen is in view.
 * Under prefers-reduced-motion it is a still frame with the first alert vehicle highlighted.
 * Keyboard and screen-reader path: the table buttons (they drive the same highlight as the map). The map itself is aria-hidden.
 */
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import Sparkline from "@/components/ui/Sparkline";
import styles from "./FleetDashboard.module.css";

const ALERT_ICON = { ok: "Check", info: "Info", warn: "AlertTriangle", danger: "AlertTriangle" };
// SOC change per tick by status (driving drains, charging fills); kept within a few points of the sample value
const SOC_RATE = { driving: -0.3, charging: 0.4, idle: 0, alert: -0.1, offline: 0 };
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

function tick(s, v) {
  if (v.status === "offline") return s;
  const jitter = () => (Math.random() - 0.5) * 0.5;
  // random walk with a pull back toward the sample value, so numbers hover instead of running away
  return {
    soc: clamp(s.soc + SOC_RATE[v.status] + jitter() + (v.soc - s.soc) * 0.1, Math.max(4, v.soc - 5), Math.min(100, v.soc + 5)),
    temp: clamp(s.temp + jitter() * 1.2 + (v.tempC - s.temp) * 0.15, v.tempC - 2, v.tempC + 2),
  };
}

function Pill({ tone, children }) {
  return (
    <span className={styles.pill} data-tone={tone}>
      <i aria-hidden="true" />
      {children}
    </span>
  );
}

export default function FleetDashboard({ dashboard, map }) {
  const { kpis, statuses, vehicles, alerts } = dashboard;
  const rootRef = useRef(null);
  const inView = useInView(rootRef, { margin: "0px 0px -8% 0px" });
  const reduced = useReducedMotion();
  const running = inView && !reduced;

  const firstAlert = Math.max(0, vehicles.findIndex((v) => v.status === "alert"));
  const [auto, setAuto] = useState(firstAlert); // vehicle the simulation is highlighting
  const [hover, setHover] = useState(null); // pointer / keyboard focus
  const [pinned, setPinned] = useState(null); // clicked or tapped
  const [sim, setSim] = useState(() => vehicles.map((v) => ({ soc: v.soc, temp: v.tempC })));
  const [showAll, setShowAll] = useState(false); // phones: first 6 rows only

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSim((prev) => prev.map((s, i) => tick(s, vehicles[i]))), 2400);
    return () => clearInterval(id);
  }, [running, vehicles]);

  const idle = hover === null && pinned === null;
  useEffect(() => {
    if (!running || !idle) return;
    const id = setInterval(() => setAuto((a) => (a + 1) % vehicles.length), 3600);
    return () => clearInterval(id);
  }, [running, idle, vehicles.length]);

  const active = hover ?? pinned ?? auto;
  const av = vehicles[active];
  const [ax, ay] = map.marks[active];
  const fx = ax / map.width;
  const togglePin = (i) => setPinned((p) => (p === i ? null : i));

  // Average SOC follows the simulated drift so the KPI and the table agree
  const drift = sim.reduce((sum, s, i) => sum + (s.soc - vehicles[i].soc), 0) / vehicles.length;
  const kpiValue = (k) => (k.id === "soc" ? Math.round(k.value + drift) : k.value);

  const counts = Object.keys(statuses).map((key) => ({ key, ...statuses[key], n: vehicles.filter((v) => v.status === key).length }));
  const point = (i) => ({
    onMouseEnter: () => setHover(i),
    onMouseLeave: () => setHover(null),
  });

  return (
    <div className={styles.dash} ref={rootRef}>
      {/* KPIs */}
      <ul className={styles.kpis}>
        {kpis.map((k) => (
          <li key={k.id} className={styles.kpi}>
            <span className={styles.kLabel}>{k.label}</span>
            <span className={styles.kValue}>
              <span className={styles.num}>{kpiValue(k)}</span>
              {k.of != null && <span className={styles.sub}>/ {k.of}</span>}
              {k.unit && <span className={styles.sub}>{k.unit}</span>}
            </span>
            <Sparkline className={styles.kSpark} data={k.trend} width={120} height={40} fill label={`${k.label}, recent trend`} />
          </li>
        ))}
      </ul>

      <div className={styles.cols}>
        {/* Map */}
        <section className={`${styles.panel} ${styles.mapPanel}`} aria-labelledby="fleet-map-h">
          <header className={styles.ph}>
            <h3 className={styles.pt} id="fleet-map-h">
              Vehicle locations
            </h3>
            <span className={styles.pm}>
              <i className={styles.live} aria-hidden="true" />
              Sample stream
            </span>
          </header>
          <div className={styles.map} style={{ aspectRatio: `${map.width} / ${map.height}` }}>
            <svg className={styles.svg} viewBox={`0 0 ${map.width} ${map.height}`} aria-hidden="true" focusable="false">
              <path className={styles.dots} d={map.dots} strokeDasharray={`0.01 ${map.step - 0.01}`} />
              <path className={styles.hot} d={map.hot} />
              {vehicles.map((v, i) => {
                const [x, y] = map.marks[i];
                return (
                  <g
                    key={v.id}
                    className={styles.mk}
                    data-tone={statuses[v.status].tone}
                    data-status={v.status}
                    data-active={active === i}
                    transform={`translate(${x} ${y})`}
                    onClick={() => togglePin(i)}
                    {...point(i)}
                  >
                    <circle className={styles.hit} r="17" />
                    <circle className={styles.ping} r="5" style={{ "--d": `${((i * 0.37) % 2.4).toFixed(2)}s` }} />
                    <circle className={styles.halo} r="11.5" />
                    <circle className={styles.core} r="5" />
                  </g>
                );
              })}
            </svg>
            <div
              className={styles.tip}
              aria-hidden="true"
              data-align={fx < 0.28 ? "start" : fx > 0.78 ? "end" : "mid"}
              style={{ left: `${fx * 100}%`, top: `${(ay / map.height) * 100}%` }}
            >
              <span className={styles.tCity}>{av.city}</span>
              <span className={styles.tId}>{av.id}</span>
              <span className={styles.tRow}>
                <span>
                  SOC <b>{Math.round(sim[active].soc)}%</b>
                </span>
                <Pill tone={statuses[av.status].tone}>{statuses[av.status].label}</Pill>
              </span>
            </div>
          </div>
          <ul className={styles.legend} aria-label="Status key">
            {counts.map((c) => (
              <li key={c.key} data-tone={c.tone}>
                <i aria-hidden="true" />
                {c.label} <b>{c.n}</b>
              </li>
            ))}
          </ul>
        </section>

        {/* Vehicle table (rows reflow into cards on phones) */}
        <section className={`${styles.panel} ${styles.tablePanel}`} aria-labelledby="fleet-table-h">
          <header className={styles.ph}>
            <h3 className={styles.pt} id="fleet-table-h">
              Vehicles
            </h3>
            <span className={styles.pm}>{vehicles.length} in sample</span>
          </header>
          <table className={styles.table} role="table">
            <caption className="sr-only">Sample vehicles with state of charge, state of health, temperature and status</caption>
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col" className={styles.cVeh}>Vehicle</th>
                <th role="columnheader" scope="col" className={styles.cSoc}>SOC</th>
                <th role="columnheader" scope="col" className={styles.cSoh}>SOH</th>
                <th role="columnheader" scope="col" className={styles.cTemp}>Temp</th>
                <th role="columnheader" scope="col" className={styles.cStatus}>Status</th>
              </tr>
            </thead>
            <tbody role="rowgroup" data-open={showAll}>
              {vehicles.map((v, i) => {
                const st = statuses[v.status];
                const soc = Math.round(sim[i].soc);
                const temp = Math.round(sim[i].temp);
                return (
                  <tr key={v.id} role="row" className={styles.row} data-active={active === i} onClick={() => togglePin(i)} {...point(i)}>
                    <td role="cell" className={styles.cVeh}>
                      <button
                        type="button"
                        className={styles.vbtn}
                        aria-pressed={pinned === i}
                        onFocus={() => setHover(i)}
                        onBlur={() => setHover(null)}
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePin(i);
                        }}
                      >
                        <span className={styles.city}>{v.city}</span>
                        <span className={styles.vid}>{v.id}</span>
                      </button>
                    </td>
                    <td role="cell" className={styles.cSoc}>
                      <span className={styles.soc}>
                        <span className={styles.track}>
                          <i style={{ width: `${soc}%` }} data-low={soc < 30} />
                        </span>
                        <b>{soc}%</b>
                      </span>
                    </td>
                    <td role="cell" className={styles.cSoh} data-label="SOH">
                      {v.soh}%
                    </td>
                    <td role="cell" className={styles.cTemp} data-hot={temp >= 40} data-label="Temp">
                      {temp}°C
                    </td>
                    <td role="cell" className={styles.cStatus}>
                      <Pill tone={st.tone}>{st.label}</Pill>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <button type="button" className={styles.more} aria-expanded={showAll} onClick={() => setShowAll((s) => !s)}>
            {showAll ? "Show fewer vehicles" : `Show all ${vehicles.length} vehicles`}
          </button>
        </section>

        {/* Alert feed */}
        <section className={`${styles.panel} ${styles.alertPanel}`} aria-labelledby="fleet-alerts-h">
          <header className={styles.ph}>
            <h3 className={styles.pt} id="fleet-alerts-h">
              Alerts
            </h3>
            <span className={styles.pm}>{alerts.filter((a) => a.state === "open").length} open</span>
          </header>
          <ol className={styles.alerts}>
            {alerts.map((a) => {
              const vi = vehicles.findIndex((v) => v.id === a.vehicle);
              return (
                <li
                  key={a.id}
                  className={styles.alert}
                  data-tone={a.level}
                  data-state={a.state}
                  data-active={vi >= 0 && vi === active}
                  {...(vi >= 0 ? point(vi) : {})}
                >
                  <span className={styles.aIcon}>
                    <Icon name={ALERT_ICON[a.level] || "Info"} size={15} strokeWidth={2} />
                  </span>
                  <div className={styles.aBody}>
                    <p className={styles.aTitle}>{a.title}</p>
                    <p className={styles.aDetail}>{a.detail}</p>
                    <p className={styles.aMeta}>
                      <span className={styles.aVeh}>{a.vehicle}</span>
                      <span>{a.ago}</span>
                      <span className={styles.aState}>{a.state === "open" ? "Open" : "Resolved"}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}
