"use client";

import { getBodyScale } from "@/lib";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

interface CommonContextType {
  isMobile: boolean;
  bodyScale: number;
}

const CommonContext = createContext<CommonContextType | undefined>(undefined);

export const useCommonContext = () => {
  const context = useContext(CommonContext);
  if (!context) {
    throw new Error("useCommonContext must be used within a CommonProvider");
  }
  return context;
};

const Common_BREAKPOINT = 800;

export function CommonProvider({ children } : { children: ReactNode })  {
  const [isMobile, setIsMobile] = useState(false);
  const [bodyScale, setBodyScale] = useState(() => getBodyScale());

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= Common_BREAKPOINT);
      setBodyScale(getBodyScale());
    };

    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <CommonContext.Provider value={{ isMobile, bodyScale }}>
      {children}
    </CommonContext.Provider>
  );
}
