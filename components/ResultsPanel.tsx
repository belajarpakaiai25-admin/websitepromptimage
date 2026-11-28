"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Tag,
  Users,
  Hash,
  Camera,
  Compass,
  Layers,
  PenLine,
  Download,
  RefreshCw,
  ChevronDown,
  Sparkles,
  KeyRound,
  CheckCircle2,
  Loader2,
  Palette,
  LayoutGrid,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import { buildFullExport, cleanLabel, cn } from "@/lib/utils";
import type {
  GenerateResponse,
  VisualPromptAngle,
  DesignBlueprint,
  ImageMode,
} from "@/lib/types";

// ─── Tactile Copy Button with Blur Crossfade ─────────────────────────────────

function CopyButton({
  text,
  label = "Salin",
  onCopied,
  variant = "subtle",
}: {
  text: string;
  label?: string;
  onCopied?: (msg: string) => void;
  variant?: "subtle" | "solid";
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onCopied?.(`${label} tersalin ke clipboard`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onCopied?.("Gagal menyalin ke clipboard");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "pressable focus-ring inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium",
        copied
          ? "border-emerald-500/40 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300"
          : variant === "solid"
            ? "border-stone-900 bg-stone-900 text-white hover:bg-stone-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            : "border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
      )}
    >
      <span
        key={copied ? "copied" : "copy"}
        className="animate-blur-reveal inline-flex items-center gap-1.5"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tersalin</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </span>
    </button>
  );
}

// ─── Extract Hex Swatch if Present in Color String ───────────────────────────

function extractHex(value: string): string | null {
  const match = value.match(/#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/);
  return match ? match[0] : null;
}

// ─── Empty State ─────────────────────────────────────────────────────────────

const DELIVERABLES = [
  {
    step: "01",
    title: "Analisis Produk (VIBES)",
    desc: "Membaca karakter kemasan, mood, palet warna dominan, dan proposisi nilai.",
    icon: Tag,
  },
  {
    step: "02",
    title: "Target Audiens & Blueprint",
    desc: "Persona pembeli spesifik, USP utama, plus Design Blueprint VHCT untuk mode grafis.",
    icon: LayoutGrid,
  },
  {
    step: "03",
    title: "Visual Prompt + Director's Note",
    desc: "Prompt siap tempel (1–8 variasi angle) lengkap dengan arahan kamera & pencahayaan.",
    icon: Camera,
  },
  {
    step: "04",
    title: "Ad Copy (PAS + CTA) & Hashtag",
    desc: "Headline tajam, body copy persuasif, CTA platform-native, dan hashtag berjenjang.",
    icon: PenLine,
  },
];

export function ResultsEmptyState({
  hasApiKey,
  onOpenApiKeys,
}: {
  hasApiKey: boolean;
  onOpenApiKeys: () => void;
}) {
  return (
    <div className="studio-panel p-6 sm:p-8">
      <div className="flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              <Sparkles className="h-3 w-3 text-accent-500" aria-hidden="true" />
              Output Workspace
            </span>
            <h2 className="font-display text-xl font-bold tracking-tight text-stone-900 dark:text-zinc-50">
              Paket kreatif akan muncul di sini
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-stone-500 dark:text-zinc-400">
              Upload foto produk di panel sebelah kiri, pilih mode visual dan platform, lalu jalankan pipeline AdPrompt.
            </p>
          </div>
        </div>

        {!hasApiKey && (
          <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-accent-200 bg-accent-50/70 p-4 sm:flex-row sm:items-center dark:border-accent-500/30 dark:bg-accent-500/10">
            <div className="flex items-start gap-2.5">
              <KeyRound
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-600 dark:text-accent-400"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                  API Key belum terhubung
                </p>
                <p className="mt-0.5 text-xs text-stone-600 dark:text-zinc-400">
                  Tambahkan Google Gemini API key untuk mulai generate.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenApiKeys}
              className="pressable focus-ring shrink-0 rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              Atur API Key
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {DELIVERABLES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="studio-inset flex flex-col gap-2 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-700 shadow-studio-sm dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-stone-400 dark:text-zinc-500">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-stone-800 dark:text-zinc-100">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-stone-500 dark:text-zinc-400">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Loading Pipeline State (CLS-safe Skeleton) ──────────────────────────────

const PIPELINE_STEPS = [
  { id: "vibes", label: "Membaca visual & karakter produk (Skill 1 · VIBES)" },
  { id: "scope", label: "Menyusun persona & arah strategi iklan (Skill 2 · SCOPE)" },
  { id: "prompt", label: "Merancang visual prompt & ad copy platform-native" },
];

export function ResultsLoadingState({
  mode,
  count,
}: {
  mode: ImageMode;
  count: number | "all";
}) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setActiveStep(1), 2600);
    const t2 = setTimeout(() => setActiveStep(2), 5600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const countText = count === "all" ? "8 variasi" : `${count} variasi`;

  return (
    <div className="studio-panel space-y-6 p-6 sm:p-8" aria-busy="true" aria-live="polite">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:bg-accent-500/15 dark:text-accent-400">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-stone-900 dark:text-zinc-50">
              Menjalankan Pipeline AdPrompt
            </h2>
            <p className="text-xs text-stone-500 dark:text-zinc-400">
              Mode {mode === "design" ? "Desain Grafis (VHCT)" : "Foto Realistis"} · {countText}
            </p>
          </div>
        </div>
      </div>

      {/* Live Stepper */}
      <div className="studio-inset space-y-2.5 p-4">
        {PIPELINE_STEPS.map((step, idx) => {
          const isDone = idx < activeStep;
          const isCurrent = idx === activeStep;
          return (
            <div key={step.id} className="flex items-center gap-3 text-xs">
              {isDone ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : isCurrent ? (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin text-accent-600 dark:text-accent-400" aria-hidden="true" />
              ) : (
                <span className="h-4 w-4 shrink-0 rounded-full border border-stone-300 dark:border-zinc-700" aria-hidden="true" />
              )}
              <span
                className={cn(
                  "transition-colors duration-200",
                  isCurrent
                    ? "font-semibold text-stone-900 dark:text-zinc-100"
                    : isDone
                      ? "text-stone-500 line-through decoration-stone-300 dark:text-zinc-500 dark:decoration-zinc-700"
                      : "text-stone-400 dark:text-zinc-500"
                )}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Reserved Space Skeleton Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="studio-inset h-32 animate-pulse p-4">
          <div className="h-3 w-24 rounded bg-stone-200 dark:bg-zinc-800" />
          <div className="mt-4 space-y-2">
            <div className="h-3 w-full rounded bg-stone-200/80 dark:bg-zinc-800/80" />
            <div className="h-3 w-4/5 rounded bg-stone-200/80 dark:bg-zinc-800/80" />
          </div>
        </div>
        <div className="studio-inset h-32 animate-pulse p-4">
          <div className="h-3 w-28 rounded bg-stone-200 dark:bg-zinc-800" />
          <div className="mt-4 flex flex-wrap gap-2">
            <div className="h-6 w-20 rounded-full bg-stone-200/80 dark:bg-zinc-800/80" />
            <div className="h-6 w-24 rounded-full bg-stone-200/80 dark:bg-zinc-800/80" />
            <div className="h-6 w-16 rounded-full bg-stone-200/80 dark:bg-zinc-800/80" />
          </div>
        </div>
      </div>

      <div className="studio-inset h-56 animate-pulse p-5">
        <div className="flex gap-2">
          <div className="h-7 w-24 rounded-lg bg-stone-200 dark:bg-zinc-800" />
          <div className="h-7 w-28 rounded-lg bg-stone-200/70 dark:bg-zinc-800/70" />
          <div className="h-7 w-24 rounded-lg bg-stone-200/70 dark:bg-zinc-800/70" />
        </div>
        <div className="mt-5 space-y-2.5">
          <div className="h-3 w-full rounded bg-stone-200/80 dark:bg-zinc-800/80" />
          <div className="h-3 w-11/12 rounded bg-stone-200/80 dark:bg-zinc-800/80" />
          <div className="h-3 w-5/6 rounded bg-stone-200/80 dark:bg-zinc-800/80" />
          <div className="h-3 w-2/3 rounded bg-stone-200/80 dark:bg-zinc-800/80" />
        </div>
      </div>
    </div>
  );
}

// ─── Design Blueprint Section (VHCT Model) ───────────────────────────────────

function DesignBlueprintCard({
  blueprint,
  onNotify,
}: {
  blueprint: DesignBlueprint;
  onNotify?: (msg: string) => void;
}) {
  const [expanded, setExpanded] = useState(true);

  const blueprintText = [
    `Grid: ${blueprint.gridType}`,
    `Color Palette: ${blueprint.colorPalette}`,
    `Typography: ${blueprint.typography}`,
    `Visual Hierarchy: ${blueprint.hierarchy}`,
    `Composition: ${blueprint.composition}`,
  ].join("\n");

  const specs = [
    { label: "Grid System", value: blueprint.gridType },
    { label: "Typography", value: blueprint.typography },
    { label: "Color Palette", value: blueprint.colorPalette },
    { label: "Visual Hierarchy", value: blueprint.hierarchy },
  ];

  return (
    <div
      className="animate-studio-reveal studio-panel overflow-hidden"
      style={{ animationDelay: "70ms" }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-stone-200/80 px-5 py-3.5 dark:border-zinc-800/80">
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          className="focus-ring flex flex-1 items-center gap-2.5 rounded-lg text-left"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-500/15 dark:text-accent-400">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-sm font-semibold text-stone-900 dark:text-zinc-100">
              Design Blueprint (VHCT)
            </h3>
            <p className="text-[11px] text-stone-500 dark:text-zinc-400">
              Panduan komposisi grafis dari Skill 2B
            </p>
          </div>
          <ChevronDown
            className={cn(
              "ml-auto h-4 w-4 text-stone-400 transition-transform duration-200",
              expanded && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>

        <CopyButton text={blueprintText} label="Salin Spec" onCopied={onNotify} />
      </div>

      {expanded && (
        <div className="animate-blur-reveal space-y-3 p-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {specs.map((spec) => (
              <div key={spec.label} className="studio-inset p-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                  {spec.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-800 dark:text-zinc-200">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>

          <div className="studio-inset p-3">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
              Composition &amp; Safe Zones
            </p>
            <p className="mt-1 text-xs leading-relaxed text-stone-800 dark:text-zinc-200">
              {blueprint.composition}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Visual Prompts Workbench ────────────────────────────────────────────────

function VisualPromptsSection({
  prompts,
  isDesignMode,
  onNotify,
}: {
  prompts: VisualPromptAngle[];
  isDesignMode: boolean;
  onNotify?: (msg: string) => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [prompts]);

  const active = prompts[activeIdx] ?? prompts[0];
  const allPromptsText = prompts
    .map((p, idx) => `=== ${idx + 1}. ${cleanLabel(p.angleLabel)} ===\n${p.prompt}`)
    .join("\n\n");

  const wordCount = active?.prompt ? active.prompt.trim().split(/\s+/).length : 0;

  const handleOpenGoogleFlow = async () => {
    if (active?.prompt) {
      try {
        await navigator.clipboard.writeText(active.prompt);
        onNotify?.("Prompt tersalin — siap paste di Google Flow");
      } catch {
        onNotify?.("Membuka Google Flow...");
      }
    }
    window.open("https://flow.google", "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="animate-studio-reveal studio-panel overflow-hidden"
      style={{ animationDelay: "105ms" }}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/80 px-5 py-3.5 dark:border-zinc-800/80">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-stone-900 text-white dark:bg-zinc-100 dark:text-zinc-950">
            {isDesignMode ? (
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-sm font-semibold text-stone-900 dark:text-zinc-100">
                Visual Prompts
              </h3>
              <span className="rounded-md bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-stone-600 dark:bg-zinc-800 dark:text-zinc-300">
                {prompts.length} variasi
              </span>
            </div>
            <p className="text-[11px] text-stone-500 dark:text-zinc-400">
              {isDesignMode
                ? "Siap dipakai di generator poster / desain AI"
                : "Siap tempel ke Nano Banana / Midjourney / Imagen"}
            </p>
          </div>
        </div>

        <CopyButton text={allPromptsText} label="Salin Semua" onCopied={onNotify} />
      </div>

      {/* Angle Tabs */}
      <div className="border-b border-stone-200/70 bg-stone-50/60 px-5 py-2.5 dark:border-zinc-800/70 dark:bg-[#16161a]">
        <div
          role="tablist"
          aria-label="Variasi angle visual"
          className="flex gap-1.5 overflow-x-auto pb-0.5"
        >
          {prompts.map((p, i) => {
            const isActive = i === activeIdx;
            const title = cleanLabel(p.angleLabel);
            return (
              <button
                key={`${p.angle}-${i}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(i)}
                className={cn(
                  "pressable focus-ring inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium",
                  isActive
                    ? "border-stone-900 bg-stone-900 text-white shadow-studio-sm dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                    : "border-stone-200/90 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px] font-semibold",
                    isActive
                      ? "text-accent-400 dark:text-accent-600"
                      : "text-stone-400 dark:text-zinc-500"
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Prompt Content */}
      {active && (
        <div key={activeIdx} className="animate-blur-reveal space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-semibold text-stone-900 dark:text-zinc-100">
                {cleanLabel(active.angleLabel)}
              </span>
              <span className="rounded-md bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:bg-zinc-800 dark:text-zinc-400">
                {wordCount} kata
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <CopyButton
                text={active.prompt}
                label="Salin Prompt"
                variant="solid"
                onCopied={onNotify}
              />
              <button
                type="button"
                onClick={handleOpenGoogleFlow}
                title="Salin prompt otomatis lalu buka Google Flow"
                className="pressable focus-ring inline-flex h-8 items-center gap-1.5 rounded-lg border border-accent-500/40 bg-accent-50 px-2.5 text-xs font-semibold text-accent-700 hover:border-accent-500/60 hover:bg-accent-100/80 dark:border-accent-500/40 dark:bg-accent-500/15 dark:text-accent-300 dark:hover:bg-accent-500/25"
              >
                <span>Google Flow</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-stone-200/90 bg-stone-950 p-4 text-stone-100 dark:border-zinc-800 dark:bg-[#0b0b0e]">
            <p className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-stone-200 selection:bg-accent-500/40">
              {active.prompt}
            </p>
          </div>

          {active.directorNote && (
            <div className="flex items-start gap-2.5 rounded-xl border border-accent-200/80 bg-accent-50/60 p-3.5 dark:border-accent-500/25 dark:bg-accent-500/10">
              <Compass
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-600 dark:text-accent-400"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-stone-700 dark:text-zinc-300">
                <span className="font-semibold text-stone-900 dark:text-zinc-100">
                  Director&apos;s Note:{" "}
                </span>
                {active.directorNote}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Main Results Panel ──────────────────────────────────────────────────────

interface ResultsPanelProps {
  result: GenerateResponse;
  onRegenerate: () => void;
  onNotify: (message: string, tone?: "success" | "error" | "info") => void;
}

export default function ResultsPanel({
  result,
  onRegenerate,
  onNotify,
}: ResultsPanelProps) {
  const { analysis, results } = result;
  const ad = results[0];

  if (!ad) return null;

  const visualPrompts: VisualPromptAngle[] = ad.visualPrompts ?? [];
  const fullCopy = `${ad.adCopyHeadline}\n\n${ad.adCopyBody}\n\n${ad.adCopyCta}\n\n${ad.hashtags.join(" ")}`;
  const fullExport = buildFullExport(result);

  const handleDownload = () => {
    const slug = analysis.productName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "creative-pack";
    const blob = new Blob([fullExport], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `adprompt-${slug}.md`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify("File creative pack (.md) berhasil diunduh", "success");
  };

  return (
    <div className="space-y-4">
      {/* Studio Output Header Bar */}
      <div
        className="animate-studio-reveal studio-panel flex flex-wrap items-center justify-between gap-3 px-5 py-4"
        style={{ animationDelay: "0ms" }}
      >
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Selesai
            </span>
            <span className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-stone-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              {ad.platform}
            </span>
            <span className="truncate text-xs text-stone-500 dark:text-zinc-400">
              {analysis.productCategory}
            </span>
          </div>
          <h2 className="truncate font-display text-lg font-bold tracking-tight text-stone-900 dark:text-zinc-50">
            {analysis.productName}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <CopyButton
            text={fullExport}
            label="Salin Paket"
            onCopied={(m) => onNotify(m, "success")}
          />
          <button
            type="button"
            onClick={handleDownload}
            className="pressable focus-ring inline-flex h-8 items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 text-xs font-medium text-stone-600 hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unduh .md</span>
          </button>
          <button
            type="button"
            onClick={onRegenerate}
            title="Generate ulang variasi baru"
            className="pressable focus-ring inline-flex h-8 items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 text-xs font-medium text-stone-600 hover:border-accent-300 hover:bg-accent-50 hover:text-accent-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-accent-500/40 dark:hover:bg-accent-500/10 dark:hover:text-accent-300"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Buat Ulang</span>
          </button>
        </div>
      </div>

      {/* Bento Row: Product Analysis (VIBES) & Target Audience (SCOPE) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Product Analysis */}
        <div
          className="animate-studio-reveal studio-panel flex flex-col gap-3.5 p-5"
          style={{ animationDelay: "35ms" }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Tag className="h-4 w-4 text-accent-600 dark:text-accent-400" aria-hidden="true" />
              <h3 className="font-display text-sm font-semibold text-stone-900 dark:text-zinc-100">
                Analisis Visual (VIBES)
              </h3>
            </div>
            <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600 dark:bg-zinc-800 dark:text-zinc-300">
              {analysis.mood}
            </span>
          </div>

          {analysis.description && (
            <p className="text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
              {analysis.description}
            </p>
          )}

          {analysis.colors && analysis.colors.length > 0 && (
            <div className="mt-auto space-y-1.5 pt-1">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-zinc-500">
                <Palette className="h-3 w-3" aria-hidden="true" />
                <span>Palet Dominan</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {analysis.colors.map((color, idx) => {
                  const hex = extractHex(color);
                  return (
                    <span
                      key={`${color}-${idx}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200/80 bg-stone-50 px-2 py-1 text-[11px] font-medium text-stone-700 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-300"
                    >
                      {hex && (
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
                          style={{ backgroundColor: hex }}
                          aria-hidden="true"
                        />
                      )}
                      <span>{color}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Target Audience & USPs */}
        <div
          className="animate-studio-reveal studio-panel flex flex-col gap-3.5 p-5"
          style={{ animationDelay: "55ms" }}
        >
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-accent-600 dark:text-accent-400" aria-hidden="true" />
            <h3 className="font-display text-sm font-semibold text-stone-900 dark:text-zinc-100">
              Target Audiens &amp; USP
            </h3>
          </div>

          <p className="text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
            {analysis.targetAudience}
          </p>

          {analysis.keyFeatures && analysis.keyFeatures.length > 0 && (
            <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
              {analysis.keyFeatures.map((feature, idx) => (
                <span
                  key={`${feature}-${idx}`}
                  className="rounded-lg border border-stone-200/80 bg-stone-50 px-2.5 py-1 text-[11px] font-medium text-stone-700 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-300"
                >
                  {feature}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Design Blueprint (VHCT) — shown when mode is design */}
      {ad.designBlueprint && (
        <DesignBlueprintCard
          blueprint={ad.designBlueprint}
          onNotify={(m) => onNotify(m, "success")}
        />
      )}

      {/* Visual Prompts */}
      {visualPrompts.length > 0 && (
        <VisualPromptsSection
          prompts={visualPrompts}
          isDesignMode={Boolean(ad.designBlueprint)}
          onNotify={(m) => onNotify(m, "success")}
        />
      )}

      {/* Ad Copy (PAS + CTA) & Hashtags */}
      <div
        className="animate-studio-reveal studio-panel overflow-hidden"
        style={{ animationDelay: "140ms" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/80 px-5 py-3.5 dark:border-zinc-800/80">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-500/15 dark:text-accent-400">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-sm font-semibold text-stone-900 dark:text-zinc-100">
                Copy Iklan (PAS + CTA)
              </h3>
              <p className="text-[11px] text-stone-500 dark:text-zinc-400">
                Dioptimalkan untuk {ad.platform}
              </p>
            </div>
          </div>

          <CopyButton
            text={fullCopy}
            label="Salin Full Caption"
            variant="solid"
            onCopied={(m) => onNotify(m, "success")}
          />
        </div>

        <div className="divide-y divide-stone-200/70 dark:divide-zinc-800/70">
          {/* Headline */}
          <div className="space-y-2 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-zinc-500">
                Headline
              </span>
              <CopyButton
                text={ad.adCopyHeadline}
                label="Salin"
                onCopied={(m) => onNotify(m, "success")}
              />
            </div>
            <p className="font-display text-base font-bold leading-snug text-stone-950 dark:text-zinc-50">
              {ad.adCopyHeadline}
            </p>
          </div>

          {/* Body Copy */}
          <div className="space-y-2 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-zinc-500">
                Body Copy
              </span>
              <CopyButton
                text={ad.adCopyBody}
                label="Salin"
                onCopied={(m) => onNotify(m, "success")}
              />
            </div>
            <p className="whitespace-pre-line text-sm leading-relaxed text-stone-700 dark:text-zinc-300">
              {ad.adCopyBody}
            </p>
          </div>

          {/* CTA */}
          <div className="space-y-2 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-zinc-500">
                Call to Action
              </span>
              <CopyButton
                text={ad.adCopyCta}
                label="Salin"
                onCopied={(m) => onNotify(m, "success")}
              />
            </div>
            <div className="inline-flex rounded-xl border border-accent-200 bg-accent-50/70 px-3.5 py-2 text-sm font-semibold text-accent-700 dark:border-accent-500/30 dark:bg-accent-500/15 dark:text-accent-300">
              {ad.adCopyCta}
            </div>
          </div>

          {/* Hashtags */}
          <div className="space-y-3 p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-zinc-500">
                <Hash className="h-3 w-3" aria-hidden="true" />
                <span>Hashtag Strategis ({ad.hashtags.length})</span>
              </div>
              <CopyButton
                text={ad.hashtags.join(" ")}
                label="Salin Hashtag"
                onCopied={(m) => onNotify(m, "success")}
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ad.hashtags.map((tag, idx) => (
                <span
                  key={`${tag}-${idx}`}
                  className="rounded-lg border border-stone-200/80 bg-stone-50 px-2.5 py-1 font-mono text-xs font-medium text-stone-700 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
