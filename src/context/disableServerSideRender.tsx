"use client";
import { useState, useEffect } from "react";

function getIsClient() {
  return typeof window !== "undefined";
}

function DisableServerSideRender({ children }: { children: React.ReactNode }) {
  const [isRenderPage, setIsRenderPage] = useState(false);

  useEffect(() => {
    setIsRenderPage(getIsClient());
  }, []);

  if (isRenderPage) {
    return children;
  }

  return null;
}

export default DisableServerSideRender;
