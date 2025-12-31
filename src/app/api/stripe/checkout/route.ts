import { NextResponse } from "next/server";
import Stripe from "stripe";
import jwt, { JwtPayload } from "jsonwebtoken";
import { prisma } from "@/lib/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20"
} as any);

export async function POST(req: Request) {
  try {
    // ✅ Extract and verify token
    let token = req.headers.get("authorization")?.replace("Bearer ", "");

if (!token) {
  const cookieHeader = req.headers.get("cookie");
  const sessionCookie = cookieHeader
    ?.split(";")
    .find((c) => c.trim().startsWith("session="));

  if (sessionCookie) {
    token = sessionCookie.split("=")[1];
  }
}
if (!token) {
  return NextResponse.json({ error: "No token provided" }, { status: 401 });
}
if (!token || token.split(".").length !== 3) {
  return NextResponse.json({ error: "Invalid token format" }, { status: 401 });
}



    const payload = jwt.verify(token, process.env.AUTH_SECRET!) as JwtPayload;
    if (!payload?.email) {
      return NextResponse.json({ error: "Invalid session" }, { status: 401 });
    }

    // ✅ Find user
    const user = await prisma.user.findUnique({
      where: { email: payload.email },
    });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // ✅ Get cart items from request
    const { items }: { items: { title: string; price: number; quantity: number }[] } = await req.json();

    const line_items = items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.title,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    // ✅ Create Stripe Checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/orders/thank-you?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cart`,
      metadata: {
        userId: user.id.toString(), // ✅ now safe
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json({ error: "Stripe checkout failed" }, { status: 500 });
  }
}