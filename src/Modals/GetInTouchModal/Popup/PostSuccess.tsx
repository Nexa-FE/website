import SuccessIcon from "@/assets/images/get-in-touch/success.svg";
import Button from "@/components/Button";
import ModalPopup from "@/components/ModalPopup";
import { useModalContext } from "@/context/useModalContext";

const PostSuccess = () => {
  const { isShowPostSuccessModal, setIsShowPostSuccessModal } = useModalContext();
  return (
    <ModalPopup
      visible={isShowPostSuccessModal}
      setVisible={setIsShowPostSuccessModal}
      fitContent
      width={560}
    >
      <div className="flex flex-col items-center justify-center  web:h-[293px] web:py-[24px] mobile:vw-py-32 mobile:vw-px-24">
        <div className="web:h-[60px] web:w-[60px] mobile:vw-h-40 mobile:vw-w-40">
          <SuccessIcon />
        </div>
        <div className="text-center mobile:vw-pb-52 web:pb-[40px]">
          <div className="web:text-[32px] mobile:vw-text-20 web:font-[500] text-white mobile:vw-pb-12 web:pb-8">
            All Done !
          </div>
          <div className="web:leading-[150%] text-white/60 web:text-[14px] mobile:vw-text-12 mobile:vw-pb-12">
            Our team will contact you via email or Telegram soon.
          </div>
        </div>
        <Button block onClick={()=>setIsShowPostSuccessModal(false)}>Back to Home</Button>
      </div>
    </ModalPopup>
  );
};

export default PostSuccess;