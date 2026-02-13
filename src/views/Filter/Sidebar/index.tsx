import Button from "@/components/Button";
import classNames from "classnames";
import ArrowLeftSvg from '@/assets/images/filter/arrow-left.svg'
import Link from "next/link";
import FilterTags from "./FilterTags";

const FilterSidebar = () => {
  return (
    <div className={classNames(
      'web-large:w-[510px] web-large:h-full web-large:overflow-y-auto hide-scrollbar',
      'web-mini-and-mobile:w-full',
      'web-mini:pr-[24px] web-mini:pt-[48px]',
      'web:py-[24px] web:pl-[24px]',
      'mobile:vw-pt-28',
    )}>
      <div className={classNames(
        'web-large:h-full web-large:gap-[56px] flex-col web-large:p-[16px]',
        'web-mini:pt-[60px] web-mini:pb-[0px]'
      )}>
        <div className='flex-row-center-between web-mini-and-mobile:hidden'>
          <Link href="/">
            <Button type="secondary" icon={<ArrowLeftSvg />}>
              Back
            </Button>
          </Link>
          <Link href="/filter" className="web:text-[16px] font-medium web:leading-[48px] text-white/60 hover:text-white cursor-pointer duration-300">
            Reset
          </Link>
        </div>
        <div className="flex-1 mobile:hidden">
          <FilterTags />
        </div>
      </div>
    </div>
  )
}

export default FilterSidebar;