"use client";

import Showreel from "@/components/Showreel";
import classNames from "classnames";
import FilterSidebar from "@/views/Filter/Sidebar";
import FilterHeader from "@/views/Filter/Header";
import { useFilterContext } from "@/context/useFilterContext";

export default function FilterPage() {
  const { list } = useFilterContext();

  return (
    <div className={classNames(
      "w-full h-full page-init-animation",
      'web:flex web-mini:flex-col web-large:gap-[20px] web-large:overflow-hidden',
      'web-mini-and-mobile:overflow-y-auto hide-scrollbar',
    )}>
      <FilterHeader />
      <FilterSidebar />
      <Showreel showreels={list} />
    </div>
  );
}
