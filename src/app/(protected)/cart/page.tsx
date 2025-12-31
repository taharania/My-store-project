"use client";

import { useCart } from "@/lib/store/cart";
import CheckOutButton from "./CheckOutButton";

export default function CartPage() {
  const { items, removeItem, clearCart, increaseQuantity, decreaseQuantity } = useCart();

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="mx-auto max-w-3xl py-10">
      <h1 className="text-2xl font-semibold">Your Cart</h1>

      {items.length === 0 ? (
        <p className="mt-4 text-zinc-900">Your cart is empty.</p>
      ) : (
        <div className="mt-6 space-y-6">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between border-b pb-4">
              <div>
                <h2 className="text-lg font-medium">{item.title}</h2>
                <p className="text-sm text-zinc-600">Qty: {item.quantity}</p>
                <p className="text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                
              </div>
               <button
                  onClick={() => decreaseQuantity(item.id)}
                  className="px-2 py-1 rounded bg-zinc-200 hover:bg-zinc-300"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => increaseQuantity(item.id)}
                  className="px-2 py-1 rounded bg-zinc-200 hover:bg-zinc-300"
                >
                  +
                </button>

              <button
                onClick={() => removeItem(item.id)}
                className="rounded-md bg-red-500 px-3 py-1.5 text-sm text-white hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
            
          <div className="mt-6 flex justify-between items-center">
            <p className="text-lg font-semibold">Total: ${total.toFixed(2)}</p>
            <button
              onClick={clearCart}
              className="rounded-md bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
            >
              Clear Cart
            </button>
            
            
          </div>

         <CheckOutButton/>
        </div>
      )}
    </div>
  );
}