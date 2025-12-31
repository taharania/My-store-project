import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";


export default async function ProductsPage() {
  // ✅ Check session
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;

  let user = null;
  if (token) {
    try {
      user = jwt.verify(token, process.env.AUTH_SECRET!);
    } catch {
      user = null;
    }
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md py-10">
        <h1 className="text-xl font-semibold">Access Denied</h1>
        <p className="mt-2 text-zinc-600">You must be logged in to view products.</p>
      </div>
    );
  }

  // ✅ Fetch products from Prisma
  const products = await prisma.product.findMany();

 return (
    <div className="mx-auto max-w-4xl py-10">
      <h1 className="text-2xl font-semibold">Products</h1>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard
    key={p.id}
    product={{
      id: p.id,
      title: p.title,
      price: p.price,
      image: p.image ?? undefined,
      description: p.description ?? undefined,
    }}
  />


        ))}
      </div>
    </div>
  );

}