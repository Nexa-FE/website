import ModalPopup from "@/components/ModalPopup";
import { useModalContext } from "@/context/useModalContext";

const AboutUsModal = () => {
  const { isShowAboutUsModal, setIsShowAboutUsModal } = useModalContext();

  return (
    <ModalPopup title="Where vision meets execution." visible={isShowAboutUsModal} setVisible={setIsShowAboutUsModal}>
      <div>123</div>
    </ModalPopup>
  )
}

export default AboutUsModal;