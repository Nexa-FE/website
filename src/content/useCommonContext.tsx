"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

interface CommonContextType {
  isMobile: boolean;
}

const CommonContext = createContext<CommonContextType | undefined>(undefined);

export const useCommonContext = () => {
  const context = useContext(CommonContext);
  if (!context) {
    throw new Error("useCommonContext must be used within a CommonProvider");
  }
  return context;
};

interface CommonProviderProps {
  children: ReactNode;
}

const Common_BREAKPOINT = 900;

export function CommonProvider({
  children,
}: CommonProviderProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= Common_BREAKPOINT);
    };

    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <CommonContext.Provider value={{ isMobile }}>
      {children}
    </CommonContext.Provider>
  );
}
