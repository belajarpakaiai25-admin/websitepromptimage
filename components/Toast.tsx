"use client";

import { useEffect } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ToastItem {
  id: string;
  message: string;
  tone?: "success" | "error" | "info";
}

interface ToastStackProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

function ToastCard({ toast, onDismiss }: { toast: ToastItem; onDismiss: (id: string) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 2800);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const Icon =
    toast.tone === "error"
      ? AlertCircle
      : toast.tone === "info"
        ? Info
        : CheckCircle2;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "studio-toast pointer-events-auto flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium shadow-studio-lg backdrop-blur-md",
        toast.tone === "error"
          ? "border-red-200 bg-white/95 text-red-700 dark:border-red-500/30 dark:bg-[#171214]/95 dark:text-red-300"
          : "border-stone-200/90 bg-white/95 text-stone-800 dark:border-zinc-800 dark:bg-[#141418]/95 dark:text-zinc-100"
      )}
    >
      <Icon
        className={cn(
          "h-4 w-4 shrink-0",
          toast.tone === "error"
            ? "text-red-500"
            : toast.tone === "info"
              ? "text-accent-600 dark:text-accent-400"
              : "text-emerald-600 dark:text-emerald-400"
        )}
      />
      <span>{toast.message}</span>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Tutup notifikasi"
        className="pressable focus-ring ml-1 flex h-6 w-6 items-center justify-center rounded-md text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export default function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-label="Notifikasi"
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex max-w-sm flex-col items-end gap-2"
    >
      {toasts.map((t) => (
        <ToastCard key={t.id} toast={t} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
