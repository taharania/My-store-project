import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function POST() {
  try {
    // 1. Read the existing session cookie
    const cookieStore = await cookies();
    const oldToken =  cookieStore.get("session")?.value;

    if (!oldToken) {
      return NextResponse.json({ error: "No session found" }, { status: 401 });
    }

    // 2. Decode old token (no verify needed)
    const decoded: any = jwt.decode(oldToken);
    if (!decoded?.id) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    // 3. Fetch the latest user data from DB
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // 4. Create a NEW JWT with updated role
    const newToken = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.AUTH_SECRET!,
      { expiresIn: "7d" }
    );

    // 5. Update the session cookie
    const response = NextResponse.json({ token: newToken });
    response.cookies.set("session", newToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (err) {
    console.error("Refresh error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}