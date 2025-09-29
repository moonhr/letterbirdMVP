"use client";

import Link from "next/link";
import MobileLayout from "@/components/MobileLayout";
import Image from "next/image";

export default function Home() {
  return (
    <MobileLayout>
      <div className="h-screen flex flex-col items-center justify-center">
        <Link href="/opened">
          <Image src={"/1.png"} alt="" width={200} height={200} />
        </Link>
      </div>
    </MobileLayout>
  );
}
