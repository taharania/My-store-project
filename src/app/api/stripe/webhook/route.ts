import { NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";

export const config = {
  api: {
    bodyParser: false, // Stripe requires raw body
  },
};

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20"
} as any);

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("stripe-signature")!;

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature error:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // Handle successful payment
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    // 1. Prevent duplicate orders
    const existingOrder = await prisma.order.findFirst({
      where: { stripeSessionId: session.id },
    });

    if (existingOrder) {
      console.log("Order already exists, skipping:", existingOrder.id);
      return NextResponse.json({ received: true });
    }

    // 2. Validate metadata
    if (!session.metadata?.userId) {
      console.error("Missing userId in session metadata");
      return NextResponse.json({ error: "Missing userId" }, { status: 400 });
    }

    // 3. Get purchased items from Stripe
    const lineItems = await stripe.checkout.sessions.listLineItems(session.id);

    // 4. Create order in your DB
    const order = await prisma.order.create({
      data: {
        userId: Number(session.metadata.userId),
        totalPrice: session.amount_total! / 100,
        stripeSessionId: session.id, // store session ID on the order
        items: {
          create: lineItems.data.map((item) => ({
            // IMPORTANT: productId must come from metadata, not Stripe product ID
            productId: Number(item.price?.metadata?.productId),
            quantity: item.quantity!,
            price: item.amount_total! / 100,
          })),
        },
      },
    });

    console.log("Order created:", order.id);
  }

  return NextResponse.json({ received: true });
}