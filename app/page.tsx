"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Layers, Sparkles, SlidersHorizontal } from "lucide-react";
import Navbar from "@/components/Navbar";
import GeneratorForm from "@/components/GeneratorForm";
import ResultsPanel, {
  ResultsEmptyState,
  ResultsLoadingState,
} from "@/components/ResultsPanel";
import ApiKeysModal from "@/components/ApiKeysModal";
import ToastStack, { type ToastItem } from "@/components/Toast";
import { getStoredKeys, hasActiveApiKey, KEYS_UPDATED_EVENT } from "@/lib/utils";
import type { GenerateResponse, ImageMode } from "@/lib/types";

const PIPELINE_HIGHLIGHTS = [
  { num: "01", label: "Analisis Visual VIBES" },
  { num: "02", label: "Strategi SCOPE & Blueprint VHCT" },
  { num: "03", label: "Prompt Visual & Copy PAS+CTA" },
];

export default function HomePage() {
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMeta, setLoadingMeta] = useState<{
    mode: ImageMode;
    count: number | "all";
  }>({ mode: "photo", count: 3 });
  const [apiModalOpen, setApiModalOpen] = useState(false);
  const [hasKey, setHasKey] = useState(true);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [regenerateTrigger, setRegenerateTrigger] = useState(0);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sync = () => setHasKey(hasActiveApiKey(getStoredKeys()));
    sync();
    window.addEventListener(KEYS_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(KEYS_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const notify = useCallback(
    (message: string, tone: "success" | "error" | "info" = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleResult = useCallback((data: GenerateResponse) => {
    setResult(data);
    setTimeout(() => {
      if (window.innerWidth < 1024) {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  }, []);

  const handleLoadingChange = useCallback(
    (isLoading: boolean, mode: ImageMode, count: number | "all") => {
      setLoading(isLoading);
      setLoadingMeta({ mode, count });
    },
    []
  );

  const handleRegenerate = useCallback(() => {
    setRegenerateTrigger((n) => n + 1);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Subtle Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none fixed inset-x-0 top-0 -z-10 h-[460px] [mask-image:linear-gradient(to_bottom,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-0 -z-10 h-[320px] w-[720px] -translate-x-1/2 rounded-full bg-accent-500/[0.07] blur-3xl dark:bg-accent-500/[0.08]"
      />

      <Navbar onOpenApiKeys={() => setApiModalOpen(true)} />

      {/* Main Content */}
      <main id="generator" className="mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 sm:pt-28">
        {/* Compact Studio Masthead */}
        <section className="mb-8 flex flex-col justify-between gap-6 border-b border-stone-200/80 pb-8 dark:border-zinc-800/80 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-200/90 bg-white/90 px-3 py-1 text-xs font-medium text-stone-700 shadow-studio-sm dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300">
              <Sparkles className="h-3.5 w-3.5 text-accent-600 dark:text-accent-400" aria-hidden="true" />
              <span>AI Creative Pipeline untuk UMKM Indonesia</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-stone-950 dark:text-zinc-50 sm:text-4xl">
              Ubah Foto Produk Jadi Materi Iklan Siap Pakai.
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-stone-600 dark:text-zinc-400 sm:text-base">
              Upload foto produk dan logo brand Anda. AdPrompt membedah visual produk, menyusun blueprint desain, serta menghasilkan visual prompt dan copy iklan yang siap tayang.
            </p>
          </div>

          {/* Compact 3-Step Pipeline Indicator */}
          <ol className="flex flex-wrap items-center gap-2 text-xs text-stone-600 dark:text-zinc-400 lg:justify-end">
            {PIPELINE_HIGHLIGHTS.map((step, idx) => (
              <li key={step.num} className="flex items-center gap-2">
                <div className="flex items-center gap-2 rounded-xl border border-stone-200/90 bg-white/90 px-3 py-1.5 shadow-studio-sm dark:border-zinc-800 dark:bg-[#121215]">
                  <span className="font-mono text-[10px] font-semibold text-accent-600 dark:text-accent-400">
                    {step.num}
                  </span>
                  <span className="font-medium text-stone-700 dark:text-zinc-300">
                    {step.label}
                  </span>
                </div>
                {idx < PIPELINE_HIGHLIGHTS.length - 1 && (
                  <ArrowRight
                    className="hidden h-3.5 w-3.5 text-stone-300 dark:text-zinc-700 sm:block"
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* Two-Column Studio Workbench */}
        <section
          aria-label="Workspace Generator Iklan"
          className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 xl:gap-8"
        >
          {/* Left Column: Brief Composer */}
          <div className="studio-panel p-5 sm:p-6 lg:col-span-5">
            <div className="mb-6 flex items-center justify-between border-b border-stone-200/80 pb-4 dark:border-zinc-800/80">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-stone-100 text-stone-700 dark:bg-zinc-900 dark:text-zinc-300">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold tracking-tight text-stone-900 dark:text-zinc-50">
                    Creative Brief
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-zinc-400">
                    Konfigurasi aset dan arahan iklan
                  </p>
                </div>
              </div>
              <span className="rounded-md bg-stone-100 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-stone-500 dark:bg-zinc-800 dark:text-zinc-400">
                Input
              </span>
            </div>

            <GeneratorForm
              onResult={handleResult}
              onLoadingChange={handleLoadingChange}
              onOpenApiKeys={() => setApiModalOpen(true)}
              onNotify={notify}
              regenerateTrigger={regenerateTrigger}
            />
          </div>

          {/* Right Column: Live Output Studio */}
          <div ref={resultsRef} className="lg:sticky lg:top-24 lg:col-span-7">
            {loading ? (
              <ResultsLoadingState
                mode={loadingMeta.mode}
                count={loadingMeta.count}
              />
            ) : result ? (
              <ResultsPanel
                result={result}
                onRegenerate={handleRegenerate}
                onNotify={notify}
              />
            ) : (
              <ResultsEmptyState
                hasApiKey={hasKey}
                onOpenApiKeys={() => setApiModalOpen(true)}
              />
            )}
          </div>
        </section>
      </main>

      {/* Minimal Studio Footer */}
      <footer className="border-t border-stone-200/80 px-4 py-6 dark:border-zinc-800/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-500 sm:flex-row sm:px-2">
          <div className="flex items-center gap-2">
            <Layers className="h-3.5 w-3.5 text-accent-600 dark:text-accent-400" aria-hidden="true" />
            <span className="font-medium text-stone-700 dark:text-zinc-300">AdPrompt Studio</span>
            <span>·</span>
            <span>Dirancang untuk UMKM Indonesia</span>
          </div>
          <p>
            Powered by{" "}
            <span className="font-medium text-stone-700 dark:text-zinc-300">
              BelajarPakai AI
            </span>
          </p>
        </div>
      </footer>

      <ApiKeysModal
        open={apiModalOpen}
        onClose={() => setApiModalOpen(false)}
        onSaved={() =>
          notify("Google Gemini API key berhasil disimpan", "success")
        }
      />

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
