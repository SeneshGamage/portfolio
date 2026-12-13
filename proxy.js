import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(req) {
  if (req.nextUrl.pathname === "/dashboard/login") return NextResponse.next();
  const secret = process.env.SESSION_SECRET || "";
  const token = req.cookies.get("sg_admin")?.value;
  if (secret.length >= 32 && token) {
    try {
      await jwtVerify(token, new TextEncoder().encode(secret), { algorithms: ["HS256"] });
      return NextResponse.next();
    } catch {}
  }
  return NextResponse.redirect(new URL("/dashboard/login", req.url));
}

export const config = { matcher: ["/dashboard/:path*"] };