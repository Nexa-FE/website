import LogoSvg from "@/assets/images/common/logo.svg";
import classNames from "classnames";
const Logo = () => {
  return (
    <div className={classNames(
      "web:w-[246px] web:h-[20px]",
      'mobile:vw-w-148 mobile:vw-h-12'
    )}>
      <LogoSvg />
    </div>
  )
}

export default Logo;