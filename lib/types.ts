export type Provider = "anthropic" | "google";
export type ImageMode = "photo" | "design";
export type ImageStyle = "minimalis" | "editorial" | "lifestyle" | "bold" | "playful" | "moody";

export interface ApiKeys {
  provider: Provider;
  anthropicKey: string;
  googleKey: string;
}

export interface ProductAnalysis {
  productName: string;
  productCategory: string;
  description: string;
  targetAudience: string;
  keyFeatures: string[];
  mood: string;
  colors: string[];
}

export interface VisualPromptAngle {
  angle: string;
  angleLabel: string;
  prompt: string;
  directorNote: string;
}

export interface DesignBlueprint {
  gridType: string;
  colorPalette: string;
  typography: string;
  hierarchy: string;
  composition: string;
}

export interface AdResult {
  visualPrompts: VisualPromptAngle[];
  designBlueprint?: DesignBlueprint;
  adCopyHeadline: string;
  adCopyBody: string;
  adCopyCta: string;
  hashtags: string[];
  platform: "instagram" | "facebook" | "tiktok" | "general";
}

export interface GenerateResponse {
  analysis: ProductAnalysis;
  results: AdResult[];
}

export type Platform = "instagram" | "facebook" | "tiktok" | "general";
export type Tone = "profesional" | "casual" | "lucu" | "mewah" | "muda";

export interface GenerateRequest {
  imageBase64: string;
  imageMimeType: string;
  logoBase64?: string;
  logoMimeType?: string;
  platform: Platform;
  tone: Tone;
  imageMode: ImageMode;
  imageCount: number | "all";
  selectedLayout?: string;
  visualStyle: ImageStyle;
  additionalInfo?: string;
  provider: Provider;
  anthropicKey?: string;
  googleKey?: string;
}
