"use client";

import AboutUsModal from "@/Modals/AboutUsModal";
import PrivacyModal from "@/Modals/PrivacyModal";
import GetInTouchModal from "@/Modals/GetInTouchModal";
import { createContext, ReactNode, useContext, useState } from "react";

interface ModalContextType {
  isShowAboutUsModal: boolean;
  setIsShowAboutUsModal: (isShowAboutUsModal: boolean) => void;
  isShowPrivacyPolicyModal: boolean;
  setIsShowPrivacyPolicyModal: (isShowPrivacyPolicyModal: boolean) => void;
  isShowGetInTouchModal: boolean;
  setIsShowGetInTouchModal: (isShowGetInTouchModal: boolean) => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const useModalContext = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModalContext must be used within a ModalProvider");
  }
  return context;
};

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isShowAboutUsModal, setIsShowAboutUsModal] = useState(false);
  const [isShowPrivacyPolicyModal, setIsShowPrivacyPolicyModal] = useState(false);
  const [isShowGetInTouchModal, setIsShowGetInTouchModal] = useState(false);

  return (
    <ModalContext.Provider
      value={{
        isShowAboutUsModal,
        setIsShowAboutUsModal,
        isShowGetInTouchModal,
        setIsShowGetInTouchModal,
        isShowPrivacyPolicyModal,
        setIsShowPrivacyPolicyModal,
      }}
    >
      <AboutUsModal />
      <GetInTouchModal />
      <PrivacyModal />
      {children}
    </ModalContext.Provider>
  );
}
