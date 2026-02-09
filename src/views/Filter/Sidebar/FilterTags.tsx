import { useCommonContext } from "@/context/useCommonContext";
import FilterTag from "./FilterTag";
import { useFilterContext } from "@/context/useFilterContext";
import { useMemo } from "react";

const FilterTags = () => {
  const { displayTags, allTags } = useFilterContext();
  const { isMobile } = useCommonContext();

  const list = useMemo(() => {
    return isMobile? allTags : displayTags;
  }, [displayTags, allTags, isMobile]);
  
  return (
    <div className="flex flex-wrap gap-[12px]">
      {list.map(item => (
        <FilterTag key={item.name} {...item} />
      ))}
    </div>
  )
}

export default FilterTags;