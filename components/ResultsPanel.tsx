"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Sparkles,
  Tag,
  Users,
  Palette,
  Hash,
  Camera,
  Lightbulb,
  Layout,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import type { GenerateResponse, VisualPromptAngle, DesignBlueprint } from "@/lib/types";

interface ResultsPanelProps {
  result: GenerateResponse;
}

// ─── Copy Button ──────────────────────────────────────────────────────────────

function CopyButton({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-400 transition hover:border-orange-500/30 hover:text-orange-400"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-green-400" />
          <span className="text-green-400">Tersalin!</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          {label ?? "Salin"}
        </>
      )}
    </button>
  );
}

// ─── Section Wrapper ──────────────────────────────────────────────────────────

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div className="glass-card p-5">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-300">
        <Icon className="h-4 w-4 text-orange-400" />
        {title}
      </div>
      {children}
    </div>
  );
}

// ─── Color Palette — rotates for up to 6 tabs ─────────────────────────────────

const TAB_COLORS = [
  { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400", activeBg: "bg-blue-500/20" },
  { bg: "bg-amber-500/10", border: "border-amber-500/30", text: "text-amber-400", activeBg: "bg-amber-500/20" },
  { bg: "bg-green-500/10", border: "border-green-500/30", text: "text-green-400", activeBg: "bg-green-500/20" },
  { bg: "bg-purple-500/10", border: "border-purple-500/30", text: "text-purple-400", activeBg: "bg-purple-500/20" },
  { bg: "bg-pink-500/10", border: "border-pink-500/30", text: "text-pink-400", activeBg: "bg-pink-500/20" },
  { bg: "bg-cyan-500/10", border: "border-cyan-500/30", text: "text-cyan-400", activeBg: "bg-cyan-500/20" },
];


// ─── Visual Prompts Section ───────────────────────────────────────────────────

function VisualPromptsSection({ prompts }: { prompts: VisualPromptAngle[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = prompts[activeIdx];
  const colors = TAB_COLORS[activeIdx % TAB_COLORS.length];

  const allPrompts = prompts
    .map((p) => `=== ${p.angleLabel} ===\n${p.prompt}`)
    .join("\n\n");

  return (
    <div className="glass-card p-5">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-300">
          <Camera className="h-4 w-4 text-orange-400" />
          Visual Prompt (Nano Banana AI)
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-gray-400">
            {prompts.length} variasi
          </span>
        </div>
        <CopyButton text={allPrompts} label="Salin Semua" />
      </div>

      {/* Angle tabs — scroll horizontally on small screens */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {prompts.map((p, i) => {
          const c = TAB_COLORS[i % TAB_COLORS.length];
          const isActive = i === activeIdx;
          return (
            <button
              key={p.angle}
              onClick={() => setActiveIdx(i)}
              className={cn(
                "flex-shrink-0 flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all",
                isActive
                  ? `${c.activeBg} ${c.border} ${c.text}`
                  : "border-white/10 bg-white/5 text-gray-500 hover:border-white/20 hover:text-gray-300"
              )}
            >
              {p.angleLabel}
            </button>
          );
        })}
      </div>

      {/* Active prompt */}
      {active && (
        <div className={`rounded-xl border ${colors.border} ${colors.bg} p-4`}>
          <div className="mb-3 flex items-start justify-between gap-2">
            <span className={`text-xs font-bold uppercase tracking-wider ${colors.text}`}>
              {active.angleLabel}
            </span>
            <CopyButton text={active.prompt} label="Salin Prompt" />
          </div>
          <p className="font-mono text-xs leading-relaxed text-gray-300 whitespace-pre-wrap">
            {active.prompt}
          </p>

          {/* Director Note */}
          {active.directorNote && (
            <div className="mt-4 flex gap-2 rounded-lg bg-white/5 p-3">
              <Lightbulb className={`h-3.5 w-3.5 mt-0.5 flex-shrink-0 ${colors.text}`} />
              <p className="text-xs text-gray-400 leading-relaxed">
                <span className={`font-semibold ${colors.text}`}>Director&apos;s Note: </span>
                {active.directorNote}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Utility ──────────────────────────────────────────────────────────────────

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ResultsPanel({ result }: ResultsPanelProps) {
  const { analysis, results } = result;
  const ad = results[0];

  const visualPrompts: VisualPromptAngle[] = ad.visualPrompts ?? [];
  const fullCopy = `${ad.adCopyHeadline}\n\n${ad.adCopyBody}\n\n${ad.adCopyCta}\n\n${ad.hashtags.join(" ")}`;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2 text-orange-400">
        <Sparkles className="h-5 w-5" />
        <h3 className="font-bold text-white">Hasil Generate</h3>
        <span className="ml-auto rounded-full bg-green-500/15 px-2 py-0.5 text-xs font-medium text-green-400">
          Selesai ✓
        </span>
      </div>

      {/* Product Analysis */}
      <Section title="Analisis Produk" icon={Tag}>
        <div className="space-y-2 text-sm">
          <div className="flex gap-2">
            <span className="min-w-[100px] text-gray-500">Produk</span>
            <span className="font-medium text-gray-200">{analysis.productName}</span>
          </div>
          <div className="flex gap-2">
            <span className="min-w-[100px] text-gray-500">Kategori</span>
            <span className="font-medium text-gray-200">{analysis.productCategory}</span>
          </div>
          <div className="flex gap-2">
            <span className="min-w-[100px] text-gray-500">Mood</span>
            <span className="font-medium text-gray-200">{analysis.mood}</span>
          </div>
        </div>
      </Section>

      {/* Target Audience */}
      <Section title="Target Audiens" icon={Users}>
        <p className="text-sm text-gray-300">{analysis.targetAudience}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {analysis.keyFeatures.map((f) => (
            <span
              key={f}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-gray-300"
            >
              {f}
            </span>
          ))}
        </div>
      </Section>


      {/* Visual Prompts */}
      {visualPrompts.length > 0 && <VisualPromptsSection prompts={visualPrompts} />}

      {/* Ad Copy */}
      <div className="glass-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-300">✍️ Copy Iklan</span>
          <CopyButton text={fullCopy} label="Salin Semua" />
        </div>

        <div className="space-y-4">
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wide text-gray-500">Headline</span>
              <CopyButton text={ad.adCopyHeadline} />
            </div>
            <p className="text-base font-bold text-white">{ad.adCopyHeadline}</p>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wide text-gray-500">Body Copy</span>
              <CopyButton text={ad.adCopyBody} />
            </div>
            <p className="text-sm leading-relaxed text-gray-300">{ad.adCopyBody}</p>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wide text-gray-500">Call to Action</span>
              <CopyButton text={ad.adCopyCta} />
            </div>
            <p className="text-sm font-semibold text-orange-400">{ad.adCopyCta}</p>
          </div>
        </div>
      </div>

      {/* Hashtags */}
      <Section title="Hashtag" icon={Hash}>
        <div className="flex flex-wrap gap-1.5">
          {ad.hashtags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-orange-500/10 px-2.5 py-1 text-xs font-medium text-orange-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-3">
          <CopyButton text={ad.hashtags.join(" ")} label="Salin semua hashtag" />
        </div>
      </Section>
    </div>
  );
}
