import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const [products, orders] = await Promise.all([
    prisma.product.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        items: { include: { product: true } },
        user: true,
      },
    }),
  ]);

  return (
    <main className="mx-auto max-w-5xl py-10">
      <h1 className="text-3xl font-semibold mb-6">Admin Dashboard</h1>

      {/* Overview */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-3">Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded border p-4">
            <p className="text-sm text-zinc-500">Total Products</p>
            <p className="text-2xl font-bold">{products.length}</p>
          </div>

          <div className="rounded border p-4">
            <p className="text-sm text-zinc-500">Total Orders</p>
            <p className="text-2xl font-bold">{orders.length}</p>
          </div>

          <div className="rounded border p-4">
            <p className="text-sm text-zinc-500">Total Revenue</p>
            <p className="text-2xl font-bold">
              $
              {orders.reduce((sum, o) => sum + o.totalPrice, 0).toFixed(2)}
            </p>
          </div>
        </div>
      </section>

      {/* Orders Table */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-3">Recent Orders</h2>
        <div className="overflow-x-auto rounded border">
          <table className="min-w-full text-sm">
            <thead className="bg-zinc-100">
              <tr>
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">User</th>
                <th className="px-4 py-2 text-left">Total</th>
                <th className="px-4 py-2 text-left">Stripe Session</th>
                <th className="px-4 py-2 text-left">Created</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t">
                  <td className="px-4 py-2">{order.id}</td>
                  <td className="px-4 py-2">{order.user?.email}</td>
                  <td className="px-4 py-2">${order.totalPrice.toFixed(2)}</td>
                  <td className="px-4 py-2 text-xs">{order.stripeSessionId}</td>
                  <td className="px-4 py-2 text-xs">
                    {new Date(order.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Products */}
      <section className="mt-10">
  <div className="flex items-center justify-between mb-4">
    <h2 className="text-xl font-semibold">Products</h2>
    <Link
      href="/admin/products/new"
      className="rounded bg-gray px-4 py-2 text-black hover:bg-blue-200"
    >
      + Create Product
    </Link>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    {products.map((product) => (
      <div key={product.id} className="border rounded p-4">
        <img
          src={product.imageUrl ? `/images/${product.imageUrl}` : "/images/placeholder.jpg"}
          alt={product.title}
          className="w-full h-40 object-cover rounded"
        />
        <h3 className="font-semibold mt-2">{product.title}</h3>
        <p className="text-sm text-zinc-500">${product.price.toFixed(2)}</p>
      </div>
    ))}
  </div>
</section>
    </main>
  );
}