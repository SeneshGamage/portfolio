import crypto from "node:crypto";
import * as OTPAuth from "otpauth";
import { redis } from "./store";

const mem = new Map(); // used only on your computer, when there is no database
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const same = (a, b) => {
  const h = (v) => crypto.createHash("sha256").update(String(v)).digest();
  return crypto.timingSafeEqual(h(a), h(b));
};

function checkPassword(pw, stored) {
  const [alg, salt, hash] = String(stored || "").split(":");
  if (alg !== "scrypt" || !salt || !hash) return false;
  const a = crypto.scryptSync(pw, Buffer.from(salt, "hex"), 64);
  const b = Buffer.from(hash, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

async function checkCode(code) {
  const secret = process.env.ADMIN_TOTP_SECRET;
  if (!secret || !/^\d{6}$/.test(code)) return false;
  const totp = new OTPAuth.TOTP({ algorithm: "SHA1", digits: 6, period: 30, secret: OTPAuth.Secret.fromBase32(secret) });
  const delta = totp.validate({ token: code, window: 1 });
  if (delta === null) return false;
  const counter = Math.floor(Date.now() / 30000) + delta;
  const last = redis ? Number((await redis.get("totp:last")) || 0) : mem.get("totp:last") || 0;
  if (counter <= last) return false; // a code can only be used once
  if (redis) await redis.set("totp:last", counter, { ex: 300 });
  else mem.set("totp:last", counter);
  return true;
}

const failKey = (ip) => `login:fail:${ip}`;
async function failCount(ip) {
  return redis ? Number((await redis.get(failKey(ip))) || 0) : mem.get(failKey(ip)) || 0;
}
async function addFail(ip) {
  if (redis) {
    const n = await redis.incr(failKey(ip));
    if (n === 1) await redis.expire(failKey(ip), 900);
  } else mem.set(failKey(ip), (mem.get(failKey(ip)) || 0) + 1);
}
async function clearFails(ip) {
  if (redis) await redis.del(failKey(ip));
  else mem.delete(failKey(ip));
}

export async function checkLogin({ email, password, code, ip }) {
  if ((await failCount(ip)) >= 5) return { ok: false, error: "Too many attempts. Try again in 15 minutes." };
  const okEmail = same(email.trim().toLowerCase(), (process.env.ADMIN_EMAIL || "").toLowerCase());
  const okPw = checkPassword(password, process.env.ADMIN_PASSWORD_HASH);
  const ok = okEmail && okPw && (await checkCode(code.replace(/\s/g, "")));
  if (!ok) {
    await addFail(ip);
    await sleep(500);
    return { ok: false, error: "Invalid email, password or code." };
  }
  await clearFails(ip);
  return { ok: true };
}