"use client";

import Link from "next/link";
import MobileLayout from "@/components/MobileLayout";

export default function DetailPage() {
  return (
    <MobileLayout activeTab="sent">
      <div className="h-full p-6 overflow-y-auto bg-white">
        <div className="bg-gray-50 rounded-lg p-4 mb-6 shadow-sm">
          <div className="text-sm text-gray-600 mb-2">상대방이 받게될 날</div>
          <div className="bg-white rounded px-4 py-3 text-base font-medium border">
            2025.05.15
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 text-base leading-relaxed space-y-6 shadow-sm mb-6">
          <p>
            안녕하세요! 오늘은 정말 좋은 날이네요. 날씨도 좋고 기분도 좋고,
            무엇보다 당신에게 편지를 쓸 수 있어서 행복합니다.
          </p>

          <p>
            요즘 어떻게 지내시나요? 건강은 괜찮으신지, 일은 잘 되어가는지
            궁금합니다. 저는 요즘 새로운 취미를 시작했어요.
          </p>

          <p>
            편지를 통해 마음을 전달하는 것이 이렇게 특별한 일인지 몰랐습니다.
            당신도 곧 답장해주세요.
          </p>

          <div className="mt-8 text-right text-sm text-gray-500">
            보낸 사람: ㅇㅇㅇ
          </div>
        </div>

        <div className="flex justify-center">
          <Link href="/letters">
            <button className="bg-red-400 hover:bg-red-500 text-white px-8 py-3 rounded-full text-base font-medium transition-colors">
              답장하기
            </button>
          </Link>
        </div>
      </div>
    </MobileLayout>
  );
}
