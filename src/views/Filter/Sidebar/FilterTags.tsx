import FilterTag from "./FilterTag";
import { useFilterContext } from "@/context/useFilterContext";

const FilterTags = () => {
  const { allTags } = useFilterContext();
  
  return (
    <div className="flex flex-wrap gap-[12px]">
      {allTags.map(item => (
        <FilterTag key={item.name} {...item} />
      ))}
    </div>
  )
}

export default FilterTags;