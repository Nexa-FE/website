import { FilterTagItemType } from "@/constants/showreel";
import { useFilterContext } from "@/context/useFilterContext";
import classNames from "classnames";

const FilterTag = (props: FilterTagItemType) => {
  const { name, count } = props;
  const { tags, setTags } = useFilterContext();

  const handleClick = () => {
    if (tags.includes(name)) {
      setTags(tags.filter((tag) => tag !== name));
    } else {
      setTags([...tags, name]);
    }
  };

  return (
    <div
      className={classNames(
        'border-[2px] border-solid border-white/20 rounded-[100px]',
        'h-[48px] flex-row-center',
        'px-[24px] text-[16px] font-medium text-white/60',
        'hover:border-white hover:text-white cursor-pointer duration-300',
        {
          'border-white !text-white': tags.includes(name),
        }
      )}
      onClick={handleClick}
    >
      {name} ({count})
    </div>
  )
}

export default FilterTag;