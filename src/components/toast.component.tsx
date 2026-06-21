import React, { useEffect } from "react";
import clsx from "clsx";

type ToastVariant = "success" | "error" | "warning";

interface ToastProps {
  variant?: ToastVariant;
  title: string;
  message: string;
  show: boolean;
  duration?: number; // optional auto-close (ms)
  onClose?: () => void; // optional close handler
}

const ICONS: Record<ToastVariant, JSX.Element> = {
  success: <i className="ri-checkbox-circle-line text-green-600 text-lg" />,
  error: <i className="ri-close-circle-line text-red-600 text-lg" />,
  warning: <i className="ri-error-warning-line text-yellow-600 text-lg" />,
};

const COLORS: Record<ToastVariant, string> = {
  success: "bg-green-50 border-green-600",
  error: "bg-red-50 border-red-600",
  warning: "bg-yellow-50 border-yellow-600",
};

const TEXT_COLOR: Record<ToastVariant, string> = {
  success: "text-green-800",
  error: "text-red-800",
  warning: "text-yellow-800",
};

const Toast: React.FC<ToastProps> = ({
  variant = "success",
  title,
  message,
  show,
  duration = 3000,
  onClose,
}) => {
  useEffect(() => {
    if (show && duration && onClose) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  if (!show) return null;

  return (
    <div
      className={clsx(
        "flex items-start gap-2 p-3 rounded-md border-l-4 shadow-md max-w-sm",
        COLORS[variant],
        "fixed top-4 right-2 z-50"
      )}
    >
      <div className="pt-1">{ICONS[variant]}</div>
      <div className="text-sm flex-1">
        <div className={clsx("font-medium", TEXT_COLOR[variant])}>{title}</div>
        <div className="text-gray-700">{message}</div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-700 transition-colors duration-200"
          aria-label="Close toast"
        >
          <i className="ri-close-line text-lg" />
        </button>
      )}
    </div>
  );
};

export default Toast;
