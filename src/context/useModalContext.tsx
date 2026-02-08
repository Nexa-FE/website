"use client";

import AboutUsModal from "@/Modals/AboutUsModal";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

interface ModalContextType {
  isShowAboutUsModal: boolean;
  setIsShowAboutUsModal: (isShowAboutUsModal: boolean) => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const useModalContext = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModalContext must be used within a ModalProvider");
  }
  return context;
};

export function ModalProvider({ children } : { children: ReactNode }) {
  const [isShowAboutUsModal, setIsShowAboutUsModal] = useState(false);

  return (
    <ModalContext.Provider value={{ isShowAboutUsModal, setIsShowAboutUsModal }}>
      <AboutUsModal />
      {children}
    </ModalContext.Provider>
  );
}
