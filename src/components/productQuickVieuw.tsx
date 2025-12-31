"use client";

import { useEffect } from "react";
import AddToCartButton from "./AddToCartButton";

type Product = {
  id: number;
  title: string;
  description?: string;
  price: number;
  image?: string;
};

export default function ProductQuickView({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  // Close modal on ESC
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-xl bg-white dark:bg-zinc-900 p-5 shadow-xl animate-fadeIn">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="float-right text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
        >
          ✕
        </button>

        {/* Image */}
        <div className="mt-2 h-56 w-full overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800">
          <img
            src={product.image ?? "/images/placeholder.jpg"}
            alt={product.title}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Content */}
        <h2 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          {product.title}
        </h2>

        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {product.description}
        </p>

        <p className="mt-3 text-lg font-semibold text-red-600 dark:text-red-400">
          €{product.price.toFixed(2)}
        </p>

        <div className="mt-4">
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}