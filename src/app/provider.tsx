import { ModalProvider } from "@/context/useModalContext";
import { CommonProvider } from "@/context/useCommonContext";
import DisableServerSideRender from "@/context/disableServerSideRender";
import { GetInTouchProvider } from "@/context/useGetInTouchContext";
const Provider = ({ children }: { children: React.ReactNode }) => {
  return (
    <DisableServerSideRender>
      <CommonProvider>
        <GetInTouchProvider>
          <ModalProvider>
            {children}
          </ModalProvider>
        </GetInTouchProvider>
      </CommonProvider>
    </DisableServerSideRender>
  )
}

export default Provider;