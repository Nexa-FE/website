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
      <div className={Styles.text}>
        <header className="mobile:vw-px-24">
          <h1>Privacy Policy</h1>
          <p>Built on trust. Secured by integrity</p>
        </header>
      </div>
      <Scrollbar ref={scrollRef} className="mobile:max-h-[60dvh] mobile:vw-px-24 mobile:pb-[24px]">
        <div
          className={Styles.text}
          dangerouslySetInnerHTML={{ __html: PrivacyContent }}
        />
      </Scrollbar>
    </ModalPopup>
  );
};

export default PrivacyModal;
