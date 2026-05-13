"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const ToastContext = createContext(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast doit être utilisé dans ToastProvider");
  return ctx;
}

export function ToastProvider({ children }) {
  const [message, setMessage] = useState(null);

  const showToast = useCallback((text) => {
    setMessage(text);
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setMessage(null), 3200);
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-6 left-1/2 z-50 w-[min(92vw,28rem)] -translate-x-1/2"
      >
        {message ? (
          <div className="pointer-events-auto rounded-sm border border-gold/35 bg-card px-4 py-3 font-ui text-sm text-ink shadow-warm">
            {message}
          </div>
        ) : null}
      </div>
    </ToastContext.Provider>
  );
}
