"use client";

import { FilterProvider } from "@/context/useFilterContext";
import FilterPage from "@/views/Filter";

export default function Page() {
  return (
    <FilterProvider>
      <FilterPage />
    </FilterProvider>
  );
}
