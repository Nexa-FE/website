import Button from "@/components/Button";
import Logo from "@/components/Logo";
import ClientScroll from "./ClientScroll";

const HomeSidebar = () => {
  return (
    <div className="w-[510px] flex-col h-full gap-[20px]">
      <div className="p-[32px] flex-col justify-between flex-1 gap-[20px]">
        <Logo />
        <div className="flex-col gap-[20px]">
          <div className="text-[32px] tracking-[-0.02em]">The creative story surrounding your vision begins here.</div>
          <Button>Get Started</Button>
        </div>
      </div>
      <div className="pt-[145px] pb-[32px] flex-col-center gap-[60px]">
        <ClientScroll />
        <div className="h-[24px] flex-row-center"></div>
      </div>
    </div>
  )
}

export default HomeSidebar;