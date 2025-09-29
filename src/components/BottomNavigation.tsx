"use client";

import Link from "next/link";

interface BottomNavigationProps {
  activeTab?: "received" | "sent";
}

export default function BottomNavigation({
  activeTab = "received",
}: BottomNavigationProps) {
  return (
    <div className="flex">
      <Link href="/stats" className="flex-1">
        <div
          className={`py-3 text-sm font-medium text-center ${
            activeTab === "received"
              ? "bg-red-400 text-white"
              : "bg-red-200 text-red-700"
          }`}
        >
          받은편지
        </div>
      </Link>
      <Link href="/detail" className="flex-1">
        <div
          className={`py-3 text-sm font-medium text-center ${
            activeTab === "sent"
              ? "bg-red-400 text-white"
              : "bg-red-200 text-red-700"
          }`}
        >
          보낼편지
        </div>
      </Link>
    </div>
  );
}
