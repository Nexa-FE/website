import ArrowDownSvg from '@/assets/images/filter/arrow-down.svg'
import Popup from '@/components/Popup';
import classNames from 'classnames';
import { useState } from 'react';
import FilterTags from '../../Sidebar/FilterTags';
import { useFilterContext } from '@/context/useFilterContext';

const FilterHeaderCategoriesMobile = () => {
  const [visible, setVisible] = useState(false);
  const { tags } = useFilterContext();

  return (
    <>
      <div
        className={classNames(
          "mobile:vw-border-[1.5] border-solid border-white/20 mobile:vw-rounded-100 flex-row-center-between text-white/60",
          'mobile:vw-text-14 font-medium mobile:vw-h-40',
          'mobile:vw-pl-20 mobile:vw-pr-16 mobile:vw-gap-24',
          {
            '!text-white !bg-white/4 !border-white': tags.length > 0,
          }
        )}
        onClick={() => setVisible(true)}
      >
        <span>Categories</span>
        <span className='stroke-currentColor'>
          <ArrowDownSvg />
        </span>
      </div>
      <Popup fitContent visible={visible} setVisible={setVisible}>
        <div className={classNames(
          'max-h-[60vh] mobile:vw-px-20 mobile:vw-pt-8 mobile:vw-pb-24 overflow-auto hide-scrollbar',
        )}>
          <FilterTags />
        </div>
      </Popup>
    </>
  )
}

export default FilterHeaderCategoriesMobile;