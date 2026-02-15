import SuccessIcon from "@/assets/images/get-in-touch/success-icon.svg";
import Button from "@/components/Button";
import { useModalContext } from "@/context/useModalContext";

const PostSuccess = () => {
  const { setIsShowGetInTouchModal } = useModalContext()
  
  return (
    <div className="flex flex-col items-center justify-center web:py-[24px] mobile:vw-pt-32">
      <div className="web:h-[60px] web:w-[60px] mobile:vw-h-40 mobile:vw-w-40">
        <SuccessIcon />
      </div>
      <div className="text-center mobile:vw-pb-64 web:pb-[40px]">
        <div className="web:text-[32px] web:leading-[40px] mobile:vw-text-20 web:font-[500] text-white mobile:vw-py-8 web:py-[8px]">
          All Done !
        </div>
        <div className="web:leading-[150%] web:w-[280px] text-white/60 web:text-[14px] mobile:vw-text-12 mobile:vw-px-32">
          Our team will contact you via email or Telegram soon.
        </div>
      </div>
      <Button block onClick={() => setIsShowGetInTouchModal(false)}>Back to Home</Button>
    </div>
  );
};

export default PostSuccess;