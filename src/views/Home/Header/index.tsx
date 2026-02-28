import Button from "@/components/Button";
import Logo from "@/components/Logo";
import classNames from "classnames";
import SocialAndPrivacy from "../Sidebar/SocialAndPrivacy";
import { useCommonContext } from "@/context/useCommonContext";
import { useState } from "react";
import { useModalContext } from "@/context/useModalContext";

const HomeHeader = ({ isButtonInViewport }: { isButtonInViewport: boolean }) => {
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
    <div className={classNames(
      "web-large:hidden fixed top-0 left-0 w-full z-[99]",
    )}>
      <div className={classNames(
        "bg-black flex-row-center-between",
        'web:px-[32px] web:h-[80px]',
        'mobile:vw-px-24 mobile:vw-h-60'
      )}>
        <Logo />
        <div className={classNames(
          "flex web:gap-[20px] mobile:vw-gap-16",
          !isMobile && isButtonInViewport ? 'opacity-0' : 'opacity-100',
          'transition-opacity duration-300',
        )}>
          <div className={classNames(
            isMobile && isButtonInViewport? 'opacity-0' : 'opacity-100',
            isMobile && 'flex-row-center',
            'transition-opacity duration-300',
          )}>
            <Button size={isMobile? 'small' : 'medium'} onClick={onShowGetInTouchModal}>Get in touch </Button>
          </div>
          <SocialAndPrivacy placement='right-bottom' />
        </div>
      </div>
      <div
        className={classNames(
          "bg-[linear-gradient(0deg,rgba(5,5,5,0)_0%,rgba(5,5,5,1)_100%)]",
          'web:h-[48px] mobile:vw-h-48',
        )}
      />
    </div>
  );
};

export default HomeHeader;