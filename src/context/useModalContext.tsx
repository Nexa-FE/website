"use client";

import AboutUsModal from "@/Modals/AboutUsModal";
import PrivacyModal from "@/Modals/PrivacyModal";
import GetInTouchModal from "@/Modals/GetInTouchModal";
import { createContext, ReactNode, useContext, useState } from "react";
import PostSuccess from "@/Modals/GetInTouchModal/Popup/PostSuccess";

interface ModalContextType {
  isShowAboutUsModal: boolean;
  setIsShowAboutUsModal: (isShowAboutUsModal: boolean) => void;
  isShowPrivacyPolicyModal: boolean;
  setIsShowPrivacyPolicyModal: (isShowPrivacyPolicyModal: boolean) => void;
  isShowGetInTouchModal: boolean;
  setIsShowGetInTouchModal: (isShowGetInTouchModal: boolean) => void;
  isShowPostSuccessModal: boolean;
  setIsShowPostSuccessModal: (isShowPostSuccessModal: boolean) => void;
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
  const [isShowGetInTouchModal, setIsShowGetInTouchModal] = useState(true);
  const [isShowPostSuccessModal, setIsShowPostSuccessModal] = useState(false);

  return (
    <ModalContext.Provider
      value={{
        isShowAboutUsModal,
        setIsShowAboutUsModal,
        isShowGetInTouchModal,
        setIsShowGetInTouchModal,
        isShowPrivacyPolicyModal,
        setIsShowPrivacyPolicyModal,
        isShowPostSuccessModal,
        setIsShowPostSuccessModal,
      }}
    >
      <AboutUsModal />
      <GetInTouchModal />
      <PrivacyModal />
      <PostSuccess />
      {children}
    </ModalContext.Provider>
  );
}
