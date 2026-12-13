
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

import { X, CheckCircle2, AlertCircle, Info } from "lucide-react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type, id: Date.now() });
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}

      {toast && (
        <div
          key={toast.id}
          role="alert"
          className="fixed right-5 top-5 z-[100] flex w-[calc(100%-40px)] max-w-sm items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-2xl"
        >
          <div className={`mt-0.5 ${
            toast.type === "error"
              ? "text-red-600"
              : toast.type === "info"
              ? "text-blue-600"
              : "text-green-600"
          }`}>
            {toast.type === "error" ? (
              <AlertCircle size={22} />
            ) : toast.type === "info" ? (
              <Info size={22} />
            ) : (
              <CheckCircle2 size={22} />
            )}
          </div>

          <div className="flex-1">
            <p className="font-semibold text-gray-900">
              {toast.type === "error"
                ? "Something went wrong"
                : toast.type === "info"
                ? "Information"
                : "Success"}
            </p>

            <p className="mt-1 text-sm text-gray-600">
              {toast.message}
            </p>
          </div>

          <button
            onClick={() => setToast(null)}
            aria-label="Close notification"
            className="text-gray-400 hover:text-gray-900"
          >
            <X size={18} />
          </button>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }

  return context;
}