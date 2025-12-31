export default async function HomePage() {
  return (
    <section className="py-20 bg-red-400">
      <div className="mx-auto max-w-6xl px-6 ">
        
        {/* Hero Card */}
        <div className="rounded-2xl border bg-white px-10 py-16 shadow-sm text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900">
            Welcome to taha Store
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-600">
            Discover my store full 
            of amazing products at unbeatable prices. Shop now and enjoy exclusive deals!
            
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex justify-center gap-4">
            <a
              href="/products"
              className="rounded-md bg-red-600 px-6 py-3 text-white text-sm font-medium hover:bg-red-700 transition"
            >
              Browse Products
            </a>

            <a
              href="/cart"
              className="rounded-md border bg-orange-300 border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 transition"
            >
              View Cart
            </a>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3 text-center">
          <div>
            <h3 className="text-lg font-semibold">🚚 Fast Delivery</h3>
            <p className="mt-2 text-sm text-zinc-600">
              Quick and reliable shipping on all orders.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">🔒 Secure Payments</h3>
            <p className="mt-2 text-sm text-zinc-600">
              Powered by Stripe for safe and smooth checkout.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">⭐ Quality Products</h3>
            <p className="mt-2 text-sm text-zinc-600">
              Curated items with excellent value and design.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
