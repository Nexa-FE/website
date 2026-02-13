import Button from "@/components/Button";
import { useGetInTouchContext } from "@/context/useGetInTouchContext";
import { useMemo } from "react";
import BackSvg from "@/assets/images/get-in-touch/back.svg";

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
  } = useGetInTouchContext();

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
    }
    setCurrentStep(currentStep + 1);
  };

  return (
    <div className="flex mobile:flex-col web:gap-[16px] mobile:vw-gap-20">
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