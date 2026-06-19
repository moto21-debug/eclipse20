import crypto from "node:crypto";
import { createSessionCookie } from "./session.js";

const verifyPassword = (password) => {
  if (!process.env.APP_PASSWORD) {
    throw new Error("Missing required APP_PASSWORD environment variable");
  }

  const normalize = (value) => String(value || "").trim().toLowerCase();
  const expected = crypto.createHash("sha256").update(normalize(process.env.APP_PASSWORD)).digest();
  const actual = crypto.createHash("sha256").update(normalize(password)).digest();

  return crypto.timingSafeEqual(expected, actual);
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { password } = req.body || {};

    if (!verifyPassword(password)) {
      return res.status(401).json({ error: "Invalid password" });
    }

    res.setHeader("Set-Cookie", createSessionCookie());
    res.setHeader("Cache-Control", "no-store, max-age=0");
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Failed to authenticate private birthday site", error);
    return res.status(500).json({ error: "Unable to authenticate" });
  }
}
