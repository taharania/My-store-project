"use client";

import { useEffect, useState } from "react";

export default function UserPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      const token = localStorage.getItem("auth-token");
      const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};

      try {
        const res = await fetch("/api/auth/session", { headers });
        const data = await res.json();
        setUser(data.user);
      } catch (err) {
        console.error("Session fetch error:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl py-10">
        <h1 className="text-xl font-semibold">My Store</h1>
        <p className="mt-4 text-zinc-600">Loading your account...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl py-10">
        <h1 className="text-xl font-semibold">My Store</h1>
        <p className="mt-4 text-red-600">Session expired or not found. Please log in again.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl py-10">
      <h1 className="text-xl font-semibold">Welcome, {user.name}</h1>
      <p className="mt-2 text-zinc-900">Email: {user.email}</p>

      <div className="mt-6 space-x-4">
        <a
          href="/orders"
          className="rounded-md bg-blue-400 px-4 py-2 text-white hover:bg-blue-700"
        >
          View Orders
        </a>
        <a
          href="/cart"
          className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Go to Cart
        </a>
      </div>
    </div>
  );
}