import { NextResponse } from "next/server";


export async function POST() {
 
  // ✅ Clear the session cookie
  const response = NextResponse.json({ message: "Logged out successfully" });
  response.cookies.set("session", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0, // expire immediately
  });
  

  return response;
}