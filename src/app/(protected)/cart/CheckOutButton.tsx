"use client";

import { useCart } from "@/lib/store/cart";
import { useRouter } from "next/navigation";

export default function CheckOutButton() {
  const { items, clearCart } = useCart();
  const router = useRouter();

  async function handleCheckout() {
    try {
    

      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
         
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            title: item.title,
            price: item.price,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await res.json();

      if (data.url) {
        clearCart();
        window.location.href = data.url;
      } else {
        alert("❌ Stripe checkout failed.");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      alert("❌ Something went wrong during checkout.");
    }
  }

  return (
    <button
      onClick={handleCheckout}
      className="mt-6 w-full rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
    >
      Place Order
    </button>
  );
}