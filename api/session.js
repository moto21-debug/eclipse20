import crypto from "node:crypto";

const COOKIE_NAME = "birthday_access";
const SESSION_DURATION_SECONDS = 24 * 60 * 60;

const getSessionSecret = () => {
  if (!process.env.SESSION_SECRET) {
    throw new Error("Missing required SESSION_SECRET environment variable");
  }

  return process.env.SESSION_SECRET;
};

const sign = (payload) =>
  crypto.createHmac("sha256", getSessionSecret()).update(payload).digest("base64url");

export const createSessionToken = () => {
  const payload = Buffer.from(
    JSON.stringify({
      exp: Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS,
    })
  ).toString("base64url");

  return `${payload}.${sign(payload)}`;
};

export const createSessionCookie = () => {
  const token = createSessionToken();
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";

  return `${COOKIE_NAME}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_DURATION_SECONDS}${secure}`;
};

export const hasValidSession = (cookieHeader = "") => {
  const cookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE_NAME}=`));

  if (!cookie) return false;

  const token = cookie.slice(COOKIE_NAME.length + 1);
  const [payload, signature] = token.split(".");

  if (!payload || !signature || sign(payload) !== signature) {
    return false;
  }

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof session.exp === "number" && session.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
};
