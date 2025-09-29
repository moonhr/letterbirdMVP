"use client";

import Link from "next/link";
import MobileLayout from "@/components/MobileLayout";

export default function LettersPage() {
  return (
    <MobileLayout>
      <div className="h-full flex flex-col items-center justify-center p-8 ">
        <Link href="/settings">
          <div className="relative mb-12 letter-stack cursor-pointer hover:scale-105 transition-transform">
            <div
              className="w-32 h-20 bg-yellow-300 rounded-lg transform rotate-12 absolute shadow-lg letter-float"
              style={{ animationDelay: "0s" }}
            ></div>
            <div
              className="w-32 h-20 bg-red-300 rounded-lg transform rotate-6 absolute shadow-lg letter-float"
              style={{ animationDelay: "0.5s" }}
            ></div>
            <div
              className="w-32 h-20 bg-green-300 rounded-lg transform -rotate-3 absolute shadow-lg letter-float"
              style={{ animationDelay: "1s" }}
            ></div>
            <div
              className="w-32 h-20 bg-blue-300 rounded-lg transform -rotate-12 absolute shadow-lg letter-float"
              style={{ animationDelay: "1.5s" }}
            ></div>
            <div
              className="w-32 h-20 bg-purple-300 rounded-lg relative shadow-lg letter-float"
              style={{ animationDelay: "2s" }}
            ></div>
          </div>
        </Link>

        <div className="text-4xl font-bold mb-4 text-gray-800">8/100</div>
        <div className="text-lg text-gray-600 font-medium">받은편지 보관함</div>
      </div>
    </MobileLayout>
  );
}
