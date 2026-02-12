import { useEffect } from "react";
import { useModalContext } from "@/context/useModalContext";
import ModalPopup from "@/components/ModalPopup";
import classNames from "classnames";
import ServicesStep from "./ServicesStep";
import { useGetInTouchContext } from "@/context/useGetInTouchContext";

const GetInTouchModal = () => {
  const { isShowGetInTouchModal, setIsShowGetInTouchModal } = useModalContext();
  const { resetForm, currentStep } = useGetInTouchContext();

  useEffect(() => {
    if (!isShowGetInTouchModal) {
      resetForm();
    }
  }, [isShowGetInTouchModal]);
  
  return (
    <ModalPopup
      visible={isShowGetInTouchModal}
      setVisible={setIsShowGetInTouchModal}
      width={560}
      fitContent
    >
      <div className={classNames(
        "mobile:vw-px-24 mobile:vw-pt-8 mobile:vw-pb-24",
        'web:h-[656px]'
      )}>
        {currentStep === 1 && <ServicesStep />}
      </div>
    </ModalPopup>
  );
};

export default GetInTouchModal;
