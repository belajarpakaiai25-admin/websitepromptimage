import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ApiKeys, GenerateResponse } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(",")[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

const KEYS_STORAGE_KEY = "adprompt_api_keys";
export const KEYS_UPDATED_EVENT = "adprompt:keys-updated";

const DEFAULT_KEYS: ApiKeys = { googleKey: "" };

export function getStoredKeys(): ApiKeys {
  if (typeof window === "undefined") return DEFAULT_KEYS;
  try {
    const raw = localStorage.getItem(KEYS_STORAGE_KEY);
    if (!raw) return DEFAULT_KEYS;
    const parsed = JSON.parse(raw) as Partial<ApiKeys>;
    return { googleKey: typeof parsed.googleKey === "string" ? parsed.googleKey : "" };
  } catch {
    return DEFAULT_KEYS;
  }
}

export function saveKeys(keys: ApiKeys): void {
  localStorage.setItem(KEYS_STORAGE_KEY, JSON.stringify({ googleKey: keys.googleKey.trim() }));
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(KEYS_UPDATED_EVENT));
  }
}

export function hasActiveApiKey(keys: ApiKeys): boolean {
  return keys.googleKey.trim().length > 0;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Strips leading emoji / decorative symbol characters from AI-returned labels
 * so the UI stays crisp and consistent with SVG icons.
 */
export function cleanLabel(label: string): string {
  return label
    .replace(/^[\p{Extended_Pictographic}\p{Emoji_Presentation}\uFE0F\u200D\s]+/gu, "")
    .trim() || label;
}

/**
 * Builds a complete, cleanly formatted Markdown / plain-text export of the generated ad pack.
 */
export function buildFullExport(result: GenerateResponse): string {
  const { analysis, results } = result;
  const ad = results[0];
  if (!ad) return "";

  const lines: string[] = [
    `# AdPrompt Studio — Creative Pack`,
    ``,
    `## 1. Analisis Produk`,
    `- **Produk:** ${analysis.productName}`,
    `- **Kategori:** ${analysis.productCategory}`,
    `- **Mood:** ${analysis.mood}`,
    `- **Deskripsi:** ${analysis.description}`,
    `- **Target Audiens:** ${analysis.targetAudience}`,
    `- **Keunggulan (USP):** ${analysis.keyFeatures.join(" · ")}`,
    `- **Palet Warna:** ${analysis.colors.join(", ")}`,
    ``,
  ];

  if (ad.designBlueprint) {
    lines.push(
      `## 2. Design Blueprint (VHCT)`,
      `- **Grid:** ${ad.designBlueprint.gridType}`,
      `- **Color Palette:** ${ad.designBlueprint.colorPalette}`,
      `- **Typography:** ${ad.designBlueprint.typography}`,
      `- **Hierarchy:** ${ad.designBlueprint.hierarchy}`,
      `- **Composition:** ${ad.designBlueprint.composition}`,
      ``
    );
  }

  lines.push(`## Visual Prompts (${ad.visualPrompts.length} Variasi)`);
  ad.visualPrompts.forEach((vp, idx) => {
    lines.push(
      ``,
      `### ${idx + 1}. ${cleanLabel(vp.angleLabel)}`,
      vp.prompt,
      vp.directorNote ? `> Director's Note: ${vp.directorNote}` : ""
    );
  });

  lines.push(
    ``,
    `## Ad Copy (${ad.platform.toUpperCase()})`,
    `**Headline:** ${ad.adCopyHeadline}`,
    ``,
    ad.adCopyBody,
    ``,
    `**CTA:** ${ad.adCopyCta}`,
    ``,
    ad.hashtags.join(" ")
  );

  return lines.filter((line) => line !== undefined).join("\n");
}
