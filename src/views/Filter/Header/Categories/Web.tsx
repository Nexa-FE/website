import ArrowDownSvg from '@/assets/images/filter/arrow-down.svg'
import { useFilterContext } from '@/context/useFilterContext';
import classNames from 'classnames';

const FilterHeaderCategoriesWeb = () => {
  const { tags } = useFilterContext();

  return (
    <div className="relative">
      <div className={classNames(
        "border-[2px] border-solid border-white/20 rounded-[100px] flex-row-center-between text-white/60",
        'text-[16px] font-medium h-[48px]',
        'px-[24px] gap-[32px] cursor-pointer duration-300',
        'hover:text-white hover:bg-white/4 hover:border-white',
        {
          '!text-white !bg-white/4 !border-white': tags.length > 0,
        }
      )}>
        <span className='duration-300'>Categories</span>
        <span className='stroke-currentColor &[path]:duration-300'>
          <ArrowDownSvg />
        </span>
      </div>
    </div>
  )
}

export default FilterHeaderCategoriesWeb;