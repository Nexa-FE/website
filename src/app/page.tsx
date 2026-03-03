"use client";

import Showreel from "@/components/Showreel";
import { showreels } from "@/constants/showreel";
import useInViewport from "@/hooks/useInViewport";
import HomeHeader from "@/views/Home/Header";
import HomeSidebar from "@/views/Home/Sidebar";
import classNames from "classnames";
import { useRef } from "react";

export default function Home() {
  const sloganRef = useRef<HTMLDivElement>(null);
  const isButtonInViewport = useInViewport({
    ref: sloganRef,
    threshold: 0.1,
  });

  return (
    <div className={classNames(
      "w-full h-full page-init-animation",
      'web-large:flex web-large:gap-[20px] web-large:overflow-hidden',
      'web-mini-and-mobile:overflow-y-auto hide-scrollbar',
      "scale-wrapper"
    )}>
      <HomeHeader isButtonInViewport={isButtonInViewport} />
      <HomeSidebar ref={sloganRef} />
      <Showreel showreels={showreels} />
    </div>
  );
}
