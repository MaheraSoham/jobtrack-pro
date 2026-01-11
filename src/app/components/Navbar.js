"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { data: session, status } = useSession();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <nav className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LEFT */}
        <Link
          href="/"
          className="text-xl font-bold text-slate-900 dark:text-white"
        >
          JobTrack Pro
        </Link>

        {/* CENTER */}
        {session && (
          <div className="hidden md:flex gap-6 text-sm font-medium">
            <Link href="/dashboard" className="hover:text-blue-600">
              Dashboard
            </Link>
            <Link href="/applications" className="hover:text-blue-600">
              Applications
            </Link>
          </div>
        )}

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          {/* Theme Toggle */}
          <button
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
            className="px-3 py-2 rounded-lg border text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {theme === "dark" ? "☀ Light" : "🌙 Dark"}
          </button>

          {/* Auth Buttons */}
          {status === "authenticated" ? (
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="px-4 py-2 rounded-lg bg-red-500 text-white text-sm hover:bg-red-600 transition"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 transition"
            >
              Login
            </Link>
          )}

        </div>
      </div>
    </nav>
  );
}
