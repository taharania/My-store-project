import { NextResponse } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";

export async function GET(req: Request) {
  try {
    // ✅ Try to get token from Authorization header
    const authHeader = req.headers.get("authorization");
    let token: string | null = null;

    if (authHeader?.startsWith("Bearer ")) {
      token = authHeader.replace("Bearer ", "").trim();
    }

    // ✅ Fallback: Try to get token from session cookie
    if (!token) {
      const cookieHeader = req.headers.get("cookie");
      const sessionCookie = cookieHeader
        ?.split(";")
        .find((c) => c.trim().startsWith("session="));

      if (sessionCookie) {
        token = sessionCookie.split("=")[1];
      }
    }

    // ✅ If no token found, return null
    if (!token) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    // ✅ Decode and verify token
    const decoded = jwt.verify(token, process.env.AUTH_SECRET!) as JwtPayload;
   
    

    return NextResponse.json({ user: decoded }, { status: 200 });
  } catch (error) {
    console.error("Session error:", error);
    return NextResponse.json({ user: null }, { status: 200 });
  }
}