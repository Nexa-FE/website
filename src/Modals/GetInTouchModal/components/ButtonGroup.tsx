import Button from "@/components/Button";
import { useGetInTouchContext } from "@/context/useGetInTouchContext";
import { useMemo } from "react";
import BackSvg from "@/assets/images/get-in-touch/back.svg";
import { useModalContext } from "@/context/useModalContext";
import { CooperationModel, Services } from "@/constants/services";

interface GetInTouchButtonGroupProps {
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
}

const GetInTouchButtonGroup = (props: GetInTouchButtonGroupProps) => {
  const { disabled, loading, onClick } = props;
  const {
    currentStep,
    setCurrentStep,
    formData,
    setFormData,
  } = useGetInTouchContext();

  const { setIsShowGetInTouchModal }=useModalContext();
  const { hideBackButton, isLast} = useMemo(() => {
    return {
      hideBackButton: currentStep === 1,
      isLast: currentStep === 4,
    };
  }, [currentStep]);

  const onBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const onNext = () => {
    if (isLast) {
      onClick?.();
      console.log("提交数据:", formData);
      setIsShowGetInTouchModal(false);
      setFormData({
        services: Services.Branding,
        options: [],
        otherService: "",
        needDevelopment: false,
        timeline: "",
        budget: "",
        name: "",
        email: "",
        telegram: "",
        cooperationModel: CooperationModel.Subscription,
      });
      setCurrentStep(1);
      return;
    }
    setCurrentStep(currentStep + 1);
  };

  return (
    <div className="flex-row-center web:gap-[16px] mobile:vw-gap-20">
      {!hideBackButton && (
        <Button
          onClick={onBack}
          block
          type="secondary"
          className="mobile:vw-h-48"
          icon={<BackSvg />}
        >
          Back
        </Button>
      )}
      <Button onClick={onNext} block disabled={disabled} loading={loading}>
        {isLast ? "Send Request" : "Continue"}
      </Button>
    </div>
  );
}

export default GetInTouchButtonGroup;