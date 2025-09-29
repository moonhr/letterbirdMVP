"use client";

import Link from "next/link";

export default function Header() {
  return (
    <div className="bg-red-500 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 bg-red-600 rounded-full"></div>
        <Link href="/">
          <span className="text-white text-sm cursor-pointer hover:underline">
            2025.05.10
          </span>
        </Link>
      </div>
      <div className="text-white">❤️</div>
    </div>
  );
}
