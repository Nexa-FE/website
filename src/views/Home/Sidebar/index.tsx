import Button from "@/components/Button";
import Logo from "@/components/Logo";
import ClientScroll from "./ClientScroll";
import SocialAndPrivacy from "./SocialAndPrivacy";

const HomeSidebar = () => {
  return (
    <div className="web-large:w-[534px] 2xl:!w-[596px] web-large:h-full overflow-y-auto hide-scrollbar py-[24px] pl-[24px] web-mini-and-mobile:w-full web-mini:pr-[24px]">
      <div className="web-large:h-full web-large:min-h-[700px] web-large:justify-between flex-col web-large:gap-[20px] py-[32px]">
        <div className="px-[32px]">
          <Logo />
        </div>
        <div className="web-mini:pt-[128px] web-mini:pb-[140px] flex-col gap-[20px] px-[32px]">
          <div className="text-[32px] flex-col">
            <span>The creative story surrounding</span>
            <span>your vision begins here.</span>
          </div>
          <Button>Get in touch</Button>
        </div>
        <div className="flex-col gap-[60px]">
          <ClientScroll />
          <SocialAndPrivacy />
        </div>
      </div>
    </div>
  )
}

export default HomeSidebar;