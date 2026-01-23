"use client";

import HomeShowreel from "@/views/Home/Showreel";
import HomeSidebar from "@/views/Home/Sidebar";

export default function Home() {
  return (
    <div className="h-screen w-screen p-[24px] flex gap-[20px] overflow-hidden page-init-animation">
      <HomeSidebar />
      <HomeShowreel />
    </div>
  );
}
