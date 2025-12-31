"use client";

import { useState } from "react";
import AddToCartButton from "./AddToCartButton";
import ProductQuickView from "./productQuickVieuw";

type Product = {
  id: number;
  title: string;
  description?: string;
  price: number;
  image?: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className="
          group rounded-xl border bg-white dark:bg-zinc-900 
          p-4 shadow-sm transition hover:shadow-md
        "
      >
        {/* Image */}
        <div className="relative h-40 w-full overflow-hidden rounded-md bg-zinc-100 dark:bg-zinc-800">
          <img
            src={product.image ?? "/images/placeholder.jpg"}
            alt={product.title}
            className="
              h-full w-full object-cover 
              transition-transform duration-300 group-hover:scale-105
            "
          />

          {/* Quick View button */}
          <button
            onClick={() => setOpen(true)}
            className="
              absolute bottom-2 right-2 rounded-md bg-black/70 px-3 py-1 
              text-xs text-white opacity-0 transition group-hover:opacity-100
              dark:bg-white/70 dark:text-black
            "
          >
            Quick View
          </button>
        </div>

        {/* Title */}
        <h2 className="mt-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {product.title}
        </h2>

        {/* Description */}
        <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
          {product.description}
        </p>

        {/* Price */}
        <p className="mt-2 text-base font-semibold text-red-600 dark:text-red-400">
          €{product.price.toFixed(2)}
        </p>

        {/* Add to Cart */}
        <div className="mt-3">
          <AddToCartButton product={product} />
        </div>
      </div>

      {/* Modal */}
      {open && (
        <ProductQuickView product={product} onClose={() => setOpen(false)} />
      )}
    </>
  );
}