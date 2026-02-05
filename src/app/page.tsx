"use client";

import HomeHeader from "@/views/Home/Header";
import HomeShowreel from "@/views/Home/Showreel";
import HomeSidebar from "@/views/Home/Sidebar";
import classNames from "classnames";

export default function Home() {
  return (
    <div className={classNames(
      "w-full h-full page-init-animation",
      'web-large:flex web-large:gap-[20px] web-large:overflow-hidden',
      'web-mini-and-mobile:overflow-y-auto web-mini-and-mobile:hide-scrollbar',
    )}>
      <HomeHeader />
      <HomeSidebar />
      <HomeShowreel />
    </div>
  );
}
