import { useGetInTouchContext } from "@/context/useGetInTouchContext";

interface GetInTouchModalHeaderProps {
  title: string;
}

const GetInTouchModalHeader = (props: GetInTouchModalHeaderProps) => {
  const { title } = props;
  const { currentStep } = useGetInTouchContext();

  return (
    <div className="flex-row-center-between">
      <div className="web:text-[32px] web:leading-[40px] mobile:vw-text-24 mobile:leading-[100%] web:font-[500] text-white font-alexandria">
        {title}
      </div>
      <div className="web:text-[14px] mobile:vw-text-12 web:font-[500] text-white/60">
        0{currentStep} / 04
      </div>
    </div>
  );
};

export default GetInTouchModalHeader;