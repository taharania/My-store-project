import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";



export const metadata: Metadata = {
  title: "My Store",
  description: "Modern e-commerce built with Next.js 16 and Prisma",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-dvh bg-white text-zinc-900 dark:bg-zinc-600 dark:text-zinc-100 transition-colors">
        <div className="flex min-h-dvh flex-col bg-neutral-600">
          <Navbar />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">{children}</main>
          <footer className="border-t bg-white dark:bg-zinc-950 transition-colors">
            <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-zinc-600 dark:text-zinc-400">
              © {new Date().getFullYear()} My Store. All rights reserved.
            </div>
          </footer>
        </div>
      </body>
    </html>

  );
}