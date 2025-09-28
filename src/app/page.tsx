"use client";

import { useState } from "react";

// 페이지별 메타데이터는 클라이언트 컴포넌트에서는 직접 설정할 수 없으므로
// layout.tsx에서 전역으로 설정했습니다.

export default function Home() {
  const [letter, setLetter] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [isDelivering, setIsDelivering] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSend = () => {
    if (letter.trim() && selectedDate) {
      setIsDelivering(true);

      // 3초 후 성공 메시지 표시
      setTimeout(() => {
        setIsDelivering(false);
        setShowSuccess(true);

        // 2초 후 초기화
        setTimeout(() => {
          setShowSuccess(false);
          setLetter("");
          setSelectedDate("");
        }, 2000);
      }, 3000);
    }
  };

  const resetApp = () => {
    setLetter("");
    setSelectedDate("");
    setIsDelivering(false);
    setShowSuccess(false);
  };

  // 오늘 날짜를 YYYY-MM-DD 형식으로 가져오기
  const today = new Date().toISOString().split("T")[0];

  return (
    <div
      className="h-screen flex items-center justify-center w-full p-7"
      style={{
        backgroundImage: "url(/background.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {!isDelivering && !showSuccess && (
        <div className="flex flex-col justify-center gap-5 w-full">
          <div className="w-full flex flex-col items-center gap-4 px-4">
            <h2 className="text-2xl font-bold">상대방이 받게될 날 📅</h2>
            <div className="bg-white rounded-3xl shadow-lg w-full  opacity-50">
              <input
                aria-label="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={today}
                className="w-full text-lg p-2 border-2 border-gray-200 rounded-3xl focus:outline-none focus:border-blue-500 cursor-pointer "
              />
            </div>
          </div>
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full text-center">
            <textarea
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
              placeholder="소중한 사람에게 전하고 싶은 말을 써주세요..."
              className="w-full bg-white h-100 p-5 rounded-lg text-base mb-5 transition-colors focus:outline-none focus:border-blue-500"
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!letter.trim() || !selectedDate}
            type="button"
            className="blur-bg-only text-white border-none py-4 px-8 rounded-full text-lg font-semibold cursor-pointer transition-all hover:transform hover:-translate-y-1 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed relative z-10"
          >
            편지 보내기 🕊️
          </button>
        </div>
      )}

      {isDelivering && (
        <div className="text-center ">
          <div className="text-6xl animate-fly inline-block">🕊️</div>
          <div className="text-3xl animate-letter-fly inline-block ml-5">
            ✉️
          </div>
          <p className="text-2xl mt-8 animate-pulse">편지를 배송 중입니다...</p>
        </div>
      )}

      {showSuccess && (
        <div className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-md">
          <h2 className="text-gray-800 mb-4 text-2xl font-bold">
            편지가 성공적으로 전달되었습니다! 🎉
          </h2>
          {selectedDate && (
            <p className="text-gray-600 mb-6 text-lg">
              {new Date(selectedDate).toLocaleDateString("ko-KR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
              에 도착 예정입니다
            </p>
          )}
          <button
            onClick={resetApp}
            type="button"
            className="bg-blur-red text-white border-none py-3 px-6 rounded-2xl text-base cursor-pointer transition-transform hover:-translate-y-1"
          >
            새 편지 쓰기
          </button>
        </div>
      )}
    </div>
  );
}
