"use client";

import { useState, useEffect, useId } from "react";
import {
  X,
  KeyRound,
  Eye,
  EyeOff,
  Check,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import { cn, getStoredKeys, saveKeys } from "@/lib/utils";

interface ApiKeysModalProps {
  open: boolean;
  onClose: () => void;
  onSaved?: () => void;
}

export default function ApiKeysModal({ open, onClose, onSaved }: ApiKeysModalProps) {
  const [googleKey, setGoogleKey] = useState("");
  const [show, setShow] = useState(false);
  const [saved, setSaved] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (open) {
      const stored = getStoredKeys();
      setGoogleKey(stored.googleKey);
      setShow(false);
      setSaved(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const trimmed = googleKey.trim();
  const isNewFormat = trimmed.startsWith("AQ.");
  const isLegacyFormat = trimmed.startsWith("AIza");
  const canSave = trimmed.length > 15;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    saveKeys({ googleKey: trimmed });
    setSaved(true);
    onSaved?.();
    setTimeout(onClose, 520);
  };

  const handleClearKey = () => {
    setGoogleKey("");
    saveKeys({ googleKey: "" });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        className="animate-modal-backdrop absolute inset-0 bg-stone-950/45 backdrop-blur-sm dark:bg-black/70"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Panel */}
      <div className="animate-modal-panel relative w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-studio-lg dark:border-zinc-800 dark:bg-[#121215] dark:shadow-studio-dark">
        {/* Header */}
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-accent-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-accent-400">
              <KeyRound className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id={titleId}
                className="font-display text-base font-bold tracking-tight text-stone-900 dark:text-zinc-50"
              >
                Google Gemini API Key
              </h2>
              <p className="text-xs text-stone-500 dark:text-zinc-400">
                Hubungkan key dari Google AI Studio
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="pressable focus-ring flex h-8 w-8 items-center justify-center rounded-lg text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          {/* Active Engine Badge */}
          <div className="studio-inset flex items-center justify-between gap-3 px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-500/15 dark:text-accent-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                  Google Gemini
                </p>
                <p className="font-mono text-[10px] text-stone-500 dark:text-zinc-400">
                  gemini-3-flash-preview
                </p>
              </div>
            </div>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase",
                canSave
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                  : "bg-amber-500/15 text-amber-700 dark:text-amber-400"
              )}
            >
              {canSave ? "Siap" : "Belum Diisi"}
            </span>
          </div>

          {/* Google AI Key Input */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="google-api-key"
                className="text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-zinc-300"
              >
                API Key
              </label>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-1 rounded-md text-xs font-medium text-accent-600 transition-colors duration-150 hover:text-accent-500 dark:text-accent-400 dark:hover:text-accent-300"
              >
                Dapatkan di AI Studio
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div className="relative">
              <input
                id="google-api-key"
                type={show ? "text" : "password"}
                value={googleKey}
                onChange={(e) => setGoogleKey(e.target.value)}
                placeholder="AQ.Ab8RN6... atau AIzaSy..."
                autoComplete="off"
                spellCheck={false}
                className="focus-ring w-full rounded-xl border border-stone-200 bg-stone-50/70 py-2.5 pl-3.5 pr-20 font-mono text-xs text-stone-900 placeholder:text-stone-400 transition-colors duration-150 hover:border-stone-300 focus:bg-white dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:hover:border-zinc-700 dark:focus:bg-zinc-900"
              />

              <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
                {googleKey.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearKey}
                    aria-label="Hapus API key"
                    title="Hapus key"
                    className="pressable focus-ring flex h-7 w-7 items-center justify-center rounded-lg text-stone-400 hover:bg-stone-200/70 hover:text-red-600 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  aria-label={show ? "Sembunyikan API key" : "Tampilkan API key"}
                  title={show ? "Sembunyikan" : "Tampilkan"}
                  className="pressable focus-ring flex h-7 w-7 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-200/70 hover:text-stone-800 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  {show ? (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 text-[11px] text-stone-500 dark:text-zinc-400">
              <span>
                Mendukung format baru <code className="font-mono text-stone-700 dark:text-zinc-300">AQ.</code> &amp; lama <code className="font-mono text-stone-700 dark:text-zinc-300">AIza</code>
              </span>
              {trimmed.length > 0 && (
                <span
                  className={cn(
                    "font-mono text-[10px] font-medium",
                    isNewFormat
                      ? "text-emerald-600 dark:text-emerald-400"
                      : isLegacyFormat
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-stone-400 dark:text-zinc-500"
                  )}
                >
                  {isNewFormat
                    ? "Format AQ. terdeteksi"
                    : isLegacyFormat
                      ? "Format AIza (lama)"
                      : "Pastikan salin penuh"}
                </span>
              )}
            </div>
          </div>

          {/* Local Storage Privacy Notice */}
          <div className="flex items-start gap-2.5 rounded-xl border border-stone-200/80 bg-stone-50/80 p-3 text-xs leading-relaxed text-stone-600 dark:border-zinc-800/80 dark:bg-[#18181c] dark:text-zinc-400">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <p>
              Disimpan lokal di browser Anda (<code className="font-mono text-[11px]">localStorage</code>) dan hanya diteruskan langsung ke Google Gemini API saat generate.
            </p>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            disabled={!canSave}
            className={cn(
              "pressable focus-ring flex h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold",
              saved
                ? "bg-emerald-600 text-white"
                : canSave
                  ? "bg-stone-900 text-white hover:bg-stone-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                  : "cursor-not-allowed border border-stone-200 bg-stone-100 text-stone-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-500"
            )}
          >
            <span
              key={saved ? "saved" : "idle"}
              className="animate-blur-reveal inline-flex items-center gap-2"
            >
              {saved ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>API Key Tersimpan</span>
                </>
              ) : (
                <span>Simpan &amp; Gunakan</span>
              )}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
