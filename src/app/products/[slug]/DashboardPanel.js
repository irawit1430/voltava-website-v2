/**
 * DashboardPanel: illustrative product dashboard inside a DeviceScreen (dark screen on the light page).
 * Every figure is a sample value and the frame carries the "Illustrative data" chip. Only the cell count is derived
 * (from the product's Nominal Voltage spec). Server component.
 */
import DeviceScreen from "@/components/ui/DeviceScreen";
import Gauge from "@/components/ui/Gauge";
import Icon from "@/components/ui/Icon";
import Sparkline from "@/components/ui/Sparkline";
import { cellCount } from "./lib";
import styles from "./dashboard.module.css";

/* ------------------------------------------------------------------ sample data */

const PACK = {
  "72v-120a-smart-bms": {
    cellBase: 3.71,
    gauges: [["SOC", 78], ["SOH", 94]],
    stats: [
      ["Pack voltage", "74.2", "V", [76.1, 75.8, 75.2, 74.9, 74.6, 74.4, 74.2]],
      ["Current", "42", "A", [12, 30, 55, 48, 60, 44, 42]],
      ["Temperature", "31", "°C", [27, 28, 29, 30, 30, 31, 31]],
    ],
    status: [["Cell balancing", "3 cells active", "ok"], ["Charging", "Idle", ""], ["BLE link", "Connected", "ok"]],
  },
  "72v-200a-premium-bms": {
    cellBase: 3.68,
    gauges: [["SOC", 71], ["SOH", 96], ["RUL", 88]],
    stats: [
      ["Pack voltage", "73.9", "V", [76.4, 75.9, 75.1, 74.6, 74.2, 74, 73.9]],
      ["Current", "118", "A", [40, 90, 150, 130, 160, 124, 118]],
      ["Temperature", "36", "°C", [29, 30, 32, 34, 35, 36, 36]],
    ],
    status: [["CAN A, vehicle", "Active", "ok"], ["CAN B, fleet / charger", "Active", "ok"], ["Pre-charge", "Complete", "ok"], ["Cooling output", "Fan on", "ok"]],
  },
  "48v-ess-smart-bms": {
    cellBase: 3.28,
    gauges: [["SOC", 64], ["SOH", 97]],
    stats: [
      ["Power", "+3.4", "kW", [1.2, 2.4, 3.1, 3.8, 3.6, 3.5, 3.4]],
      ["Bank current", "62", "A", [22, 44, 58, 70, 66, 63, 62]],
      ["Temperature", "29", "°C", [26, 26, 27, 28, 28, 29, 29]],
    ],
    status: [["Parallel banks", "3 online", "ok"], ["Alerts", "None", "ok"], ["Remote link", "Connected", "ok"]],
  },
};

const FLEET = [
  { id: "EV-0142", soc: 82, soh: 96, state: "Driving", tone: "ok" },
  { id: "EV-0107", soc: 64, soh: 94, state: "Charging", tone: "ok" },
  { id: "EV-0219", soc: 47, soh: 91, state: "Driving", tone: "ok" },
  { id: "EV-0033", soc: 21, soh: 84, state: "Cell alert", tone: "warn" },
  { id: "EV-0188", soc: 90, soh: 97, state: "Geofence exit", tone: "warn" },
];

const CHARGER = {
  stats: [
    ["Power delivered", "62", "kW", [18, 44, 58, 62, 62, 61, 62]],
    ["Energy this session", "18.4", "kWh", [1, 3, 6, 9, 12, 15, 18.4]],
    ["Cable temperature", "34", "°C", [26, 28, 30, 32, 33, 34, 34]],
  ],
  details: [["Connector", "CCS2", ""], ["Authorisation", "RFID", ""], ["OCPP link", "Connected", "ok"], ["Faults", "None", "ok"]],
};

const FLOW = [
  ["Sun", "Solar", "5.2", "Generating"],
  ["Battery", "Battery 80%", "1.9", "Charging"],
  ["Home", "Load", "2.4", "Consuming"],
  ["Zap", "Grid", "0.8", "Exporting"],
];
const EMS = { trend: [4.2, 3.6, 3.9, 2.4, 1.6, 1.1, 0.8], events: [["Peak shaving", "Active", "ok"], ["Solar forecast", "Updated", ""], ["Inverters", "4 online", "ok"]] };

/* ------------------------------------------------------------------ small parts */

const Tile = ({ label, className = "", children }) => (
  <div className={`${styles.tile} ${className}`}>
    <p className={styles.tLabel}>{label}</p>
    {children}
  </div>
);

const Stat = ({ label, value, unit, trend }) => (
  <Tile label={label}>
    <p className={styles.tValue}>
      {value}
      <small>{unit}</small>
    </p>
    <Sparkline data={trend} width={140} height={40} fill className={styles.spark} label={`${label} trend`} />
  </Tile>
);

const Rows = ({ label, rows }) => (
  <Tile label={label}>
    <ul className={styles.rows}>
      {rows.map(([k, v, tone]) => (
        <li key={k}>
          <span>{k}</span>
          <b className={tone ? styles[tone] : ""}>
            {tone && <i aria-hidden="true" />}
            {v}
          </b>
        </li>
      ))}
    </ul>
  </Tile>
);

// deterministic sample cell voltages around a base, so server and client render the same bars
const OFFSETS = [0.004, -0.002, 0.006, 0, -0.005, 0.003, 0.007, -0.001, 0.002, -0.004];
function Cells({ count, base }) {
  const v = Array.from({ length: count }, (_, i) => +(base + OFFSETS[(i * 3) % OFFSETS.length]).toFixed(3));
  const lo = Math.min(...v);
  const hi = Math.max(...v);
  const bleeding = v.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, 3).map(([, i]) => i); // the three highest cells
  return (
    <Tile label={`Cell voltages, ${count} cells`} className={styles.wide}>
      <div className={styles.cells} role="img" aria-label={`${count} cell voltages between ${lo} and ${hi} volts`}>
        {v.map((x, i) => (
          <i key={i} className={bleeding.includes(i) ? styles.bleed : ""} style={{ height: `${28 + ((x - lo) / (hi - lo || 1)) * 72}%` }} />
        ))}
      </div>
      <p className={styles.cellNote}>
        <span>Min {lo.toFixed(3)} V</span>
        <span>Max {hi.toFixed(3)} V</span>
        <span>Spread {Math.round((hi - lo) * 1000)} mV</span>
      </p>
    </Tile>
  );
}

/* ------------------------------------------------------------------ variants */

function Pack({ slug, specs }) {
  const d = PACK[slug];
  return (
    <>
      <div className={styles.row}>
        {d.gauges.map(([label, value]) => (
          <Tile key={label} label={label === "RUL" ? "Est. remaining life" : label === "SOC" ? "State of charge" : "State of health"} className={styles.gaugeTile}>
            <Gauge value={value} label={label} size={108} />
          </Tile>
        ))}
        {d.stats.map(([label, value, unit, trend]) => (
          <Stat key={String(label)} label={label} value={value} unit={unit} trend={trend} />
        ))}
      </div>
      <div className={styles.split}>
        <Cells count={cellCount(specs) ?? 16} base={d.cellBase} />
        <Rows label="Status" rows={d.status} />
      </div>
    </>
  );
}

function Fleet() {
  const online = FLEET.length;
  const alerts = FLEET.filter((v) => v.tone === "warn").length;
  return (
    <>
      <div className={styles.row}>
        <Tile label="Vehicles reporting">
          <p className={styles.tValue}>
            {online}
            <small>/ {online}</small>
          </p>
        </Tile>
        <Tile label="Open alerts">
          <p className={`${styles.tValue} ${alerts ? styles.warnText : ""}`}>{alerts}</p>
        </Tile>
        <Tile label="Fleet SOC trend">
          <Sparkline data={[71, 68, 66, 63, 61, 58, 57]} width={140} height={40} fill className={styles.spark} label="Fleet average state of charge trend" />
        </Tile>
      </div>
      <Tile label="Vehicles" className={styles.wide}>
        <div className={styles.tableWrap}>
          <table className={styles.fleet}>
            <thead>
              <tr>
                <th scope="col">Vehicle</th>
                <th scope="col">SOC</th>
                <th scope="col">SOH</th>
                <th scope="col">State</th>
              </tr>
            </thead>
            <tbody>
              {FLEET.map((v) => (
                <tr key={v.id}>
                  <td className={styles.mono}>{v.id}</td>
                  <td>
                    <span className={styles.meter} aria-hidden="true">
                      <i style={{ width: `${v.soc}%` }} className={v.soc < 25 ? styles.low : ""} />
                    </span>
                    <span className={styles.mono}>{v.soc}%</span>
                  </td>
                  <td className={styles.mono}>{v.soh}%</td>
                  <td>
                    <b className={`${styles.pill} ${styles[v.tone]}`}>
                      <i aria-hidden="true" />
                      {v.state}
                    </b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Tile>
    </>
  );
}

function Charger() {
  return (
    <div className={styles.row}>
      <Tile label="Session" className={styles.gaugeTile}>
        <Gauge value={68} label="VEHICLE SOC" size={108} />
      </Tile>
      {CHARGER.stats.map(([label, value, unit, trend]) => (
        <Stat key={String(label)} label={label} value={value} unit={unit} trend={trend} />
      ))}
      <Rows label="Session details" rows={CHARGER.details} />
    </div>
  );
}

function Flow() {
  return (
    <>
      <ol className={styles.flow} aria-label="Power flow, kilowatts">
        {FLOW.map(([icon, label, kw, note]) => (
          <li key={label}>
            <span className={styles.flowIcon}>
              <Icon name={icon} size={20} />
            </span>
            <span className={styles.tLabel}>{label}</span>
            <p className={styles.tValue}>
              {kw}
              <small>kW</small>
            </p>
            <span className={styles.flowNote}>{note}</span>
          </li>
        ))}
      </ol>
      <div className={styles.split}>
        <Tile label="Grid import, peak shaving">
          <Sparkline data={EMS.trend} width={320} height={64} fill className={styles.spark} label="Grid import trend" />
        </Tile>
        <Rows label="Status" rows={EMS.events} />
      </div>
    </>
  );
}

export default function DashboardPanel({ slug, product }) {
  const kind = PACK[slug] ? "pack" : slug === "battery-telematics-unit" ? "fleet" : slug === "dc-fast-chargers" ? "charger" : "flow";
  return (
    <DeviceScreen title={`${product.title} / dashboard`}>
      <div className={styles.panel}>
        {kind === "pack" && <Pack slug={slug} specs={product.specs} />}
        {kind === "fleet" && <Fleet />}
        {kind === "charger" && <Charger />}
        {kind === "flow" && <Flow />}
      </div>
    </DeviceScreen>
  );
}
