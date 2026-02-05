import { ModalProvider } from "@/context/useModalContext";
import { CommonProvider } from "@/context/useCommonContext";
import DisableServerSideRender from "@/context/disableServerSideRender";
const Provider = ({ children }: { children: React.ReactNode }) => {
  return (
    <DisableServerSideRender>
      <CommonProvider>
        <ModalProvider>
          {children}
        </ModalProvider>
      </CommonProvider>
    </DisableServerSideRender>
  )
}

export default Provider;