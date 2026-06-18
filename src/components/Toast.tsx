"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertTriangle, XCircle, Info, X } from "lucide-react";

export type ToastType = "success" | "warning" | "error" | "info";

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = React.createContext<ToastContextType | null>(null);

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastMessage[]>([]);

  const showToast = React.useCallback((message: string, type: ToastType = "success") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-3 max-w-sm w-full pointer-events-none select-none">
        <AnimatePresence>
          {toasts.map((t) => {
            const Icon = {
              success: CheckCircle,
              warning: AlertTriangle,
              error: XCircle,
              info: Info,
            }[t.type];
            const colors = {
              success: "bg-[#F4FBF7] border-[#D1F2E0] text-[#0F7643] shadow-[0_4px_12px_rgba(15,118,67,0.08)]",
              warning: "bg-[#FDF8EB] border-[#FBEAC1] text-[#A26D00] shadow-[0_4px_12px_rgba(162,109,0,0.08)]",
              error: "bg-[#FEF5F5] border-[#FBD2D2] text-[#C52A2A] shadow-[0_4px_12px_rgba(197,42,42,0.08)]",
              info: "bg-[#F4FAFE] border-[#D1ECFE] text-[#0A6C9F] shadow-[0_4px_12px_rgba(10,108,159,0.08)]",
            }[t.type];

            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className={`flex items-start gap-3 p-4 border rounded-[16px] pointer-events-auto ${colors}`}
              >
                <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="flex-1 text-xs font-semibold leading-normal">{t.message}</div>
                <button
                  onClick={() => removeToast(t.id)}
                  className="p-1 hover:bg-black/5 rounded-lg transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
