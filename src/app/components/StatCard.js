"use client";

export default function StatCard({ title, value }) {
  return (
    <div className="
      bg-white dark:bg-slate-800
      p-6 rounded-xl shadow
      transform transition-all duration-300
      hover:scale-105 hover:shadow-lg
      animate-fadeIn
    ">
      <p className="text-sm text-slate-500">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </div>
  );
}
