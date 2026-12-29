import { createContext, useContext } from "react";
import { useProgress } from "../hooks/useProgress";

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const value = useProgress();
  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProgressContext() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgressContext должен вызываться внутри ProgressProvider");
  return ctx;
}
