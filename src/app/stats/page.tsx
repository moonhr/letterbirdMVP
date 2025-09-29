"use client";

import Link from "next/link";
import MobileLayout from "@/components/MobileLayout";

export default function StatsPage() {
  return (
    <MobileLayout activeTab="received">
      <div className="h-full flex flex-col items-center justify-center p-6 ">
        <div className="text-red-500 text-6xl mb-6 heart-beat">❤️</div>
        <div className="text-red-500 text-8xl font-bold mb-4">250</div>
        <div className="text-gray-600 text-lg mb-8 font-medium">
          총 받은 편지
        </div>

        <Link href="/detail" className="w-full max-w-md">
          <div className="w-full bg-white rounded-xl p-6 shadow-lg text-sm cursor-pointer hover:shadow-xl transition-shadow border border-gray-100">
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-700">2023.06.25(일)</span>
                <span className="text-blue-600 font-medium">편지 1통</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-700">2023.06.24(토)</span>
                <span className="text-blue-600 font-medium">편지 2통</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-700">2023.06.23(금)</span>
                <span className="text-blue-600 font-medium">편지 1통</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-700">2023.06.22(목)</span>
                <span className="text-blue-600 font-medium">편지 3통</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-700">2023.06.21(수)</span>
                <span className="text-blue-600 font-medium">편지 1통</span>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </MobileLayout>
  );
}
