import React, { createContext, useCallback, useContext, useState } from "react";
import Toast from "../components/toast.component";

export type ToastVariant = "success" | "error" | "warning";

interface ToastItem {
  id: string;
  title: string;
  message: string;
  variant: ToastVariant;
  exiting?: boolean;
}

interface ToastContextType {
  success: (message: string, title?: string) => void;
  error: (message: string, title?: string) => void;
  warning: (message: string, title?: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

// global ref
let toastRef: ToastContextType | null = null;

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = (id: string) => {
    setToasts((prev) =>
      prev.map((toast) =>
        toast.id === id ? { ...toast, exiting: true } : toast
      )
    );
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 300); // must match animation duration
  };

  const showToast = useCallback(
    (variant: ToastVariant, message: string, title = variant.toUpperCase()) => {
      const id = `${Date.now()}-${Math.random()}`;
      const newToast: ToastItem = { id, title, message, variant };
      setToasts((prev) => [...prev, newToast]);

      setTimeout(() => {
        dismissToast(id);
      }, 3000);
    },
    []
  );

  const contextValue: ToastContextType = {
    success: (msg, title) => showToast("success", msg, title),
    error: (msg, title) => showToast("error", msg, title),
    warning: (msg, title) => showToast("warning", msg, title),
  };

  // assign to global ref
  toastRef = contextValue;

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div className="fixed top-4 right-[5px] space-y-2 z-[9999] w-[320px] pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto ${
              toast.exiting ? "animate-fade-out-left" : "animate-fade-in-left"
            }`}
          >
            <Toast
              show={true}
              title={toast.title}
              message={toast.message}
              variant={toast.variant}
              onClose={() => dismissToast(toast.id)}
            />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

export const toast = {
  success: (msg: string, title?: string) => toastRef?.success(msg, title),
  error: (msg: string, title?: string) => toastRef?.error(msg, title),
  warning: (msg: string, title?: string) => toastRef?.warning(msg, title),
};
