"use client";

/**
 * ContactForm: the lead form. Email draft by default. Web3Forms requires a verified destination key.
 * - labelled fields, inline validation (noValidate + our own messages), honeypot checkbox `botcheck`
 * - status lives in an always-mounted role="status" region; success replaces the form and takes focus
 * - ?interest=<topic> preselects the topic; read with useSyncExternalStore so it works in a static export (server snapshot is "")
 */
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { contactPage } from "@/data/pages";
import { contact } from "@/data/site";
import styles from "./contact.module.css";

const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

const { form: f, interests } = contactPage;
const DEMO = "Request a Demo";
const OPTIONS = [DEMO, ...interests];
const EMPTY = { name: "", email: "", company: "", phone: "", interest: null, message: "" };

// ?interest=<x> may be a topic label, a slug or a loose keyword (e.g. "bms", "48v-ess-smart-bms"): the first token that maps wins
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const KEYWORD_TO_TOPIC = {
  test: "test ride", ride: "test ride", scooter: "test ride", scooters: "test ride",
  demo: "Demo",
  ess: "BESS", storage: "BESS", ems: "BESS", solar: "BESS",
  telematics: "Telematics", telematic: "Telematics", btu: "Telematics", fleet: "Telematics",
  charging: "Charging", charger: "Charging", chargers: "Charging", dc: "Charging",
  oem: "OEM", partnership: "Partnership", dealer: "Dealer", bess: "BESS", careers: "Careers", career: "Careers",
  custom: "Custom",
  general: "General", inquiry: "General", enquiry: "General",
  bms: "BMS",
};
function matchInterest(raw) {
  const q = norm(raw);
  const exact = OPTIONS.find((o) => norm(o) === q);
  if (exact) return exact;
  for (const token of q.split(" ")) {
    const topic = KEYWORD_TO_TOPIC[token];
    const hit = topic && OPTIONS.find((o) => o.includes(topic));
    if (hit) return hit;
  }
  return "";
}

const subscribeNone = () => () => {};
const readInterest = () => {
  const q = new URLSearchParams(window.location.search).get("interest");
  return q ? matchInterest(q) : "";
};

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "That email does not look right. Try something like you@company.com.";
  if (v.phone.trim() && !/^\+?[\d\s()-]{7,}$/.test(v.phone.trim())) e.phone = "Use digits only, with an optional + at the start.";
  if (v.phone.trim() && !/^[0-9]{7,15}$/.test(v.phone.replace(/\D/g, ""))) e.phone = "Enter 7 to 15 digits.";
  if (!v.message.trim()) e.message = "Tell us a little about your project or requirements.";
  return e;
}

export default function ContactForm() {
  const uid = useId();
  const formRef = useRef(null);
  const doneRef = useRef(null);
  const resetRef = useRef(false);
  const [state, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [draftUrl, setDraftUrl] = useState("");
  const [notice, setNotice] = useState("");

  // topic from the URL until the visitor picks one (interest === null means "untouched")
  const fromQuery = useSyncExternalStore(subscribeNone, readInterest, () => "");
  const values = state.interest == null ? { ...state, interest: fromQuery } : state;

  // success takes focus so keyboard and screen-reader users land on the confirmation; reset returns focus to the first field
  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
    if (status === "idle" && resetRef.current) {
      resetRef.current = false;
      formRef.current?.elements.name?.focus();
    }
  }, [status]);

  const set = (name) => (e) => {
    setDraftUrl("");
    setNotice("");
    const value = e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const pickDemo = () => { setDraftUrl(""); setValues((v) => ({ ...v, interest: values.interest === DEMO ? "" : DEMO })); };

  async function onSubmit(ev) {
    ev.preventDefault();
    if (status === "sending") return;
    const form = ev.currentTarget;
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.elements[first]?.focus();
      return;
    }
    if (form.elements.botcheck.checked) {
      setStatus("sent"); // a bot filled the honeypot: look successful, send nothing
      return;
    }
    if (!ACCESS_KEY) {
      const topic = values.interest || "General enquiry";
      const body = [values.message, "", values.name, values.email, values.company, values.phone].filter(Boolean).join("\n");
      const draft = contact.email.href + "?subject=" + encodeURIComponent(topic) + "&body=" + encodeURIComponent(body);
      if (draft.length > 1900) {
        setNotice("Please shorten your message or email us directly.");
        return;
      }
      setDraftUrl(draft);
      return;
    }
    setStatus("sending");
    setNotice("");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Voltava Website Contact: ${values.interest || "General Inquiry"}`,
          from_name: values.name,
          ...values,
        }),
      });
      const result = await res.json();
      if (res.ok && result.success === true) {
        setStatus("sent");
      } else {
        setNotice(f.errorText);
        setStatus("error");
      }
    } catch {
      setNotice(f.networkErrorText);
      setStatus("error");
    }
  }

  function reset() {
    resetRef.current = true;
    setValues(EMPTY);
    setErrors({});
    setNotice("");
    setStatus("idle");
  }

  if (status === "sent") {
    return (
      <div className={styles.done} role="status">
        <span className={styles.doneIcon} aria-hidden="true">
          <Icon name="Check" size={34} strokeWidth={2.5} />
        </span>
        <h2 ref={doneRef} tabIndex={-1} className={styles.doneTitle}>
          {f.successTitle}
        </h2>
        <p className={styles.doneText}>{f.successText}</p>
        <Button variant="ghost" onClick={reset}>
          {f.resetLabel}
        </Button>
      </div>
    );
  }

  const sending = status === "sending";
  // one field: label, control and its inline error wired together
  /** @param {string} name @param {{type?: string, autoComplete?: string, rows?: number, as?: "input" | "select" | "textarea", children?: import("react").ReactNode}} [options] */
  const field = (name, { type = "text", autoComplete = undefined, rows = undefined, as: Tag = "input", children = undefined } = {}) => {
    const meta = f.fields[name];
    const id = `${uid}-${name}`;
    const err = errors[name];
    return (
      <div className={`${styles.field} ${err ? styles.invalid : ""}`}>
        <label htmlFor={id}>
          {meta.label}
          {meta.required && (
            <span className={styles.req} aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </label>
        <div className={Tag === "select" ? styles.selectWrap : undefined}>
          <Tag
            id={id}
            name={name}
            type={Tag === "input" ? type : undefined}
            maxLength={Tag === "select" ? undefined : name === "message" ? 1200 : 160}
            rows={rows}
            value={values[name]}
            onChange={set(name)}
            placeholder={Tag === "select" ? undefined : meta.placeholder}
            required={meta.required}
            autoComplete={autoComplete}
            aria-invalid={err ? "true" : undefined}
            aria-describedby={err ? `${id}-err` : undefined}
            disabled={sending}
          >
            {children}
          </Tag>
          {Tag === "select" && <Icon name="ChevronDown" size={18} className={styles.selectArrow} />}
        </div>
        {err && (
          <p id={`${id}-err`} className={styles.fieldError}>
            <Icon name="AlertTriangle" size={14} />
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={styles.form} aria-busy={sending}>
      <div className={styles.formHead}>
        <h2 className={styles.formTitle}>{f.title}</h2>
        <p className={styles.reqNote}>
          <span aria-hidden="true">* </span>Required fields
        </p>
      </div>

      <button type="button" className={`${styles.demo} ${values.interest === DEMO ? styles.demoOn : ""}`} aria-pressed={values.interest === DEMO} onClick={pickDemo}>
        <span className={styles.demoIcon}>
          <Icon name="Calendar" size={20} />
        </span>
        <span className={styles.demoText}>
          <strong>Request a demo</strong>
          <span>Pre-fill this form as a demo request</span>
        </span>
        <span className={styles.demoState} aria-hidden="true">
          <Icon name={values.interest === DEMO ? "Check" : "Plus"} size={16} strokeWidth={2.5} />
        </span>
      </button>

      <div className={styles.row}>
        {field("name", { autoComplete: "name" })}
        {field("email", { type: "email", autoComplete: "email" })}
      </div>
      <div className={styles.row}>
        {field("company", { autoComplete: "organization" })}
        {field("phone", { type: "tel", autoComplete: "tel" })}
      </div>
      {field("interest", {
        as: "select",
        children: (
          <>
            <option value="">{f.fields.interest.placeholder}</option>
            {OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </>
        ),
      })}
      {field("message", { as: "textarea", rows: 5 })}

      {/* honeypot: hidden from people and assistive tech, bots tend to tick it */}
      <div className={styles.honey} aria-hidden="true">
        <label>
          Leave this box empty
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {!ACCESS_KEY && <p>Prepare a draft to <a href={contact.email.href}>{contact.email.display}</a>. Review and send it in your email app. Please leave out sensitive details.</p>}
      <div className={styles.submitRow}>
        <Button type="submit" disabled={sending}>
          {sending ? f.submitting : ACCESS_KEY ? f.submit : "Prepare email"}
        </Button>
      </div>

      <div className={styles.status} role="status" aria-live="polite">
        {draftUrl && <a className="btn btn-primary" href={draftUrl}>Open draft in email app →</a>}
        {notice && (
          <p className={styles.notice}>
            <Icon name="AlertTriangle" size={18} />
            <span>
              {notice} You can also <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a> or write to{" "}
              <a href={contact.email.href}>{contact.email.display}</a>.
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
