"use client";

import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import DashboardChart from "../components/DashboardChart";

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    interview: 0,
    offer: 0,
    rejected: 0,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    async function fetchStats() {
      const res = await fetch("/api/applications");
      const data = await res.json();

      setStats({
        total: data.length,
        interview: data.filter(a => a.status === "Interview").length,
        offer: data.filter(a => a.status === "Offer").length,
        rejected: data.filter(a => a.status === "Rejected").length,
      });
    }

    fetchStats();
  }, [mounted]);

  if (!mounted) return null;

  const chartData = [
    { name: "Applied", count: stats.total },
    { name: "Interview", count: stats.interview },
    { name: "Offer", count: stats.offer },
    { name: "Rejected", count: stats.rejected },
  ];

  return (
    <main className="
      min-h-screen p-6
      bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50
      dark:from-slate-900 dark:via-slate-800 dark:to-slate-900
    ">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header with subtle illustration */}
        <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur p-6 rounded-2xl shadow overflow-hidden">
          <h1 className="text-2xl font-bold mb-1">
            Dashboard Overview
          </h1>
          <p className="text-slate-600 dark:text-slate-300">
            Track your job applications and progress
          </p>

          <img
            src="/job.svg"
            alt=""
            className="absolute right-4 bottom-4 w-40 opacity-10 pointer-events-none"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard title="Total Applications" value={stats.total} />
          <StatCard title="Interviews" value={stats.interview} />
          <StatCard title="Offers" value={stats.offer} />
          <StatCard title="Rejected" value={stats.rejected} />
        </div>

        {/* Chart */}
        <DashboardChart data={chartData} />

      </div>
    </main>
  );
}
