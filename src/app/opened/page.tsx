"use client";

import Link from "next/link";
import MobileLayout from "@/components/MobileLayout";
import Image from "next/image";

export default function OpenedPage() {
  return (
    <MobileLayout>
      <div className="h-screen flex flex-col items-center justify-center ">
        <Link href={"./"}>
          <Image src={"/2.png"} alt="" width={200} height={200} />
        </Link>
      </div>
    </MobileLayout>
  );
}
