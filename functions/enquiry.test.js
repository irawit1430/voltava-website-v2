import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { initializeApp, deleteApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { receive } from "./enquiry.js";

const projectId = "demo-voltava";
const host = process.env.FIRESTORE_EMULATOR_HOST;
if (host !== "127.0.0.1:8181") throw new Error("Run with the local Firestore emulator on port 8181");
const app = initializeApp({ projectId });
const db = getFirestore(app, "enquiries");
const reference = randomUUID();
const messages = [];
const deps = {
  db, salt: reference, sender: "test@example.invalid",
  mail: { sendMail: async msg => {
    messages.push(msg);
    return { accepted: [msg.to] };
  } },
};
const body = { name: "Test", email: "qa@example.invalid", message: reference };
const request = { method: "POST", is: type => type === "application/json", ip: "127.0.0.1", body };

test("reject invalid requests and recipient overrides", async () => {
  for (const extra of [{ to: "other@example.invalid" }, { interest: "unknown" }, { message: " " },
    { phone: "-------" }, { email: "test@example.invalid\r\nBcc:other@example.invalid" }, { name: "x".repeat(101) }]) {
    assert.equal(await receive({ ...request, body: { ...body, ...extra } }, deps), 400);
  }
  assert.equal(await receive({ ...request, method: "GET" }, deps), 405);
  assert.equal(await receive({ ...request, is: () => false }, deps), 415);
  assert.equal(messages.length, 0);
});

test("persist and route each topic, then enforce the submission limit", async () => {
  for (const interest of ["OEM Partnership", "Dealer", "BESS", "Careers", "Business Partnership"]) {
    const status = await receive({ ...request, body: { ...body, interest } }, deps);
    assert.equal(status, 201);
    const msg = messages.at(-1);
    assert.equal(msg.to, "gaurav@voltava.in");
    assert.equal(msg.replyTo, body.email);
    assert.ok(msg.subject.endsWith(interest));
    const record = (await db.collection("enquiries").doc(msg.text.split("\n")[0].split(" ")[1]).get()).data();
    assert.equal(record.status, "accepted");
    assert.equal(record.interest, interest);
    assert.equal(record.message, reference);
    assert.ok(record.expiresAt.toMillis() > Date.now());
  }
  assert.equal(await receive(request, deps), 429);
  assert.equal(messages.length, 5);
});

test("provider failure never reports success and leaves a traceable record", async () => {
  const status = await receive({ ...request, ip: "127.0.0.2" }, { ...deps, mail: {
    sendMail: async () => { throw new Error("simulated outage"); },
  } });
  assert.equal(status, 503);
  const records = await db.collection("enquiries").where("message", "==", reference).get();
  assert.equal(records.docs.filter(doc => doc.data().status === "delivery_failed").length, 1);
});

test("deny unauthenticated reads and writes to the named database", async () => {
  const url = 'http://' + host + '/v1/projects/' + projectId + '/databases/enquiries/documents/enquiries';
  assert.equal((await fetch(url)).status, 403);
  assert.equal((await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: '{"fields":{}}' })).status, 403);
});
test.after(() => deleteApp(app));
