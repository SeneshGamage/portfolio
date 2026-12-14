import { Redis } from "@upstash/redis";
import { promises as fs } from "fs";
import path from "path";

// Uses Upstash Redis when its env vars exist (Vercel). Otherwise falls back to a local
// file (.data/referrals.json) so you can test on your own computer without any setup.
const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
export const redis = url && token ? new Redis({ url, token }) : null;
const file = path.join(process.cwd(), ".data", "referrals.json");

async function readFile() {
  try { return JSON.parse(await fs.readFile(file, "utf8")); } catch { return []; }
}
async function writeFile(list) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(list, null, 2));
}
const rawList = async () => (redis ? await redis.lrange("referrals", 0, -1) : await readFile());

export async function listReferrals() {
  return (await rawList()).filter((r) => r && typeof r === "object");
}
export async function addReferral(item) {
  if (redis) return redis.lpush("referrals", item);
  const list = await readFile();
  //list.unshift({ ...item, approved: true }); // auto-approved locally so you can see the carousel
  list.unshift({ ...item, approved: !process.env.LOCAL_PENDING });
  await writeFile(list);
}
export async function updateReferral(id, patch) {
  const list = await rawList();
  const i = list.findIndex((r) => r && r.id === id);
  if (i < 0) return false;
  if (redis) await redis.lset("referrals", i, { ...list[i], ...patch });
  else { list[i] = { ...list[i], ...patch }; await writeFile(list); }
  return true;
}
export const approveReferral = (id) => updateReferral(id, { approved: true, rejected: false });
export async function deleteReferral(id) {
  const list = await rawList();
  const i = list.findIndex((r) => r && r.id === id);
  if (i < 0) return false;
  if (redis) {
    await redis.lset("referrals", i, "__deleted__");
    await redis.lrem("referrals", 0, "__deleted__");
  } else {
    await writeFile(list.filter((_, n) => n !== i));
  }
  return true;
}