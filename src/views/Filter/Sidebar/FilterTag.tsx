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
        'web:border-[2px] border-solid border-white/20 web:rounded-[100px]',
        'mobile:vw-border-[1.5] mobile:vw-rounded-100',
        'web:h-[48px] web:px-[24px] web:text-[16px]',
        'mobile:vw-h-48 mobile:vw-px-24 mobile:vw-text-16',
        'flex-row-center font-medium text-white/60',
        'web:hover:border-white web:hover:text-white cursor-pointer duration-300',
        {
          '!border-white !text-white': tags.includes(name),
        }
      )}
      onClick={handleClick}
    >
      {name} ({count})
    </div>
  )
}

export default FilterTag;