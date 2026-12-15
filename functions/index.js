import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { defineJsonSecret } from "firebase-functions/params";
import { onRequest } from "firebase-functions/v2/https";
import nodemailer from "nodemailer";
import { receive } from "./enquiry.js";

const db = getFirestore(initializeApp(), "enquiries");
const settings = defineJsonSecret("ENQUIRY_CONFIG");

export const submitEnquiry = onRequest({
  region: "asia-south1", secrets: [settings], maxInstances: 5, timeoutSeconds: 45,
}, async (req, res) => {
  res.set("Cache-Control", "no-store");
  try {
    const { host, port = 465, user, pass, sender, salt } = settings.value();
    if (!host || !user || !pass || !sender || !salt || salt.length < 32) throw new Error("Invalid configuration");
    const mail = nodemailer.createTransport({
      host, port, secure: true, auth: { user, pass },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000,
    });
    const status = await receive(req, { db, mail, sender, salt });
    res.status(status).json({ success: status === 201 });
  } catch {
    res.status(503).json({ success: false });
  }
});
