import { useState } from "react";
import { useModalContext } from "@/context/useModalContext";
import GetInTouchStep1 from "./GetInTouchStep1";
import GetInTouchStep2 from "./GetInTouchStep2";
import GetInTouchStep3 from "../GetInTouchModal/GetInTouchStep3";
import GetInTouchStep4 from "./GetInTouchStep4";
import ModalPopup from "@/components/ModalPopup";
import Button from "@/components/Button";
import ChevronLeft from "@/assets/images/common/ChevronLeft.svg";

const stepComponents = [
  GetInTouchStep1,
  GetInTouchStep2,
  GetInTouchStep3,
  GetInTouchStep4,
];

export type ModelType = "subscription" | "project";

export type FormData = {
  services: string[]; // 多选
  options?: string[]; // 可选多选
  needDevelopment?: boolean;
  timeline?: string;
  budget?: string;
  name: string;
  email: string;
  telegram?: string;
  cooperationModel?: ModelType;
};
const GetInTouchModal = () => {
  const { isShowGetInTouchModal, setIsShowGetInTouchModal, formData ,setFormData} =useModalContext();
  const [currentStep, setCurrentStep] = useState(1);

  const totalSteps = stepComponents.length;
  const isFirst = currentStep === 1;
  const isLast = currentStep === totalSteps;

  const CurrentStepComponent = stepComponents[currentStep - 1];
  const canGoNext = () => {
    if (currentStep === 1) {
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
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // 最后一步 → 提交
      console.log("提交数据:", formData);
      // 这里可以调用 API、显示成功弹窗等
      setIsShowGetInTouchModal(false);
      setFormData({
        services: [],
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
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  return (
    <ModalPopup
      visible={isShowGetInTouchModal}
      setVisible={setIsShowGetInTouchModal}
    >
      <div className="flex flex-col min-h-[400px] relative">
        <div className="absolute top-0 right-0 text-[#ffffff99] web:text-[14px] font-[500] line-height-[150%]">
          {currentStep.toString().padStart(2, "0")} /{" "}
          {totalSteps.toString().padStart(2, "0")}
        </div>
        <CurrentStepComponent />
        <div className="mt-auto pt-8 flex justify-between items-center gap-[16px]">
          {!isFirst && (
            <Button onClick={goBack} block type="secondary">
              <span>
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
    </ModalPopup>
  );
};

export default GetInTouchModal;
