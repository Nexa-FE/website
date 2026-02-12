import { useState } from "react";
import { useModalContext } from "@/context/useModalContext";
import GetInTouchStep1 from "./GetInTouchStep1";
import GetInTouchStep2 from "./GetInTouchStep2";
import GetInTouchStep3 from "../GetInTouchModal/GetInTouchStep3";
import GetInTouchStep4 from "./GetInTouchStep4";
import ModalPopup from "@/components/ModalPopup";
import Button from "@/components/Button";
import ChevronLeft from "@/assets/images/common/ChevronLeft.svg";
import classNames from "classnames";
import { Services } from "@/constants/services";

const stepComponents = [
  GetInTouchStep1,
  GetInTouchStep2,
  GetInTouchStep3,
  GetInTouchStep4,
];

export type ModelType = "subscription" | "project";

export type FormData = {
  services: Services | string;
  options?: string[];
  otherService?: string;
  needDevelopment?: boolean;
  timeline?: string;
  budget?: string;
  name: string;
  email: string;
  telegram?: string;
  cooperationModel?: ModelType;
};
const GetInTouchModal = () => {
  const { isShowGetInTouchModal, setIsShowGetInTouchModal, formData, setFormData } = useModalContext();
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");


  const totalSteps = stepComponents.length;
  const isFirst = currentStep === 1;
  const isLast = currentStep === totalSteps;

  const CurrentStepComponent = stepComponents[currentStep - 1];
  const canGoNext = () => {
    if (currentStep === 1) {
      const isOtherSelected = formData.services?.includes("Other") ?? false;
      if (isOtherSelected) {
        return !!formData.otherService?.trim();
      }
      return formData.services.length >= 1;
    }
    if (currentStep === 2) {
      return !!formData.timeline && !!formData.budget;
    }
    if (currentStep === 4) {
      const email = formData.email?.trim();
      const isValid =
        email && /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
      return !!formData.name?.trim() && isValid;
    }
    return true;
  };

  const goNext = () => {
    if (!canGoNext()) return;
    setDirection("forward");
    console.log("direction", direction);
    console.log(1);
    
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    } else {
      console.log("提交数据:", formData);
      setIsShowGetInTouchModal(false);
      setFormData({
        services: '',
        options: [],
        needDevelopment: false,
        timeline: "",
        budget: "",
        name: "",
        email: "",
        telegram: "",
        cooperationModel: undefined,
      });
      setCurrentStep(1);
    }
  };

  const goBack = () => {
    setDirection("backward");
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  return (
    <ModalPopup
      visible={isShowGetInTouchModal}
      setVisible={setIsShowGetInTouchModal}
      width={560}
      fitContent>
      <div className={classNames(
        "flex flex-col min-h-[400px]  mobile:vw-px-24 mobile:vw-pt-20 mobile:vw-pb-32",
        "step-transition",
        direction === "forward" ? "step-forward" : "step-backward",
      )}>
        <div className="relative">
          <span
            className={classNames(
              "absolute web:top-[7px] mobile:vw-t-8 right-0",
              "text-[#ffffff99] web:text-[14px] mobile:vw-text-12 font-[500] web:leading-[150%]",
            )}>
            {currentStep.toString().padStart(2, "0")} /{" "}
            {totalSteps.toString().padStart(2, "0")}
          </span>
          <CurrentStepComponent />
          <div className="mt-auto web:pt-[20px] mobile:vw-pt-20  flex justify-between items-center web:gap-[16px] mobile:vw-gap-20">
            {!isFirst && (
              <Button
                onClick={goBack}
                block
                type="secondary"
                className="mobile:vw-h-48">
                <span className="mobile:vw-w-20 mobile:vw-h-20 web:w-[20px] web:h-[20px] ">
                  <ChevronLeft />
                </span>
                Back
              </Button>
            )}
            <Button onClick={goNext} block disabled={!canGoNext()}>
              {isLast ? "Send Request" : "Continue"}
            </Button>
          </div>
        </div>
      </div>
    </ModalPopup>
  );
};

export default GetInTouchModal;
