import Button from "@/components/Button";
import Logo from "@/components/Logo";
import ClientScroll from "./ClientScroll";
import classNames from "classnames";
import SocialAndPrivacy from "./SocialAndPrivacy";

const HomeSidebar = () => {
  return (
    <div className={classNames(
      'web-large:w-[534px] web-large:h-full web-large:overflow-y-auto hide-scrollbar',
      'web-mini-and-mobile:w-full',
      'web-mini:pr-[24px]',
      'web:py-[24px] web:pl-[24px]',
      'mobile:vw-pt-140'
    )}>
      <div className={classNames(
        "flex-col",
        'web-large:h-full web-large:min-h-[600px] web-large:justify-between web-large:gap-[20px]',
        'web-large:py-[32px]',
        'web-mini:pt-[32px] web-mini:pb-[24px]'
      )}>
        <div className={classNames(
          "web:px-[32px]",
          'mobile:vw-px-20 mobile:vw-py-24 mobile:hidden'
        )}>
          <Logo />
        </div>
        <div className={classNames(
          "flex-col",
          'web-mini:pt-[128px] web-mini:pb-[140px]',
          'web:gap-[20px] web:px-[32px] web:pt-[20px]',
          'mobile:vw-gap-20'
        )}>
          <div className="text-[60px] leading-[73px] flex-col font-alexandria">
            <span>YOUR VISION</span>
            <span>BEGINS HERE.</span>
          </div>
          <div className="flex gap-[20px]">
            <Button>Get in touch</Button>
            <SocialAndPrivacy />
          </div>
        </div>
        <ClientScroll />
      </div>
    </div>
  )
}

export default HomeSidebar;