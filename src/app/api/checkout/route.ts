import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import jwt, { JwtPayload } from "jsonwebtoken";



export async function POST(req: Request) {
  try {
    // ✅ Extract and verify token
    const token = req.headers.get("authorization")?.replace("Bearer ", "");
    if (!token) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 });
    }
     if (!process.env.AUTH_SECRET) {
      throw new Error("AUTH_SECRET not configured");
    }


    const payload = jwt.verify(token, process.env.AUTH_SECRET!) as JwtPayload;
    if (!payload?.email) {
      return NextResponse.json({ error: "Invalid session" }, { status: 401 });
    }

    // ✅ Get cart items from request
    const { items }: { items: { id: number; quantity: number; price: number }[] } = await req.json();

    // ✅ Find user
    const user = await prisma.user.findUnique({
      where: { email: payload.email },
    });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // ✅ Create order with nested order items
    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await prisma.order.create({
      data: {
        userId: user.id,
        totalPrice,
        items: {
          create: items.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
        include: { items: { include: { product: true } } },

    });

    return NextResponse.json({ order });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
