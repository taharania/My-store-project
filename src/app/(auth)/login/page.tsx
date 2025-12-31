"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok && data.token) {
      setMessage("Logged in successfully! Redirecting...");

      // ✅ Refresh cookie and session
      await fetch("/api/auth/refresh", { method: "POST" });

      // ✅ Optional: fetch session to decide where to redirect
      const sessionRes = await fetch("/api/auth/session");
      const sessionData = await sessionRes.json();

      const targetRoute = sessionData.user?.role === "admin" ? "/admin" : "/user";

      // ✅ Redirect and force re-render
      router.push(targetRoute);
      router.refresh(); // 🔥 forces Navbar to re-run useEffect
    } else {
      setMessage(`Error: ${data.error}`);
    }
  }

  return (
    <div className="mx-auto max-w-md py-10 bg" >
      <h1 className="text-xl font-semibold">Login</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full rounded-md border px-3 py-2 bg-white "
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full rounded-md border px-3 py-2 bg-white"
        />
        <button
          type="submit"
          disabled={message.includes("Redirecting")}
          className="w-full rounded-md bg-red-700 px-3 py-2 text-white hover:bg-zinc-800 disabled:opacity-50"
        >
          Login
        </button>
      </form>
      {message && <p className="mt-4 text-sm">{message}</p>}
    </div>
  );
}