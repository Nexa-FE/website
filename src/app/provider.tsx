import { ModalProvider } from "@/context/useModalContext";
import { CommonProvider } from "@/context/useCommonContext";
import DisableServerSideRender from "@/context/disableServerSideRender";
import { GetInTouchProvider } from "@/context/useGetInTouchContext";
import NoDragProvider from "@/components/NoDragProvider";
const Provider = ({ children }: { children: React.ReactNode }) => {
  return (
    <DisableServerSideRender>
      <CommonProvider>
        <GetInTouchProvider>
          <ModalProvider>
            <NoDragProvider>
              <div className="scale-wrapper">
                {children}
              </div>
            </NoDragProvider>
          </ModalProvider>
        </GetInTouchProvider>
      </CommonProvider>
    </DisableServerSideRender>
  )
}

export default Provider;