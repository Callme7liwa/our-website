"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type CursorContextValue = {
  label: string | null;
  setLabel: (label: string | null) => void;
};

const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [label, setLabelState] = useState<string | null>(null);

  const setLabel = useCallback((next: string | null) => {
    setLabelState((prev) => (prev === next ? prev : next));
  }, []);

  const value = useMemo(
    () => ({
      label,
      setLabel,
    }),
    [label, setLabel],
  );

  return (
    <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
  );
}

export function useCursorLabel() {
  const ctx = useContext(CursorContext);
  if (!ctx) {
    throw new Error("useCursorLabel must be used within CursorProvider");
  }
  return ctx;
}
