"use client";

import { useCart } from "@/lib/store/cart";
import { useRouter } from "next/navigation";

export default function AddToCartButton({
  product,
}: {
  product: { id: number; title: string; price: number; image?: string };
}) {
  const addItem = useCart((state) => state.addItem);
  const router = useRouter();

  function handleAdd() {
    addItem(product);        // ✅ add to Zustand cart
    router.push("/cart");    // ✅ redirect to cart page
  }

  return (
    <button
      onClick={handleAdd}
      className="mt-2 rounded bg-black px-3 py-2 text-sm text-white hover:bg-blue-800"
    >
      Add To Cart
    </button>
  );
}
