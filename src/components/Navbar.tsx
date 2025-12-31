"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./darkMOodeToogle";

export default function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchSession() {
      try {
        const res = await fetch("/api/auth/session");
        const data = await res.json();
        setUser(data.user); // null or decoded JWT
      } catch (err) {
        console.error("Session fetch error:", err);
        setUser(null);
      }
    }

    fetchSession();
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-md dark:bg-zinc-900/80 transition-colors">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        
        {/* Left: Logo */}
        <Link href="/" className="text-xl font-semibold tracking-tight hover:opacity-80 transition">
          My Store
        </Link>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/products" className="hover:text-red-500 dark:hover:text-red-400 transition ">
            Products
          </Link>
          <Link href="/orders" className="hover:text-red-500 dark:hover:text-red-400 transition">
            Orders
          </Link>
          <Link href="/cart" className="hover:text-red-500 dark:hover:text-red-400 transition">
            Cart
          </Link>
        </div>

        {/* Right: Auth + Theme */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link
                href="/profile"
                className="hidden sm:block text-sm hover:text-red-500 dark:hover:text-red-400 transition"
              >
                Hello, {user.email || "user"}
              </Link>
              <button
                onClick={handleLogout}
                className="text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition"
              >
                Register
              </Link>
            </>
          )}

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}