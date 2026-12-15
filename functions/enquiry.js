import { createHmac } from "node:crypto";

const recipient = "gaurav@voltava.in";
const topics = new Set([
  "Request a Demo", "Ask about a test ride", "BMS Solutions", "EV Charging Electronics",
  "Energy Storage Systems", "Telematics & Fleet Intelligence", "OEM Partnership",
  "Dealer", "BESS", "Careers", "Business Partnership", "Custom Development", "General Inquiry",
]);
const limits = { name: 100, company: 150, phone: 25, email: 254, interest: 60, message: 4000 };

function parse(body) {
  if (!body || Object.keys(body).some(key => !Object.hasOwn(limits, key))) return null;
  const data = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = body[key] ?? "";
    if (typeof value !== "string" || value.length > max || (key !== "message" && /[\r\n]/.test(value))) return null;
    data[key] = value.trim();
  }
  data.interest ||= "General Inquiry";
  if (!data.name || !data.message || !topics.has(data.interest)) return null;
  if (!/^[^\s@<>,";:]+@[^\s@<>,";:]+\.[^\s@<>,";:]{2,}$/.test(data.email)) return null;
  if (data.phone && (!/^\+?[\d ()-]+$/.test(data.phone) || !/^\d{7,15}$/.test(data.phone.replace(/\D/g, "")))) return null;
  return data;
}

export async function receive(req, { db, mail, sender, salt }) {
  if (req.method !== "POST") return 405;
  if (!req.is("application/json")) return 415;
  if (req.rawBody?.length > 24000) return 413;
  const data = parse(req.body);
  if (!data) return 400;
  const now = Date.now();
  const bucket = Math.floor(now / 600000);
  const key = createHmac("sha256", salt).update(bucket + ":" + req.ip).digest("hex");
  const counter = db.collection("limits").doc(key);
  const record = db.collection("enquiries").doc();
  const allowed = await db.runTransaction(async tx => {
    const count = (await tx.get(counter)).data()?.count ?? 0;
    if (count >= 5) return false;
    tx.set(counter, { count: count + 1, expiresAt: new Date(now + 1200000) });
    tx.create(record, {
      ...data, createdAt: new Date(now), expiresAt: new Date(now + 30 * 86400000),
      recipient, status: "pending",
    });
    return true;
  });
  if (!allowed) return 429;
  try {
    const result = await mail.sendMail({
      from: sender, to: recipient, replyTo: data.email,
      subject: "Voltava enquiry — " + data.interest,
      text: ["Reference " + record.id, data.name, data.company, data.email, data.phone, "", data.message].join("\n"),
    });
    if (!result.accepted?.includes(recipient)) throw new Error("Recipient rejected");
  } catch {
    await record.update({ status: "delivery_failed" });
    return 503;
  }
  await record.update({ status: "accepted" });
  return 201;
}
