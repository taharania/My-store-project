"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"


export default function createProductPage() {
    const router = useRouter();
    const [form, setForm] = useState({
        title: "",
        description: "",
        price: "",
        imageUrl: "",
    });
    const [message, setMessage] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setMessage("");
        const imageUrl = form.imageUrl || "/placeholder.jpg";

        const res = await fetch("/api/admin/products", {
            method: "POST",
            headers: {"constent-type": "application/json"},
            body: JSON.stringify({
                ...form, price: Number(form.price),
            }),
        });
        const data = await res.json();
        if(res.ok) {
            setMessage("product created succefully");
            setTimeout(() => router.push("/admin"), 1000);

        } else {
            setMessage(`Error: ${data.error}`);
        }

    }
    return (
        <div className="mx-auto max-w-lg py-10">
      <h1 className="text-2xl font-semibold mb-6">Create Product</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full border rounded px-3 py-2"
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full border rounded px-3 py-2"
        />

        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="w-full border rounded px-3 py-2"
        />

        <input
          type="text"
          placeholder="Image URL"
          value={form.imageUrl}
          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          className="w-full border rounded px-3 py-2"
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded hover:bg-zinc-800"
        >
          Create Product
        </button>
      </form>

      {message && <p className="mt-4 text-sm">{message}</p>}
    </div>
 

    )
}