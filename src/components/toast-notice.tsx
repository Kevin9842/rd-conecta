"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle2, CircleAlert, X } from "lucide-react";

type ToastNoticeProps = {
  variant: "success" | "error";
  title: string;
  description: string;
  children?: ReactNode;
};

const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ToastNotice({ variant, title, description, children }: ToastNoticeProps) {
  const mounted = useSyncExternalStore(
    subscribeToHydration,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();
  const isSuccess = variant === "success";

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), isSuccess ? 7000 : 10000);
    return () => window.clearTimeout(timer);
  }, [isSuccess]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ type: "spring", bounce: 0, duration: 0.28 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
            pointerEvents: "none",
          }}
        >
          <section
            role={isSuccess ? "status" : "alert"}
            aria-live={isSuccess ? "polite" : "assertive"}
            style={{
              width: "min(28rem, calc(100vw - 2rem))",
              maxHeight: "calc(100vh - 2rem)",
              overflowY: "auto",
              pointerEvents: "auto",
            }}
            className={`rounded-2xl border bg-white p-4 shadow-xl dark:bg-[#1a1d24] ${
              isSuccess
                ? "border-emerald-500/30 dark:border-emerald-500/30"
                : "border-red-500/30 dark:border-red-500/30"
            }`}
          >
            <div className="flex items-start gap-3">
              {isSuccess ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
              )}
              <div className="min-w-0 flex-1 space-y-1">
                <h2 className="text-sm font-semibold">{title}</h2>
                <p className="text-sm leading-5 text-zinc-600 dark:text-zinc-300">{description}</p>
                {children && <div className="pt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400">{children}</div>}
              </div>
              <button
                type="button"
                aria-label="Cerrar notificación"
                className="tactile -mr-1 -mt-1 rounded-full p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                onClick={() => setVisible(false)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </section>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
