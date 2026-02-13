import Button from "@/components/Button";
import Logo from "@/components/Logo";
import ClientScroll from "./ClientScroll";
import classNames from "classnames";
import SocialAndPrivacy from "./SocialAndPrivacy";
import { forwardRef, useState } from "react";
import { useCommonContext } from "@/context/useCommonContext";
import { useModalContext } from "@/context/useModalContext";

const HomeSidebar = forwardRef<
  HTMLDivElement,
  { ref: React.RefObject<HTMLDivElement> }
>((_, ref) => {
  const { isMobile } = useCommonContext();
  const { setIsShowGetInTouchModal } = useModalContext();
  const [hide, setHide] = useState(false);

  const onShowGetInTouchModal = () => {
    setIsShowGetInTouchModal(true);
    setTimeout(() => {
      setHide(true);
    }, 300);
  };

  return (
    <div
      className={classNames(
        "web-large:w-[534px] web-large:h-full web-large:overflow-y-auto hide-scrollbar",
        "web-mini-and-mobile:w-full",
        "web-mini:pr-[24px]",
        "web:py-[24px] web:pl-[24px]",
        "mobile:vw-pt-120",
      )}
    >
      <div
        className={classNames(
          "flex-col",
          "web-large:h-full web-large:min-h-[514px] web-large:justify-between web-large:gap-[20px]",
          "web-large:py-[32px]",
          "web-mini:pt-[32px] web-mini:pb-[24px]",
        )}
      >
        <div
          className={classNames(
            "web:px-[32px]",
            "mobile:vw-px-20 mobile:vw-py-24 web-mini-and-mobile:hidden",
          )}
        >
          <Logo />
        </div>
        <div
          className={classNames(
            "flex-col",
            "web-mini:pt-[96px] web-mini:pb-[136px] web-mini:pl-[8px]",
            "web:gap-[20px] web-large:px-[32px] web:pt-[20px]",
            "mobile:vw-gap-20 mobile:vw-px-24 mobile:vw-pb-72",
          )}
        >
          <div
            ref={ref}
            className="web:text-[60px] web:leading-[73px] mobile:vw-text-40 mobile:vw-leading-48 flex-col font-alexandria"
          >
            <span>YOUR VISION</span>
            <span>BEGINS HERE.</span>
          </div>
          <div className="flex web:gap-[20px]">
            <Button onClick={onShowGetInTouchModal}>Get in touch</Button>
            {!isMobile && <SocialAndPrivacy />}
          </div>
        </div>
        <ClientScroll />
      </div>
    </div>
  );
});

HomeSidebar.displayName = "HomeSidebar";

export default HomeSidebar;
