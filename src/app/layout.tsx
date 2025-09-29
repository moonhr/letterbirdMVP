import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "편지새 - 마음을 전하는 편지",
  description:
    "소중한 사람에게 마음을 담은 편지를 보내보세요. 편지새가 당신의 마음을 전달해드립니다.",
  keywords: ["편지", "메시지", "편지새", "마음전달", "감정표현"],
  authors: [{ name: "편지새팀" }],
  creator: "편지새",
  publisher: "편지새",
  openGraph: {
    title: "편지새 - 마음을 전하는 편지",
    description: "소중한 사람에게 마음을 담은 편지를 보내보세요",
    type: "website",
    locale: "ko_KR",
    siteName: "편지새",
  },
  twitter: {
    card: "summary_large_image",
    title: "편지새 - 마음을 전하는 편지",
    description: "소중한 사람에게 마음을 담은 편지를 보내보세요",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/icon-192.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased relative min-h-screen`}
      >
        <Image
          alt="background"
          src={"/background.png"}
          width={1920}
          height={1080}
          className="fixed top-0 left-0 w-full h-full object-cover -z-10"
          priority
        />
        {children}
      </body>
    </html>
  );
}
