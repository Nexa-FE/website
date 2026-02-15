import ModalPopup from "@/components/ModalPopup";
import Scrollbar, { ScrollRef } from "@/components/Scrollbar";
import { useModalContext } from "@/context/useModalContext";
import { useEffect, useRef } from "react";
import Styles from "./index.module.scss";
import { PrivacyContent } from "./content";

const PrivacyModal = () => {
  const { isShowPrivacyPolicyModal, setIsShowPrivacyPolicyModal } =
    useModalContext();
  const scrollRef = useRef<ScrollRef>(null);

  useEffect(() => {
    if (!isShowPrivacyPolicyModal) {
      scrollRef.current?.scrollToTop();
    }
  }, [isShowPrivacyPolicyModal]);

  return (
    <ModalPopup
      visible={isShowPrivacyPolicyModal}
      setVisible={setIsShowPrivacyPolicyModal}
      fitContent
    >
      <header className="mobile:vw-px-24 flex-col web:gap-[8px] web:pb-[40px] mobile:vw-gap-8 mobile:vw-pb-20">
        <div className="web:text-[32px] web:font-medium text-white leading-[100%] font-alexandria mobile:vw-text-24">Privacy Policy</div>
        <div className="web:text-[16px] web:font-normal text-white/60 leading-[150%] mobile:vw-text-14">Built on trust. Secured by integrity</div>
      </header>
      <Scrollbar ref={scrollRef} className="mobile:max-h-[60dvh] web:max-h-[544px] mobile:vw-px-24 mobile:vw-pb-24">
        <div
          className={Styles.text}
          dangerouslySetInnerHTML={{ __html: PrivacyContent }}
        />
      </Scrollbar>
    </ModalPopup>
  );
};

export default PrivacyModal;
