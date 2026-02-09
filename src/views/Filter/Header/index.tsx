import Logo from "@/components/Logo";
import classNames from "classnames";

const FilterHeader = () => {
  return (
    <div className={classNames(
      "web-large:hidden fixed top-0 left-0 w-full z-[99]",
    )}>
      <div className={classNames(
        "bg-black flex-row-center-between",
        'web:px-[32px] web:h-[80px]',
        'mobile:vw-px-24 mobile:vw-h-60'
      )}>
        <Logo />
      </div>
      <div
        className={classNames(
          "bg-[linear-gradient(0deg,rgba(5,5,5,0)_0%,rgba(5,5,5,1)_100%)] backdrop-blur-[4px]",
          'web:h-[48px] mobile:vw-h-48',
        )}
      />
    </div>
  );
};

export default FilterHeader;