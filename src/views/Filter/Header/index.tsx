import Button from "@/components/Button";
import classNames from "classnames";
import Link from "next/link";
import ArrowLeftSvg from '@/assets/images/filter/arrow-left.svg'
import { useCommonContext } from "@/context/useCommonContext";
import FilterHeaderCategoriesWeb from "./Categories/Web";
import FilterHeaderCategoriesMobile from "./Categories/Mobile";

const FilterHeader = () => {
  const { isMobile } = useCommonContext();

  return (
    <div className={classNames(
      "web-large:hidden fixed top-0 left-0 w-full z-[99]",
    )}>
      <div className={classNames(
        "bg-black flex-row-center-between",
        'web:px-[32px] web:h-[80px]',
        'mobile:vw-px-24 mobile:vw-h-60'
      )}>
        <Link href="/">
          <Button type="secondary" icon={<ArrowLeftSvg />}>
            Back
          </Button>
        </Link>
        {isMobile ? (
          <FilterHeaderCategoriesMobile />
        ) : (
          <FilterHeaderCategoriesWeb />
        )}
      </div>
    </div>
  );
};

export default FilterHeader;