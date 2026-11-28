"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Camera,
  Layers,
  Loader2,
  Sparkles,
  ChevronDown,
  Globe,
  Instagram,
  Clapperboard,
  Share2,
  AlertCircle,
  KeyRound,
  Plus,
} from "lucide-react";
import ImageUploader from "./ImageUploader";
import { cn, fileToBase64, getStoredKeys } from "@/lib/utils";
import type {
  Platform,
  Tone,
  ImageMode,
  ImageStyle,
  GenerateResponse,
} from "@/lib/types";

const PLATFORMS: {
  value: Platform;
  label: string;
  icon: React.ElementType;
}[] = [
  { value: "instagram", label: "Instagram", icon: Instagram },
  { value: "tiktok", label: "TikTok", icon: Clapperboard },
  { value: "facebook", label: "Facebook", icon: Share2 },
  { value: "general", label: "Universal", icon: Globe },
];

const TONES: { value: Tone; label: string }[] = [
  { value: "profesional", label: "Profesional" },
  { value: "casual", label: "Santai" },
  { value: "lucu", label: "Playful" },
  { value: "mewah", label: "Mewah" },
  { value: "muda", label: "Gen Z" },
];

const IMAGE_MODES: {
  value: ImageMode;
  label: string;
  subtitle: string;
  pipeline: string;
  icon: React.ElementType;
}[] = [
  {
    value: "photo",
    label: "Foto Realistis",
    subtitle: "Prompt fotografi produk & lifestyle untuk AI image generator",
    pipeline: "Skill 1 · 2 · 3 (Nano Banana)",
    icon: Camera,
  },
  {
    value: "design",
    label: "Desain Grafis",
    subtitle: "Blueprint layout VHCT, tipografi, grid & komposisi poster iklan",
    pipeline: "Skill 1 · 2 · 2B (VHCT) · 3",
    icon: Layers,
  },
];

const VISUAL_STYLES: {
  value: ImageStyle;
  label: string;
  desc: string;
  swatches: [string, string, string];
}[] = [
  {
    value: "minimalis",
    label: "Minimalis",
    desc: "Ruang lega, bersih, fokus penuh pada produk",
    swatches: ["#f5f5f4", "#a8a29e", "#1c1917"],
  },
  {
    value: "editorial",
    label: "Editorial",
    desc: "Terkurasi, elegan, nuansa majalah premium",
    swatches: ["#ede9e3", "#9a7b5c", "#18181b"],
  },
  {
    value: "lifestyle",
    label: "Lifestyle",
    desc: "Hangat, cahaya natural, dekat dengan keseharian",
    swatches: ["#fef3c7", "#d97706", "#78350f"],
  },
  {
    value: "bold",
    label: "Bold",
    desc: "Kontras tajam, headline kuat, langsung mencuri fokus",
    swatches: ["#ef4444", "#facc15", "#09090b"],
  },
  {
    value: "playful",
    label: "Playful",
    desc: "Ceria, dinamis, penuh warna untuk audiens muda",
    swatches: ["#ec4899", "#38bdf8", "#a855f7"],
  },
  {
    value: "moody",
    label: "Moody",
    desc: "Low-key dramatis, sinematik, kesan eksklusif",
    swatches: ["#1e293b", "#475569", "#020617"],
  },
];

const PHOTO_LAYOUTS = [
  { value: "campur", label: "Campur — Rekomendasi AI" },
  { value: "semua", label: "Semua Format (8 Variasi Lengkap)" },
  { value: "hero", label: "Hero Shot — Studio Bersih" },
  { value: "lifestyle", label: "Lifestyle / Aspirational" },
  { value: "ugc", label: "UGC / Social Proof" },
  { value: "flatlay", label: "Flat Lay / Overhead" },
  { value: "detail", label: "Detail / Macro Close-up" },
  { value: "occasion", label: "Occasion / Seasonal" },
  { value: "model", label: "Model / Human Interaction" },
  { value: "ingredients", label: "Ingredients / Raw Materials" },
];

const DESIGN_LAYOUTS = [
  { value: "campur", label: "Campur — Rekomendasi AI" },
  { value: "semua", label: "Semua Format (8 Variasi Lengkap)" },
  { value: "hero_comp", label: "Hero Composition — Center Stage" },
  { value: "split", label: "Split Layout — 60/40" },
  { value: "story", label: "Story Format — Vertikal 9:16" },
  { value: "banner", label: "Banner Horizontal — 16:9" },
  { value: "carousel", label: "Carousel Slide — 1:1" },
  { value: "promo", label: "Promo / Flash Sale" },
  { value: "testimonial", label: "Testimonial / Review" },
  { value: "callout", label: "Feature Callout — USP Spec" },
];

const COUNT_OPTIONS: { value: number | "all"; label: string }[] = [
  { value: 1, label: "1" },
  { value: 2, label: "2" },
  { value: 3, label: "3" },
  { value: 4, label: "4" },
  { value: 6, label: "6" },
  { value: "all", label: "Semua (8)" },
];

const QUICK_CONTEXT_SNIPPETS = [
  { label: "Harga & Diskon", text: "Harga Rp 59.000, promo diskon 20% minggu ini." },
  { label: "Marketplace", text: "Tersedia di Shopee & Tokopedia, gratis ongkir." },
  { label: "Keunggulan Bahan", text: "100% bahan alami, halal, diproduksi fresh setiap hari." },
];

interface GeneratorFormProps {
  onResult: (result: GenerateResponse) => void;
  onLoadingChange: (loading: boolean, mode: ImageMode, count: number | "all") => void;
  onOpenApiKeys: () => void;
  onNotify: (message: string, tone?: "success" | "error" | "info") => void;
  regenerateTrigger: number;
}

export default function GeneratorForm({
  onResult,
  onLoadingChange,
  onOpenApiKeys,
  onNotify,
  regenerateTrigger,
}: GeneratorFormProps) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [previewLogoUrl, setPreviewLogoUrl] = useState<string | null>(null);
  const [imageMode, setImageMode] = useState<ImageMode>("photo");
  const [selectedLayout, setSelectedLayout] = useState<string>("campur");
  const [imageCount, setImageCount] = useState<number | "all">(3);
  const [visualStyle, setVisualStyle] = useState<ImageStyle>("lifestyle");
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [tone, setTone] = useState<Tone>("casual");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isApiKeyError, setIsApiKeyError] = useState(false);

  const handleModeChange = (mode: ImageMode) => {
    setImageMode(mode);
    setSelectedLayout("campur");
  };

  const handleLayoutChange = (value: string) => {
    setSelectedLayout(value);
    if (value === "semua") {
      setImageCount("all");
    }
  };

  const handleCountChange = (val: number | "all") => {
    setImageCount(val);
    if (val !== "all" && selectedLayout === "semua") {
      setSelectedLayout("campur");
    }
  };

  const appendContext = (snippet: string) => {
    setAdditionalInfo((prev) => {
      const next = prev.trim() ? `${prev.trim()} ${snippet}` : snippet;
      return next.slice(0, 500);
    });
  };

  const executeGenerate = useCallback(async () => {
    if (!file) {
      setError("Upload foto produk terlebih dahulu untuk memulai analisis.");
      setIsApiKeyError(false);
      return;
    }

    const keys = getStoredKeys();
    if (!keys.googleKey.trim()) {
      setError(
        "Google Gemini API key belum diatur. Tambahkan key terlebih dahulu agar AI dapat memproses."
      );
      setIsApiKeyError(true);
      return;
    }

    setLoading(true);
    onLoadingChange(true, imageMode, imageCount);
    setError(null);
    setIsApiKeyError(false);

    try {
      const imageBase64 = await fileToBase64(file);
      const logoBase64 = logoFile ? await fileToBase64(logoFile) : undefined;
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64,
          imageMimeType: file.type,
          logoBase64,
          logoMimeType: logoFile?.type,
          platform,
          tone,
          imageMode,
          imageCount,
          selectedLayout,
          visualStyle,
          additionalInfo: additionalInfo.trim(),
          googleKey: keys.googleKey,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (res.status === 401) {
          setIsApiKeyError(true);
        }
        throw new Error(data.error || "Terjadi kesalahan saat memproses. Coba lagi.");
      }

      const data: GenerateResponse = await res.json();
      onResult(data);
      onNotify("Paket materi iklan berhasil dibuat!", "success");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Terjadi kesalahan.";
      setError(msg);
      onNotify(msg, "error");
    } finally {
      setLoading(false);
      onLoadingChange(false, imageMode, imageCount);
    }
  }, [
    file,
    logoFile,
    platform,
    tone,
    imageMode,
    imageCount,
    selectedLayout,
    visualStyle,
    additionalInfo,
    onResult,
    onLoadingChange,
    onNotify,
  ]);

  useEffect(() => {
    if (regenerateTrigger > 0 && file && !loading) {
      void executeGenerate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [regenerateTrigger]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void executeGenerate();
  };

  const variationLabel =
    imageCount === "all" ? "Semua 8 Variasi" : `${imageCount} Variasi`;

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      {/* Section 01: Visual Assets */}
      <section aria-labelledby="section-assets" className="space-y-3.5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold text-accent-600 dark:text-accent-400">
            01
          </span>
          <h2
            id="section-assets"
            className="font-display text-sm font-semibold tracking-tight text-stone-900 dark:text-zinc-100"
          >
            Aset Visual
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ImageUploader
            id="product-photo-input"
            label="Foto Produk"
            badge="Wajib"
            hint="Upload foto produk"
            variant="product"
            onImageSelect={(f, url) => {
              setFile(f);
              setPreviewUrl(url);
              setError(null);
            }}
            onImageClear={() => {
              setFile(null);
              setPreviewUrl(null);
            }}
            selectedFile={file}
            previewUrl={previewUrl}
          />
          <ImageUploader
            id="brand-logo-input"
            label="Logo Brand"
            badge="Opsional"
            hint="Upload logo referensi"
            variant="logo"
            onImageSelect={(f, url) => {
              setLogoFile(f);
              setPreviewLogoUrl(url);
            }}
            onImageClear={() => {
              setLogoFile(null);
              setPreviewLogoUrl(null);
            }}
            selectedFile={logoFile}
            previewUrl={previewLogoUrl}
          />
        </div>
      </section>

      <hr className="border-stone-200/80 dark:border-zinc-800/80" />

      {/* Section 02: Output Mode & Format */}
      <section aria-labelledby="section-output" className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold text-accent-600 dark:text-accent-400">
            02
          </span>
          <h2
            id="section-output"
            className="font-display text-sm font-semibold tracking-tight text-stone-900 dark:text-zinc-100"
          >
            Mode Output &amp; Variasi
          </h2>
        </div>

        {/* Mode Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Tipe output gambar">
          {IMAGE_MODES.map((m) => {
            const Icon = m.icon;
            const active = imageMode === m.value;
            return (
              <button
                key={m.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => handleModeChange(m.value)}
                className={cn(
                  "pressable focus-ring flex flex-col items-start gap-2 rounded-xl border p-3.5 text-left",
                  active
                    ? "border-accent-500 bg-accent-50/70 ring-1 ring-accent-500/20 dark:border-accent-500/80 dark:bg-accent-500/10"
                    : "border-stone-200 bg-stone-50/60 hover:border-stone-300 hover:bg-stone-100/70 dark:border-zinc-800 dark:bg-[#18181c] dark:hover:border-zinc-700"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-lg",
                        active
                          ? "bg-accent-600 text-white"
                          : "bg-white text-stone-600 shadow-studio-sm dark:bg-zinc-900 dark:text-zinc-400"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        "text-sm font-semibold",
                        active
                          ? "text-stone-950 dark:text-zinc-50"
                          : "text-stone-700 dark:text-zinc-300"
                      )}
                    >
                      {m.label}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full transition-colors duration-150",
                      active ? "bg-accent-500" : "bg-stone-300 dark:bg-zinc-700"
                    )}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs leading-relaxed text-stone-500 dark:text-zinc-400">
                  {m.subtitle}
                </p>
                <span className="font-mono text-[10px] font-medium text-stone-400 dark:text-zinc-500">
                  {m.pipeline}
                </span>
              </button>
            );
          })}
        </div>

        {/* Format Layout + Count Stepper */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="layout-format"
              className="mb-1.5 block text-xs font-semibold text-stone-700 dark:text-zinc-300"
            >
              Format Layout
            </label>
            <div className="relative">
              <select
                id="layout-format"
                value={selectedLayout}
                onChange={(e) => handleLayoutChange(e.target.value)}
                className="focus-ring w-full cursor-pointer appearance-none rounded-xl border border-stone-200 bg-white py-2.5 pl-3.5 pr-9 text-sm font-medium text-stone-800 shadow-studio-sm transition-colors duration-150 hover:border-stone-300 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-100 dark:hover:border-zinc-700"
              >
                {(imageMode === "design" ? DESIGN_LAYOUTS : PHOTO_LAYOUTS).map((l) => (
                  <option
                    key={l.value}
                    value={l.value}
                    className="bg-white text-stone-900 dark:bg-zinc-900 dark:text-zinc-100"
                  >
                    {l.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-zinc-500"
                aria-hidden="true"
              />
            </div>
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-semibold text-stone-700 dark:text-zinc-300">
              Jumlah Variasi
            </span>
            <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Jumlah variasi gambar">
              {COUNT_OPTIONS.map((opt) => {
                const active = imageCount === opt.value;
                return (
                  <button
                    key={String(opt.value)}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => handleCountChange(opt.value)}
                    className={cn(
                      "pressable focus-ring h-10 min-w-[2.5rem] rounded-xl border px-2.5 font-mono text-xs font-semibold",
                      active
                        ? "border-stone-900 bg-stone-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                        : "border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
                    )}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <hr className="border-stone-200/80 dark:border-zinc-800/80" />

      {/* Section 03: Creative Direction */}
      <section aria-labelledby="section-direction" className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold text-accent-600 dark:text-accent-400">
            03
          </span>
          <h2
            id="section-direction"
            className="font-display text-sm font-semibold tracking-tight text-stone-900 dark:text-zinc-100"
          >
            Arahan Kreatif
          </h2>
        </div>

        {/* Visual Style Swatch Cards */}
        <div>
          <span className="mb-2 block text-xs font-semibold text-stone-700 dark:text-zinc-300">
            Style Visual
          </span>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3" role="radiogroup" aria-label="Style visual">
            {VISUAL_STYLES.map((s) => {
              const active = visualStyle === s.value;
              return (
                <button
                  key={s.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setVisualStyle(s.value)}
                  className={cn(
                    "pressable focus-ring flex flex-col items-start gap-1.5 rounded-xl border p-3 text-left",
                    active
                      ? "border-accent-500 bg-accent-50/70 ring-1 ring-accent-500/20 dark:border-accent-500/80 dark:bg-accent-500/10"
                      : "border-stone-200 bg-stone-50/60 hover:border-stone-300 hover:bg-stone-100/70 dark:border-zinc-800 dark:bg-[#18181c] dark:hover:border-zinc-700"
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={cn(
                        "text-xs font-semibold",
                        active
                          ? "text-stone-950 dark:text-zinc-50"
                          : "text-stone-800 dark:text-zinc-200"
                      )}
                    >
                      {s.label}
                    </span>
                    <span className="flex items-center -space-x-1" aria-hidden="true">
                      {s.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="h-3 w-3 rounded-full border border-white/80 dark:border-zinc-900"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>
                  </div>
                  <p className="line-clamp-2 text-[11px] leading-snug text-stone-500 dark:text-zinc-400">
                    {s.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Platform */}
        <div>
          <span className="mb-2 block text-xs font-semibold text-stone-700 dark:text-zinc-300">
            Target Platform
          </span>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Target platform">
            {PLATFORMS.map((p) => {
              const Icon = p.icon;
              const active = platform === p.value;
              return (
                <button
                  key={p.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setPlatform(p.value)}
                  className={cn(
                    "pressable focus-ring flex h-10 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold",
                    active
                      ? "border-stone-900 bg-stone-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                      : "border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tone */}
        <div>
          <span className="mb-2 block text-xs font-semibold text-stone-700 dark:text-zinc-300">
            Gaya Bahasa / Tone
          </span>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Gaya bahasa iklan">
            {TONES.map((t) => {
              const active = tone === t.value;
              return (
                <button
                  key={t.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setTone(t.value)}
                  className={cn(
                    "pressable focus-ring h-9 rounded-full border px-3.5 text-xs font-semibold",
                    active
                      ? "border-accent-500 bg-accent-50 text-accent-700 dark:border-accent-500/80 dark:bg-accent-500/15 dark:text-accent-300"
                      : "border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <hr className="border-stone-200/80 dark:border-zinc-800/80" />

      {/* Section 04: Additional Context */}
      <section aria-labelledby="section-context" className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-semibold text-accent-600 dark:text-accent-400">
              04
            </span>
            <label
              id="section-context"
              htmlFor="additional-info"
              className="font-display text-sm font-semibold tracking-tight text-stone-900 dark:text-zinc-100"
            >
              Konteks Tambahan
            </label>
            <span className="rounded-md bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:bg-zinc-800 dark:text-zinc-400">
              Opsional
            </span>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-stone-400 dark:text-zinc-500">
            {additionalInfo.length}/500
          </span>
        </div>

        <textarea
          id="additional-info"
          value={additionalInfo}
          onChange={(e) => setAdditionalInfo(e.target.value)}
          placeholder="Contoh: Harga Rp 59.000, promo diskon 20%, target ibu muda di Jakarta, tersedia di Shopee..."
          rows={3}
          maxLength={500}
          className="focus-ring w-full resize-none rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-800 placeholder:text-stone-400 shadow-studio-sm transition-colors duration-150 hover:border-stone-300 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:hover:border-zinc-700"
        />

        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_CONTEXT_SNIPPETS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => appendContext(item.text)}
              className="pressable focus-ring inline-flex items-center gap-1 rounded-lg border border-stone-200/80 bg-stone-50 px-2.5 py-1 text-[11px] font-medium text-stone-600 hover:border-stone-300 hover:bg-stone-100 hover:text-stone-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* Error Alert */}
      {error && (
        <div
          role="alert"
          className="animate-blur-reveal flex flex-col gap-2.5 rounded-xl border border-red-200 bg-red-50/90 p-3.5 text-xs text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p className="leading-relaxed font-medium">{error}</p>
          </div>
          {isApiKeyError && (
            <button
              type="button"
              onClick={onOpenApiKeys}
              className="pressable focus-ring inline-flex w-fit items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500 dark:bg-red-500 dark:hover:bg-red-400"
            >
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              Buka Pengaturan API Key
            </button>
          )}
        </div>
      )}

      {/* Submit Action */}
      <div className="pt-1">
        <button
          type="submit"
          disabled={loading || !file}
          className={cn(
            "pressable focus-ring flex h-12 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold",
            loading || !file
              ? "cursor-not-allowed border border-stone-200 bg-stone-100 text-stone-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-500"
              : "bg-accent-600 text-white shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_20px_-8px_rgba(234,88,12,0.55)] hover:bg-accent-500 dark:bg-accent-500 dark:hover:bg-accent-400"
          )}
        >
          <span
            key={loading ? "loading" : "idle"}
            className="animate-blur-reveal inline-flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Menganalisis &amp; Menyusun {variationLabel}...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Generate {variationLabel} Sekarang</span>
              </>
            )}
          </span>
        </button>

        {!file && (
          <p className="mt-2 text-center text-[11px] text-stone-400 dark:text-zinc-500">
            Upload foto produk pada bagian 01 untuk mengaktifkan tombol generate.
          </p>
        )}
      </div>
    </form>
  );
}
