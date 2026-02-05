import { useCommonContext } from "@/context/useCommonContext"
import Popup, { PopupFullProps } from "../Popup"
import Modal, { ModalFullProps } from "../Modal"

const ModalPopup = (props: ModalFullProps | PopupFullProps) => {
  const { isMobile } = useCommonContext()
  
  return isMobile? (
    <Popup {...props as PopupFullProps}>
      {props.children}
    </Popup>
    ) : (
    <Modal {...props as ModalFullProps}>
      {props.children}
    </Modal>
  )
}

export default ModalPopup