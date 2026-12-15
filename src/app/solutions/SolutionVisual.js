/**
 * SolutionVisual: one distinctive "plate" per solution block (keyed by solution id).
 * Server component. Product renders use ProductImage (multiply on the soft stage); the fleet plate reuses the
 * clearly-labelled sample data from src/data/home; the storage plate is a small energy-flow diagram (CSS-animated, static under reduced motion).
 */
import Image from "next/image";
import Frame from "@/components/ui/Frame";
import Icon from "@/components/ui/Icon";
import ProductImage from "@/components/ui/ProductImage";
import DeviceScreen from "@/components/ui/DeviceScreen";
import Sparkline from "@/components/ui/Sparkline";
import { fleetIntelligence } from "@/data/home";
import s from "./solutions.module.css";

const IMG = (name) => `/media/products/${name}.webp`;
const SIZES = "(min-width: 1000px) 44vw, 92vw";

/* ---------------------------------------------------------------- 01 EV battery */
function EvPlate() {
  return (
    <div className={`${s.stage} ${s.ev}`}>
      <span className={s.rings} aria-hidden="true" />
      <ProductImage
        className={s.evMain}
        src={IMG("72v-200a-premium-bms")}
        alt="Voltava 72V 200A Premium BMS, concept render"
        width={1254}
        height={1254}
        sizes={SIZES}
      />
      <ProductImage
        className={s.evSub}
        src={IMG("72v-120a-smart-bms")}
        alt="Voltava 72V 120A Smart BMS, concept render"
        width={1254}
        height={1254}
        sizes="(min-width: 1000px) 20vw, 40vw"
      />
      <ul className={s.tags} aria-label="Vehicle classes">
        {["2W", "3W", "4W"].map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p className={s.cap}>72V 200A + 72V 120A · Concept render</p>
    </div>
  );
}

/* ------------------------------------------------------------- 02 Fleet */
function FleetPlate() {
  const d = fleetIntelligence.dashboard;
  const kpis = ["online", "soc", "soh"].map((id) => d.kpis.find((k) => k.id === id));
  const rows = d.vehicles.filter((_, i) => [0, 3, 4, 6, 10].includes(i)); // one of each status
  return (
    <div className={`${s.stage} ${s.fleet}`}>
      <DeviceScreen title={d.title} dense label={d.label} className={s.screen}>
        <ul className={s.kpis}>
          {kpis.map((k) => (
            <li key={k.id} className={s.kpi}>
              <span className={s.kpiLabel}>{k.label}</span>
              <strong className={s.kpiValue}>{k.of ? `${k.value}/${k.of}` : `${k.value}${k.unit}`}</strong>
              <Sparkline data={k.trend} width={96} height={26} className={s.spark} label={`${k.label} trend`} dot={false} />
            </li>
          ))}
        </ul>
        <ul className={s.vehicles} aria-label="Sample vehicles">
          {rows.map((v) => {
            const st = d.statuses[v.status];
            return (
              <li key={v.id} className={s.vehicle}>
                <span className={s.vid}>{v.id}</span>
                <span className={s.vcity}>{v.city}</span>
                <span className={s.soc} role="img" aria-label={`State of charge ${v.soc}%`}>
                  <i style={{ width: `${v.soc}%` }} />
                </span>
                <span className={s.vstat} data-tone={st.tone}>
                  {st.label}
                </span>
              </li>
            );
          })}
        </ul>
      </DeviceScreen>
      <div className={s.unit}>
        <div className={s.unitImg}>
          <ProductImage src={IMG("battery-telematics-unit")} alt="Voltava Battery Telematics Unit, concept render" width={1254} height={1254} sizes="72px" />
        </div>
        <div>
          <p className={s.unitName}>Battery Telematics Unit</p>
          <p className={s.unitMeta}>GPS · 4G · Cell-level diagnostics</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------ 03 Energy storage */
// Straight links source -> sink, drawn in a 100 x 80 box that matches the stage's 5:4 aspect
const FLOWS = [
  { d: "M17 22 L50 42", delay: 0 }, // solar -> EMS
  { d: "M83 22 L50 42", delay: 0.6 }, // grid -> EMS
  { d: "M50 42 L17 64", delay: 1.2 }, // EMS -> battery
  { d: "M50 42 L83 64", delay: 1.8 }, // EMS -> load
];

function EssPlate() {
  return (
    <div className={`${s.stage} ${s.ess}`} role="img" aria-label="Energy flow: solar and grid feed the EMS Controller, which charges the 48V ESS Smart BMS battery and supplies the load.">
      <svg className={s.flow} viewBox="0 0 100 80" aria-hidden="true" focusable="false">
        {FLOWS.map((f) => (
          <g key={f.d}>
            <path d={f.d} className={s.flowBase} />
            <path d={f.d} pathLength="1" className={s.flowDash} style={{ animationDelay: `${f.delay}s` }} />
          </g>
        ))}
      </svg>
      <div className={`${s.node} ${s.nSolar}`} aria-hidden="true">
        <span className={s.dot}>
          <Icon name="Sun" size={22} />
        </span>
        <span className={s.nodeLabel}>Solar</span>
      </div>
      <div className={`${s.node} ${s.nGrid}`} aria-hidden="true">
        <span className={s.dot}>
          <Icon name="Plug" size={22} />
        </span>
        <span className={s.nodeLabel}>Grid</span>
      </div>
      <div className={`${s.node} ${s.nLoad}`} aria-hidden="true">
        <span className={s.dot}>
          <Icon name="Home" size={22} />
        </span>
        <span className={s.nodeLabel}>Load</span>
      </div>
      <div className={`${s.tile} ${s.hub}`}>
        <ProductImage src={IMG("ems-controller")} alt="" width={1254} height={1254} sizes="200px" />
        <span className={s.nodeLabel}>EMS Controller</span>
      </div>
      <div className={`${s.tile} ${s.batt}`}>
        <ProductImage src={IMG("48v-ess-smart-bms")} alt="" width={1254} height={1254} sizes="160px" />
        <span className={s.nodeLabel}>48V ESS Smart BMS</span>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------- 04 Charging */
function ChargePlate() {
  const steps = [30, 60, 90, 120];
  return (
    <div className={`${s.stage} ${s.chg}`}>
      <ProductImage
        className={s.chgImg}
        src={IMG("dc-fast-chargers")}
        alt="Voltava DC fast charger, concept render"
        width={1254}
        height={1254}
        sizes={SIZES}
      />
      <div className={s.ladder} role="img" aria-label="Modular 30 kW power modules stack from 30 kW to 120 kW">
        {steps.map((kw, i) => (
          <div key={kw} className={s.mod} style={{ "--n": i, width: `${(i + 1) * 25}%` }}>
            <span>{kw} kW</span>
          </div>
        ))}
      </div>
      <ul className={s.plugs} aria-label="Connectors">
        {["CCS Type 2", "CHAdeMO", "AC Type 2"].map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------ 05 Custom */
const CONFIG = [
  ["Voltage range", "Custom"],
  ["Protocols", "CAN · RS485 · Modbus · BLE"],
  ["Form factor", "To your pack"],
  ["Branding", "White / private label"],
];

function CustomPlate() {
  return (
    <div className={`${s.stage} ${s.cus}`}>
      <div className={s.bannerWrap}>
        <Image src="/media/brand/banner.webp" alt="Voltava BMS module floating over faint circuit traces, concept render" width={1600} height={900} sizes={SIZES} className={s.banner} />
      </div>
      <dl className={s.config}>
        <div className={s.configHead}>
          <span className={s.configTitle}>OEM configuration</span>
          <span className={s.led} aria-hidden="true" />
        </div>
        {CONFIG.map(([k, v]) => (
          <div key={k} className={s.configRow}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const PLATES = { "ev-battery": EvPlate, "fleet-management": FleetPlate, "energy-storage": EssPlate, charging: ChargePlate, custom: CustomPlate };

export default function SolutionVisual({ id, label }) {
  const Plate = PLATES[id];
  if (!Plate) return null;
  return (
    <Frame label={label} className={s.plate}>
      <Plate />
    </Frame>
  );
}
