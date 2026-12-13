import crypto from "node:crypto";
import * as OTPAuth from "otpauth";
import QRCode from "qrcode";

const [email, password] = process.argv.slice(2);
if (!email || !password || password.length < 12) {
  console.log('Usage: node scripts/setup-admin.mjs "you@example.com" "a-password-of-12-or-more-characters"');
  process.exit(1);
}
const salt = crypto.randomBytes(16);
const hash = crypto.scryptSync(password, salt, 64);
const secret = new OTPAuth.Secret({ size: 20 }).base32;
const totp = new OTPAuth.TOTP({
  issuer: "Portfolio dashboard", label: email, algorithm: "SHA1", digits: 6, period: 30,
  secret: OTPAuth.Secret.fromBase32(secret),
});
await QRCode.toFile("admin-2fa-qr.png", totp.toString(), { width: 360, margin: 2 });

console.log("\nAdd these four lines to your .env file and to Vercel (Settings > Environment Variables):\n");
console.log(`ADMIN_EMAIL=${email}`);
console.log(`ADMIN_PASSWORD_HASH=scrypt:${salt.toString("hex")}:${hash.toString("hex")}`);
console.log(`ADMIN_TOTP_SECRET=${secret}`);
console.log(`SESSION_SECRET=${crypto.randomBytes(48).toString("hex")}`);
console.log("\nNow open admin-2fa-qr.png and scan it with your authenticator app. Delete the file afterwards.\n");