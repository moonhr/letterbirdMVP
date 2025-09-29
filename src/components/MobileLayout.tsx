import { ReactNode } from "react";
import Header from "./Header";
import BottomNavigation from "./BottomNavigation";

interface MobileLayoutProps {
  children: ReactNode;
  activeTab?: "received" | "sent";
  showBottomNav?: boolean;
}

export default function MobileLayout({
  children,
  activeTab = "received",
  showBottomNav = true,
}: MobileLayoutProps) {
  return (
    <div className="h-screen flex flex-col">
      <Header />

      <div className="flex-1 overflow-hidden">{children}</div>

      {showBottomNav && <BottomNavigation activeTab={activeTab} />}
    </div>
  );
}
