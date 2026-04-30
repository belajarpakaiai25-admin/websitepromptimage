"use client";

import { useState } from "react";
import { Wand2, Loader2, Camera, Palette } from "lucide-react";
import ImageUploader from "./ImageUploader";
import { cn, fileToBase64, getStoredKeys } from "@/lib/utils";
import type { Platform, Tone, ImageMode, ImageStyle, GenerateResponse } from "@/lib/types";

const PLATFORMS: { value: Platform; label: string; emoji: string }[] = [
  { value: "instagram", label: "Instagram", emoji: "📸" },
  { value: "tiktok", label: "TikTok", emoji: "🎵" },
  { value: "facebook", label: "Facebook", emoji: "👥" },
  { value: "general", label: "Semua Platform", emoji: "🌐" },
];

const TONES: { value: Tone; label: string }[] = [
  { value: "profesional", label: "Profesional" },
  { value: "casual", label: "Santai / Casual" },
  { value: "lucu", label: "Lucu & Playful" },
  { value: "mewah", label: "Mewah / Premium" },
  { value: "muda", label: "Anak Muda / Gen Z" },
];

const IMAGE_MODES: { value: ImageMode; label: string; emoji: string; desc: string }[] = [
  {
    value: "photo",
    label: "Gambar Biasa",
    emoji: "📷",
    desc: "Foto produk realistis untuk Nano Banana AI",
  },
  {
    value: "design",
    label: "Gambar Desain",
    emoji: "🎨",
    desc: "Desain grafis dengan layout, tipografi & warna",
  },
];

const VISUAL_STYLES: { value: ImageStyle; label: string; emoji: string; desc: string }[] = [
  { value: "minimalis", label: "Minimalis", emoji: "⬜", desc: "Bersih, simpel, banyak ruang kosong, tidak berlebihan." },
  { value: "editorial", label: "Editorial", emoji: "✨", desc: "Elegan, mewah, dan terkurasi layaknya majalah premium." },
  { value: "lifestyle", label: "Lifestyle", emoji: "🌅", desc: "Hangat, natural, gaya kehidupan sehari-hari yang estetik." },
  { value: "bold", label: "Bold", emoji: "⚡", desc: "Warna mencolok, teks besar, menarik perhatian instan." },
  { value: "playful", label: "Playful", emoji: "🌈", desc: "Ceria, penuh warna, cocok untuk target anak muda/Gen Z." },
  { value: "moody", label: "Moody", emoji: "🌙", desc: "Gelap, dramatis, sinematik, kesan misterius & eksklusif." },
];

const PHOTO_LAYOUTS = [
  { value: "campur", label: "Campur (Rekomendasi AI)" },
  { value: "semua", label: "Generate Semua Format (8 Variasi)" },
  { value: "hero", label: "📸 Hero Shot" },
  { value: "lifestyle", label: "🌅 Lifestyle / Aspirational" },
  { value: "ugc", label: "🤳 UGC / Social Proof" },
  { value: "flatlay", label: "🪴 Flat Lay / Overhead" },
  { value: "detail", label: "🔍 Detail / Close-up" },
  { value: "occasion", label: "🎉 Occasion / Seasonal" },
  { value: "model", label: "🧍 Model / Human Interaction" },
  { value: "ingredients", label: "🌿 Ingredients / Raw Materials" },
];

const DESIGN_LAYOUTS = [
  { value: "campur", label: "Campur (Rekomendasi AI)" },
  { value: "semua", label: "Generate Semua Format (8 Variasi)" },
  { value: "hero_comp", label: "🎯 Hero Composition" },
  { value: "split", label: "📐 Split Layout" },
  { value: "story", label: "📱 Story Format 9:16" },
  { value: "banner", label: "🖼️ Banner Horizontal" },
  { value: "carousel", label: "🎠 Carousel Slide" },
  { value: "promo", label: "🔥 Promo / Flash Sale" },
  { value: "testimonial", label: "⭐ Testimonial / Review" },
  { value: "callout", label: "🎯 Feature Callout" },
];

const IMAGE_COUNTS: { value: number | "all"; label: string }[] = [
  { value: 1, label: "1 Variasi" },
  { value: 2, label: "2 Variasi" },
  { value: 3, label: "3 Variasi" },
  { value: 4, label: "4 Variasi" },
  { value: 5, label: "5 Variasi" },
  { value: 6, label: "6 Variasi" },
  { value: 7, label: "7 Variasi" },
  { value: "all", label: "Semua (8 Variasi)" },
];

interface GeneratorFormProps {
  onResult: (result: GenerateResponse) => void;
}

export default function GeneratorForm({ onResult }: GeneratorFormProps) {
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

  const handleImageSelect = (f: File, url: string) => {
    setFile(f);
    setPreviewUrl(url);
    setError(null);
  };

  const handleImageClear = () => {
    setFile(null);
    setPreviewUrl(null);
  };

  const handleLogoSelect = (f: File, url: string) => {
    setLogoFile(f);
    setPreviewLogoUrl(url);
  };

  const handleLogoClear = () => {
    setLogoFile(null);
    setPreviewLogoUrl(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Silakan upload foto produk terlebih dahulu.");
      return;
    }

    const keys = getStoredKeys();
    const activeKey = keys.provider === "anthropic" ? keys.anthropicKey : keys.googleKey;
    if (!activeKey.trim()) {
      setError(
        keys.provider === "anthropic"
          ? "Anthropic API key belum diset. Klik tombol 'API Key' di navbar."
          : "Google AI API key belum diset. Klik tombol 'API Key' di navbar."
      );
      return;
    }

    setLoading(true);
    setError(null);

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
          provider: keys.provider,
          anthropicKey: keys.anthropicKey,
          googleKey: keys.googleKey,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Terjadi kesalahan. Coba lagi.");
      }

      const data: GenerateResponse = await res.json();
      onResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload Produk */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-300">
            Foto Produk <span className="text-orange-400">*</span>
          </label>
          <ImageUploader
            onImageSelect={handleImageSelect}
            onImageClear={handleImageClear}
            selectedFile={file}
            previewUrl={previewUrl}
          />
        </div>

        {/* Upload Logo */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-300">
            Logo Reference <span className="text-xs font-normal text-gray-500">(opsional)</span>
          </label>
          <ImageUploader
            onImageSelect={handleLogoSelect}
            onImageClear={handleLogoClear}
            selectedFile={logoFile}
            previewUrl={previewLogoUrl}
          />
        </div>
      </div>

      {/* Image Mode */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-300">
          Tipe Output Gambar
        </label>
        <div className="grid grid-cols-2 gap-3">
          {IMAGE_MODES.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => setImageMode(m.value)}
              className={cn(
                "flex flex-col items-start gap-1 rounded-xl border p-4 text-left transition-all",
                imageMode === m.value
                  ? "border-orange-500 bg-orange-500/15 text-orange-300"
                  : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-gray-300"
              )}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{m.emoji}</span>
                <span className="font-semibold text-sm">{m.label}</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{m.desc}</p>
            </button>
          ))}
        </div>
        {imageMode === "design" && (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-amber-400/80">
            <Palette className="h-3.5 w-3.5" />
            Akan menggunakan Skill 2B (Graphic Design Composer) sebelum generate prompt
          </p>
        )}
        {imageMode === "photo" && (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-blue-400/80">
            <Camera className="h-3.5 w-3.5" />
            Langsung ke Image Prompt Engineer (Skill 3) — foto realistis Nano Banana AI
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Layout Format */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-300">
            Pilih Format Layout
          </label>
          <select
            value={selectedLayout}
            onChange={(e) => setSelectedLayout(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-200 transition focus:border-orange-500/50 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          >
            {(imageMode === "design" ? DESIGN_LAYOUTS : PHOTO_LAYOUTS).map((l) => (
              <option key={l.value} value={l.value} className="bg-gray-800">
                {l.label}
              </option>
            ))}
          </select>
        </div>

        {/* Image Count */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-300">
            Jumlah Variasi Gambar
          </label>
          <select
            value={imageCount}
            onChange={(e) => {
              const val = e.target.value;
              setImageCount(val === "all" ? "all" : Number(val));
            }}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-200 transition focus:border-orange-500/50 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          >
            {IMAGE_COUNTS.map((n) => (
              <option key={n.value} value={n.value} className="bg-gray-800">
                {n.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Visual Style */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-300">
          Style Visual
        </label>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {VISUAL_STYLES.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => setVisualStyle(s.value)}
              className={cn(
                "flex flex-col items-start gap-1 rounded-xl border px-3 py-3 text-left transition-all",
                visualStyle === s.value
                  ? "border-orange-500 bg-orange-500/20 text-orange-300"
                  : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-gray-300"
              )}
            >
              <div className="flex items-center gap-2">
                <span>{s.emoji}</span>
                <span className="text-sm font-medium">{s.label}</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Platform */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-300">
          Target Platform
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PLATFORMS.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => setPlatform(p.value)}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-medium transition-all",
                platform === p.value
                  ? "border-orange-500 bg-orange-500/20 text-orange-300"
                  : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-gray-300"
              )}
            >
              <span>{p.emoji}</span>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tone */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-300">
          Gaya / Tone Iklan
        </label>
        <div className="flex flex-wrap gap-2">
          {TONES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setTone(t.value)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-all",
                tone === t.value
                  ? "border-orange-500 bg-orange-500/20 text-orange-300"
                  : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-gray-300"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Additional info */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-300">
          Info Tambahan{" "}
          <span className="text-xs font-normal text-gray-500">(opsional)</span>
        </label>
        <textarea
          value={additionalInfo}
          onChange={(e) => setAdditionalInfo(e.target.value)}
          placeholder="Contoh: Harga produk Rp 50.000, ada diskon 20%, tersedia di Tokopedia..."
          rows={3}
          maxLength={500}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-200 placeholder-gray-600 transition focus:border-orange-500/50 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        />
      </div>

      {/* Error */}
      {error && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading || !file}
        className={cn(
          "flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-bold transition-all",
          loading || !file
            ? "cursor-not-allowed bg-gray-700 text-gray-500"
            : "bg-gradient-to-r from-orange-500 to-pink-600 text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02]"
        )}
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            AI sedang menganalisis...
          </>
        ) : (
          <>
            <Wand2 className="h-5 w-5" />
            Generate {imageCount} Variasi Sekarang
          </>
        )}
      </button>
    </form>
  );
}
