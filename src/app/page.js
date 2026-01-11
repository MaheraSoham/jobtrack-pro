import Link from "next/link";

export default function HomePage() {
  return (
    <main
      className="
        min-h-screen
        bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50
        dark:from-slate-900 dark:via-slate-800 dark:to-slate-900
        flex items-center justify-center px-6
      "
    >
      <div className="relative max-w-5xl w-full grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT (UNCHANGED STRUCTURE) */}
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            JobTrack Pro 🚀
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-lg mb-6">
            A modern job application tracking system built with{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              Next.js, Prisma & Tailwind CSS
            </span>.
          </p>

          <ul className="space-y-3 text-slate-600 dark:text-slate-300 mb-8">
            <li>✅ Track job applications easily</li>
            <li>📊 Real-time dashboard analytics</li>
            <li>🔐 Secure login & protected routes</li>
            <li>⚡ Fast & scalable architecture</li>
          </ul>

          <div className="flex gap-4">
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
            >
              Go to Dashboard
            </Link>

            <Link
              href="/applications"
              className="px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-white/60 dark:hover:bg-slate-700 transition"
            >
              View Applications
            </Link>
          </div>
        </div>

        {/* RIGHT CARD (UNCHANGED STRUCTURE) */}
        <div className="relative bg-white/90 dark:bg-slate-800/90 backdrop-blur rounded-2xl shadow-xl p-8 overflow-hidden">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
            Why JobTrack Pro?
          </h2>

          <div className="space-y-4 text-slate-600 dark:text-slate-300">
            <p>
              Designed for students & professionals preparing for interviews,
              JobTrack Pro helps you stay organized and focused.
            </p>

            <p>
              Built using modern best practices of Next.js App Router,
              authentication, API routes, and database integration.
            </p>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-700 text-sm">
              👨‍💻 Perfect project for interviews & portfolios
            </div>
          </div>

          {/* 🔹 SUBTLE ILLUSTRATION (ONLY CHANGE) */}
          <img
            src="/globe.svg"
            alt=""
            className="
              absolute right-4 bottom-4
              w-48 opacity-10
              pointer-events-none select-none
            "
          />
        </div>

      </div>
    </main>
  );
}
