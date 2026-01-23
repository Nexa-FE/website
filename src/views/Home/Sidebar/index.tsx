import Button from "@/components/Button";
import Logo from "@/components/Logo";
import ClientScroll from "./ClientScroll";
import SocialAndPrivacy from "./SocialAndPrivacy";

const HomeSidebar = () => {
  return (
    <div className="w-[510px] h-full overflow-y-auto hide-scrollbar">
      <div className="flex-col justify-between h-full gap-[20px] py-[32px] min-h-[500px]">
        <div className="px-[32px]">
          <Logo />
        </div>
        <div className="flex-col gap-[20px] px-[32px]">
          <div className="text-[32px] tracking-[-0.02em]">The creative story surrounding your vision begins here.</div>
          <Button>Get Started</Button>
        </div>
        <div className="flex-col-center gap-[60px]">
          <ClientScroll />
          <SocialAndPrivacy />
        </div>
      </div>
    </div>
  )
}

export default HomeSidebar;