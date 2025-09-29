import { ReactNode } from "react";

interface PhoneLayoutProps {
  children: ReactNode;
  activeTab?: "received" | "sent";
  showDarkHeader?: boolean;
}

export default function PhoneLayout({
  children,
  activeTab = "received",
  showDarkHeader = false,
}: PhoneLayoutProps) {
  return (
    <div className="min-h-screen letterbird-container flex items-center justify-center p-4">
      <div className="phone-frame w-full max-w-sm mx-auto bg-white overflow-hidden">
        {/* Header */}
        <div className="bg-red-500 px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-600 rounded-full"></div>
            <span className="text-white text-sm">2025.05.10</span>
          </div>
          <div className="text-white">❤️</div>
        </div>

        {/* Content */}
        <div
          className={`h-96 relative overflow-hidden ${
            showDarkHeader ? "bg-gray-800" : "bg-white"
          }`}
        >
          {children}
        </div>

        {/* Bottom Navigation */}
        <div className="flex">
          <div
            className={`flex-1 py-3 text-sm font-medium text-center ${
              activeTab === "received"
                ? "bg-red-400 text-white"
                : "bg-red-200 text-red-700"
            }`}
          >
            받은편지
          </div>
          <div
            className={`flex-1 py-3 text-sm font-medium text-center ${
              activeTab === "sent"
                ? "bg-red-400 text-white"
                : "bg-red-200 text-red-700"
            }`}
          >
            보낸편지
          </div>
        </div>
      </div>
    </div>
  );
}
