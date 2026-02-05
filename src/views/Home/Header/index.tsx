import Logo from "@/components/Logo";
import classNames from "classnames";

const HomeHeader = () => {
  return (
    <div className={classNames(
      "web:hidden fixed top-0 left-0 w-full mobile:vw-h-60 bg-black z-10 flex-row-center-between mobile:vw-px-20",
    )}>
      <Logo />
    </div>
  );
};

export default HomeHeader;