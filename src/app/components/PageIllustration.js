"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function PageIllustration({
  title,
  subtitle,
  image,
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // 🔥 hydration safe

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-white dark:bg-slate-800 p-8 rounded-2xl shadow animate-fadeIn">
      
      {/* TEXT */}
      <div className="max-w-xl">
        <h1 className="text-3xl font-bold mb-3">{title}</h1>
        <p className="text-slate-600 dark:text-slate-300">
          {subtitle}
        </p>
      </div>

      {/* IMAGE */}
      <div className="relative w-full md:w-[360px] h-[240px]">
        <Image
          src={image}
          alt="illustration"
          fill
          className="object-contain"
          priority
        />
      </div>
    </div>
  );
}
