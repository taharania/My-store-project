import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";

const ADMIN_PATHS = ["/admin"];

export function middleware(req: NextRequest) {
  const url = req.nextUrl.pathname;

  // Only protect admin routes
  const isAdminPath = ADMIN_PATHS.some((path) => url.startsWith(path));
  if (!isAdminPath) return NextResponse.next();

  // Read token
  const token =
    req.cookies.get("session")?.value ||
    req.headers.get("authorization")?.replace("Bearer ", "");

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    const payload = jwt.verify(token, process.env.AUTH_SECRET!) as JwtPayload;

    if (payload.role !== "admin") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  
    return NextResponse.next();
  } catch (err) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: ["/admin/:path*", "/admin"],
};