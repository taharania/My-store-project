import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const prisma = new PrismaClient();

export default async function OrdersPage() {
  // ✅ Read session cookie
  const cookieStore = await cookies();
  const sessionCookie =  cookieStore.get("session");

  if (!sessionCookie) {
    return <p className="p-6">You must be logged in to view orders.</p>;
  }

  let userEmail: string | null = null;
  try {
    const decoded: any = jwt.verify(sessionCookie.value, process.env.AUTH_SECRET!);
    userEmail = decoded.email;
  } catch {
    return <p className="p-6">Invalid session. Please log in again.</p>;
  }

  // ✅ Find user
  const user = await prisma.user.findUnique({
    where: { email: userEmail! },
  });

  if (!user) {
    return <p className="p-6">User not found.</p>;
  }

  // ✅ Fetch orders for this user
  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });

  if (orders.length === 0) {
    return <p className="p-6">You have no orders yet.</p>;
  }

  return (
    <div className="mx-auto max-w-2xl py-10">
      <h1 className="text-2xl font-semibold mb-6">Your Orders</h1>
      {orders.map((order) => (
        <div key={order.id} className="border rounded p-4 mb-4">
          <p className="text-sm text-zinc-600">
            Order #{order.id} — {order.createdAt.toDateString()}
          </p>
          <ul className="mt-2 space-y-2">
            {order.items.map((item) => (
              <li key={item.id}>
                {item.product.title} × {item.quantity}
              </li>
            ))}
          </ul>
           <div className="mt-3 font-semibold">Total: ${order.totalPrice.toFixed(2)}</div>

        </div>
      ))}
    </div>
  );
}