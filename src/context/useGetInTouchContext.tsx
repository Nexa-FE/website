"use client";

import { createContext, ReactNode, useContext, useState } from "react";
import { Budget, CooperationModel, Services, Timeline } from "@/constants/services";

export type FormData = {
  services: Services;
  options: string[];
  otherService?: string;
  needDevelopment: boolean;
  timeline: string;
  budget: string;
  name: string;
  email: string;
  telegram: string;
  cooperationModel: CooperationModel;
};

interface GetInTouchContextType {
  formData: FormData;
  setFormData: (formData: FormData) => void;
  updateForm: (updates: Partial<FormData>) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  resetForm: () => void;
}

const GetInTouchContext = createContext<GetInTouchContextType | undefined>(undefined);

export type ModelType = "subscription" | "project";

export const useGetInTouchContext = () => {
  const context = useContext(GetInTouchContext);
  if (!context) {
    throw new Error("useGetInTouchContext must be used within a GetInTouchProvider");
  }
  return context;
};

const defaultFormData: FormData = {
  services: Services.Branding,
  otherService: '',
  options: [],
  needDevelopment: false,
  timeline: Timeline.LessThan2Weeks,
  budget: Budget.UpTo6K,
  cooperationModel: CooperationModel.Subscription,
  name: 'Guest',
  email: "test@gmail.com",
  telegram: '',
}

export function GetInTouchProvider({ children }: { children: ReactNode }) {
  const [formData, setFormData] = useState<FormData>(defaultFormData);
  const [currentStep, setCurrentStep] = useState(4);

  const resetForm = () => {
    setCurrentStep(1);
    setFormData(defaultFormData);
  };

  const updateForm = (updates: Partial<FormData>) => {
    const params = { ...updates }
    
    // 服务选择变化时，重置选项和其他服务
    if (params.services) {
      params.options = [];
      params.otherService = '';
    }

    setFormData((prev) => ({ ...prev, ...params }));
  };

  return (
    <GetInTouchContext.Provider
      value={{
        formData,
        setFormData,
        updateForm,
        currentStep,
        setCurrentStep,
        resetForm,
      }}
    >
      {children}
    </GetInTouchContext.Provider>
  );
}
