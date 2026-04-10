import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const COOKIE_NAME = "crm_session";

function secretKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret) return null;
  return new TextEncoder().encode(secret);
}

async function authed(req: NextRequest) {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  const key = secretKey();
  if (!token || !key) return false;
  try {
    const { payload } = await jwtVerify(token, key);
    return payload?.role === "admin";
  } catch {
    return false;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/api")) {
    // Public intake endpoint stays open.
    if (pathname.startsWith("/api/leads/public")) return NextResponse.next();
    // Auth endpoints stay open.
    if (pathname.startsWith("/api/auth")) return NextResponse.next();
    // Everything else requires auth.
    if (!(await authed(req))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return NextResponse.next();
  }

  // Allow login page.
  if (pathname === "/login") return NextResponse.next();

  // Protect app pages.
  if (!(await authed(req))) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};

