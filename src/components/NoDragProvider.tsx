"use client";

import { useEffect } from "react";

export default function NoDragProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const preventDrag = (e: DragEvent) => {
      e.preventDefault();
      return false;
    };

    const preventSelect = (e: Event) => {
      e.preventDefault();
      return false;
    };
    document.addEventListener("dragstart", preventDrag, false);
    return () => {
      document.removeEventListener("dragstart", preventDrag);
    };
  }, []);

  return <>{children}</>;
}