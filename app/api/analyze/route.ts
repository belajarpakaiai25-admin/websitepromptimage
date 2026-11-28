import { readFileSync } from "fs";
import { join } from "path";
import { GoogleGenAI, type Part } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import type { GenerateRequest, GenerateResponse } from "@/lib/types";

// Load all skill files at module init (strip YAML frontmatter & shell artifacts to keep signal sharp)
function loadSkills(): string {
  const dir = join(process.cwd(), "skill");
  const files = [
    "01-product-visual-analyzer.md",
    "02-ads-brief-strategist.md",
    "02b-graphic-design-composer.md",
    "03-ads-image-prompt-engineer.md",
    "04-ads-copywriter.md",
    "05-platform-format-optimizer.md",
  ];
  try {
    return files
      .map((f) => {
        const raw = readFileSync(join(dir, f), "utf-8");
        return raw
          .replace(/^---[\s\S]*?---\s*/, "")
          .replace(/^\s*-e\s*$/gm, "")
          .trim();
      })
      .join("\n\n");
  } catch (e) {
    console.error("Failed to load skill files:", e);
    return "";
  }
}

const SKILLS_CONTENT = loadSkills();

const SYSTEM_PROMPT = `Kamu adalah Senior Creative Director, Commercial Director of Photography (DOP), Graphic Art Director, dan Performance Copywriter kelas agensi internasional dalam pipeline AdPrompt untuk UMKM & brand Indonesia.

Gunakan kerangka strategis dari SKILL PIPELINE ADPROMPT di bawah ini sebagai pengetahuan inti (VIBES, SCOPE, VHCT, AIDA-Visual, DOP Layer, PAS+CTA, Platform Specs), namun ABAIKAN template ASCII/teks lama di dalam skill — keluarkan seluruh hasil HANYA dalam format JSON valid sesuai schema yang diminta.

===== SKILL PIPELINE ADPROMPT =====

${SKILLS_CONTENT}

===== AKHIR SKILL PIPELINE =====

STANDAR KUALITAS PROMPT VISUAL (WAJIB DIPATUHI 100%):
1. PRODUCT FIDELITY LOCK: Sebelum menulis prompt, amati foto produk referensi dengan sangat teliti — bentuk siluet, proporsi, material, tekstur permukaan, jahitan/finishing, detail komponen, teks/label pada kemasan, dan warna eksak. Deskripsikan detail fisik produk yang nyata tersebut secara presisi di SETIAP prompt agar generator gambar AI (Nano Banana Pro / Gemini Image / Imagen / Flux / Midjourney) mempertahankan identitas produk 100% akurat.
2. POSITIVE-ONLY PHRASING (ZERO NEGATIVE PROMPTS): DILARANG KERAS menulis kata negasi seperti "no", "not", "without", "avoid", "don't", "never", "zero" di dalam field "prompt". Selalu nyatakan apa yang HARUS tampil secara positif (contoh: ganti "no clutter, not blurry, no harsh shadows" menjadi "clean curated negative space, razor-sharp tack focus across the product, soft wrap-around diffused light with smooth shadow falloff").
3. RICH SEAMLESS PROSE (BUKAN BULLET PENDEK): Setiap field "prompt" WAJIB berupa paragraf instruksi visual bahasa Inggris yang utuh, sinematik, padat detail (130–200 kata), siap copy-paste langsung ke AI image generator tanpa perlu diedit user.
4. VARIASI BENAR-BENAR BERBEDA: Setiap variasi dalam visualPrompts harus punya skenario, komposisi kamera, setting environment, pencahayaan, dan mood eksekusi yang kontras dan layak untuk A/B testing — jangan pernah mengulang kalimat template antar variasi.
5. INTEGRASI KONTEKS & CAMPAIGN THEME: Jika user memberikan Info Tambahan (tema campaign, tagline, harga, promo, target spesifik), terjemahkan secara kreatif ke dalam storytelling visual, props, wardrobe/environment (mode Foto) DAN ke dalam tipografi/headline poster yang dikutip persis dengan tanda kutip (mode Desain).
6. LOGO INTEGRATION: Jika user melampirkan gambar logo referensi, wajib cantumkan instruksi penempatan logo brand secara eksplisit, proporsional, dan natural di setiap prompt (misal di sudut aman atas-kiri/atas-kanan atau terintegrasi rapi di layout desain).
7. ANTI-KLISÉ COPYWRITING INDONESIA: DILARANG menggunakan pembuka AI klise seperti "Di era modern ini", "Apakah kamu sedang mencari", "Yuk segera miliki", atau "Jangan sampai kehabisan!!!". Tulis copy yang terdengar seperti manusia nyata & copywriter top Indonesia sesuai platform dan tone yang dipilih.
8. COLOR PALETTE WITH HEX: Field "analysis.colors" WAJIB selalu menyertakan kode hex (contoh: "Obsidian Black (#141414)", "Warm Camel (#C69C6D)", "Ivory Cream (#F5F0E6)").`;

// ─── Angle Definitions ──────────────────────────────────────────────────────

const PHOTO_ANGLES = [
  {
    angle: "hero",
    label: "Hero Shot",
    desc: "Commercial hero product photography. Produk sebagai bintang utama dengan komposisi presisi, studio architectural surface/podium atau gradient lembut, key light 5600K + subtle rim light yang memahat siluet & material, contact shadow realistis, seluruh detail kemasan/tekstur tajam.",
  },
  {
    angle: "lifestyle",
    label: "Lifestyle / Aspirational",
    desc: "Editorial lifestyle photography dalam konteks nyata kehidupan target audiens. Natural golden-hour window light atau warm morning daylight (4000K-4500K), environment aspirasional yang terasa hidup & autentik, depth-of-field sinematik, props strategis yang memperkuat cerita campaign.",
  },
  {
    angle: "ugc",
    label: "UGC / Social Proof",
    desc: "Authentic creator-style UGC photography. Natural handheld smartphone perspective (iPhone 16 Pro 24mm look), tangan nyata memegang atau berinteraksi dengan produk untuk sense of scale, pencahayaan ambient alami, setting sehari-hari yang sangat relatable dan candid.",
  },
  {
    angle: "flatlay",
    label: "Flat Lay / Overhead",
    desc: "Curated 90-degree top-down flat lay editorial composition. Produk diletakkan sebagai focal anchor di atas permukaan taktil (travertine, warm oak, brushed stone, atau linen) dikelilingi props pendukung & material relevan yang tertata seimbang dengan ruang negatif lega.",
  },
  {
    angle: "detail",
    label: "Detail / Close-up",
    desc: "Intimate macro product photography (90mm-100mm macro lens). Fokus sangat dekat ke tekstur material, kualitas jahitan/finishing/permukaan, kilau cahaya (micro-specular highlights), dan detail craftsmanship yang membangun trust & desire seketika.",
  },
  {
    angle: "occasion",
    label: "Occasion / Seasonal",
    desc: "Story-driven moment & gifting/occasion photography. Produk tampil sebagai bagian dari momen spesial, rutinitas penting, atau perayaan target audiens dengan pencahayaan atmosferik hangat dan elemen narasi emosional yang kuat.",
  },
  {
    angle: "model",
    label: "Model / Human Interaction",
    desc: "Editorial lookbook / human-in-frame photography. Model lokal Indonesia yang merepresentasikan persona target sedang memakai, membawa, atau menikmati produk secara natural dengan ekspresi percaya diri, natural skin texture, dan wardrobe yang menyatu dengan tone brand.",
  },
  {
    angle: "ingredients",
    label: "Ingredients / Raw Materials",
    desc: "Origin & craftsmanship story photography. Produk dikelilingi bahan baku utama atau material mentah penyusunnya secara artistik dan bersih untuk menonjolkan kualitas, keaslian, dan nilai premium produk.",
  },
];

const DESIGN_ANGLES = [
  {
    angle: "hero_comp",
    label: "Hero Composition",
    desc: "High-craft Center Stage / Editorial Campaign Poster. Produk dominan di pusat dengan pencahayaan studio terintegrasi, headline tipografi bold di zona atas yang lega, subtle graphic geometry & micro-grain texture, badge/CTA rapi di zona bawah, dan negative space 30%+.",
  },
  {
    angle: "split",
    label: "Split Layout",
    desc: "Swiss Modular Split Ad Layout (60/40). Produk hero terpotong tajam dengan studio shadow di satu sisi, sementara sisi lain berisi blok warna editorial kontras tinggi dengan hierarki tipografi L1 Headline → L2 Benefit → L3 CTA pill yang sangat rapi.",
  },
  {
    angle: "story",
    label: "Story Format 9:16",
    desc: "Full-bleed Vertical 9:16 Ad Poster (IG Story / TikTok). Safe zone 15% atas & bawah terjaga. Hook headline bold di upper-third, visual produk hero + depth layering di center 60%, dan tombol/bar CTA kontras di lower-third.",
  },
  {
    angle: "banner",
    label: "Banner Horizontal",
    desc: "Widescreen 16:9 High-Impact Campaign Banner. Produk hero berpose dinamis di sisi kiri dengan pencahayaan terarah, area kanan menyajikan headline besar, sub-benefit ringkas, dan CTA aksen dengan ruang napas lega.",
  },
  {
    angle: "carousel",
    label: "Carousel Slide",
    desc: "Editorial 1:1 / 4:5 Hero Carousel Cover Slide. Satu hook pesan besar yang stop-scroll, integrasi visual produk + elemen grafis penunjuk arah swipe, tipografi majalah modern, dan sistem grid terstruktur.",
  },
  {
    angle: "promo",
    label: "Promo / Flash Sale",
    desc: "High-Conversion Asymmetric Bold Campaign Ad. Angka/penawaran promo atau campaign tagline besar sebagai L1 Anchor dengan tipografi ultra-bold, aksen warna kontras energetik, produk tetap tajam dominan, dan badge urgency premium (bukan desain pasar murah).",
  },
  {
    angle: "testimonial",
    label: "Testimonial / Review",
    desc: "Editorial Social Proof & Review Card Ad. Memadukan visual produk lifestyle yang tajam dengan quote card bersih bergaya majalah, 5-star rating motif elegan, dan nama/konteks pembeli yang membangun kepercayaan instan.",
  },
  {
    angle: "callout",
    label: "Feature Callout",
    desc: "Architectural Product Anatomy / USP Spec Poster. Produk ditampilkan sangat tajam di tengah dengan garis penunjuk tipis presisi (hairline callout pointers) menuju 3 titik keunggulan spesifik produk beserta label tipografi monospace/sans yang bersih.",
  },
];

// Distinct creative sub-directions used when repeating a single chosen layout N times
const VARIATION_DIRECTIONS = [
  "Variation Direction: High-Key Architectural Minimal — bright diffused daylight, crisp geometric plinth/surface, airy shadows, ultra-clean commercial elegance.",
  "Variation Direction: Warm Golden Editorial — low-angle warm sunlight (3800K-4200K), long sculptural shadows, tactile natural textures, rich emotional warmth.",
  "Variation Direction: Dramatic Sculpted Depth — directional side key light with crisp rim highlight separating silhouette from deep tonal backdrop, premium luxury contrast.",
  "Variation Direction: Dynamic Motion & Perspective — energetic low-angle or subtle diagonal perspective, implied movement in environment/styling, scroll-stopping kinetic feel.",
  "Variation Direction: Tactile Material & Organic Richness — layered natural surfaces (stone, wood, fabric, greenery or raw material cues), intimate shallow depth of field.",
  "Variation Direction: Contemporary Urban / Modern Context — sleek architectural concrete, glass reflections, modern metropolitan energy tailored to Indonesian urban buyers.",
  "Variation Direction: Soft Pastel / Tonal Harmony — monochromatic tonal color-blocking that harmonizes with the product's exact brand hue for refined visual cohesion.",
  "Variation Direction: Bold Pattern-Interrupt Contrast — unexpected complementary color accent in backdrop/prop to stop thumb-scrolling instantly in crowded social feeds.",
];

const PLATFORM_SPECS: Record<
  string,
  { aspectRatio: string; safeZone: string; guidance: string }
> = {
  instagram: {
    aspectRatio: "4:5 vertical portrait (1080x1350)",
    safeZone: "keep key product and typography inside central 80% safe frame with 10% margin on all sides",
    guidance:
      "visual-first, estetik, scroll-stopping di feed Instagram. Caption pakai hook kuat di 125 karakter pertama (above the fold), line breaks rapi, 2-3 emoji relevan (opsional), dan 6-8 hashtag campuran broad + niche.",
  },
  tiktok: {
    aspectRatio: "9:16 vertical full-screen (1080x1920)",
    safeZone: "keep product hero and text inside center 65% vertical zone, leaving clean breathing space at top 18% and bottom 18% for TikTok UI overlays",
    guidance:
      "enerjik, autentik, hook super cepat di kalimat pertama (<100 karakter above the fold), bahasa natural Gen Z / conversational Indonesia yang tidak cringe, CTA komentar/keranjang kuning/link bio, 4-6 hashtag TikTok.",
  },
  facebook: {
    aspectRatio: "4:5 portrait or 1:1 square (1080x1350 / 1080x1080)",
    safeZone: "keep product hero clear with 10% edge margins and rich contrasting backdrop distinct from white/blue Facebook UI",
    guidance:
      "informatif, benefit-driven, dan meyakinkan dengan struktur PAS yang jelas, detail value nyata, serta 2-4 hashtag relevan saja.",
  },
  general: {
    aspectRatio: "4:5 versatile portrait (1080x1350)",
    safeZone: "balanced central composition with generous 12% breathing margins adaptable across feed, marketplace, and ads",
    guidance:
      "serbaguna untuk multi-channel (Instagram, Facebook, WhatsApp, Marketplace), jelas, persuasif, dan langsung menonjolkan keunggulan produk.",
  },
};

// ─── Prompt Builder ─────────────────────────────────────────────────────────

function buildUserPrompt(
  platform: string,
  tone: string,
  imageMode: string,
  imageCount: number | "all",
  selectedLayout: string | undefined,
  visualStyle: string,
  hasLogo: boolean,
  toneGuide: Record<string, string>,
  styleGuide: Record<string, string>,
  additionalInfo?: string
): string {
  const allAngles = imageMode === "design" ? DESIGN_ANGLES : PHOTO_ANGLES;
  const platformSpec = PLATFORM_SPECS[platform] ?? PLATFORM_SPECS.general;

  let angles: { angle: string; label: string; desc: string; variationNote?: string }[] = allAngles;

  if (selectedLayout && selectedLayout !== "campur" && selectedLayout !== "semua") {
    const matched = allAngles.find((a) => a.angle === selectedLayout) || allAngles[0];
    const count = imageCount === "all" ? 8 : imageCount;
    angles = Array.from({ length: count }, (_, idx) => ({
      ...matched,
      label: count > 1 ? `${matched.label} #${idx + 1}` : matched.label,
      variationNote: VARIATION_DIRECTIONS[idx % VARIATION_DIRECTIONS.length],
    }));
  } else if (selectedLayout !== "semua" && imageCount !== "all") {
    angles = allAngles.slice(0, imageCount);
  }

  const anglesInstructions = angles
    .map((a, i) => {
      const extra = a.variationNote ? ` | ${a.variationNote}` : "";
      return `${i + 1}. angle "${a.angle}" (angleLabel: "${a.label}") — ${a.desc}${extra}`;
    })
    .join("\n");

  const promptEngineeringSpec =
    imageMode === "design"
      ? `SETIAP field "prompt" WAJIB berupa 1 paragraf bahasa Inggris yang padat & production-ready (140–200 kata) untuk AI Graphic Design / Ad Poster generator (Nano Banana Pro / Ideogram / Gemini Image). WAJIB mencakup semua layer ini secara menyatu:
  1) Format & Grid: sebutkan eksplisit aspect ratio (${platformSpec.aspectRatio}), safe zone (${platformSpec.safeZone}), dan arsitektur grid dari VHCT Design Blueprint.
  2) Product Fidelity Lock: deskripsikan produk persis seperti foto referensi (siluet, warna eksak, material, detail label/komponen) yang terintegrasi secara fotorealistik ke dalam poster dengan lighting & contact shadow yang menyatu.
  3) Typography & Quoted Text Rendering: tuliskan teks headline pendek (3–6 kata) dan CTA singkat di dalam tanda kutip ("...") yang relevan dengan produk${additionalInfo ? ` serta mengintegrasikan konteks user ("${additionalInfo}")` : ""}, lengkapi dengan gaya font spesifik (misal bold geometric sans-serif / editorial high-contrast serif), ukuran relatif, posisi zona (upper-third / left column / lower badge), dan warna teks berkontras tinggi.
  4) Graphic Craft & Color Palette: sebutkan exact hex color untuk background, accent, dan text, elemen grafis modern (hairline editorial rules, tonal blocks, subtle matte paper grain, clean pill CTA badge), negative space yang lega, mood visual sesuai style "${visualStyle}".
  5) Brand Logo: ${hasLogo ? "WAJIB sebutkan secara eksplisit penempatan logo brand dari gambar referensi kedua di zona aman (misal top-left atau top-right corner) dengan ukuran proporsional dan kontras jelas." : "sisakan ruang sudut bersih untuk branding opsional."}
  6) Positive-only phrasing: gunakan deskripsi positif penuh, tanpa kata negasi.`
      : `SETIAP field "prompt" WAJIB berupa 1 paragraf bahasa Inggris yang sinematik, presisi, & production-ready (130–185 kata) siap tempel langsung ke Nano Banana Pro / Gemini Image / Imagen / Midjourney. WAJIB menyatukan semua 8 layer DOP + AIDA-Visual ini secara mengalir (bukan bullet list):
  1) Reference Product Fidelity Lock: awali dengan deskripsi akurat produk dari foto yang di-upload (jenis produk, bentuk, warna eksak dengan nuansa spesifik, material/tekstur, detail label/jahitan/finishing) agar identitas produk terjaga 100%.
  2) Storytelling & Context: hadirkan skenario visual yang memicu emosi & konversi${additionalInfo ? `, menerjemahkan tema/info penjual ("${additionalInfo}") menjadi cerita visual, suasana, styling, dan props yang nyata` : ""}.
  3) Composition & Platform Spec: shot type, sudut kamera (eye-level / 45-degree / low-angle / overhead), Rule of Conversion Thirds / Z-pattern eye flow, aspect ratio eksplisit (${platformSpec.aspectRatio}), dan safe zone (${platformSpec.safeZone}).
  4) Camera & Optical Physics: kamera & lensa spesifik (misal Hasselblad X2D 80mm f/2.8, Sony A7R V 85mm f/5.6, Canon R5 100mm macro f/4, atau handheld iPhone 16 Pro 24mm untuk UGC), kedalaman ruang (bokeh/sharpness), dan fokus tajam pada produk.
  5) Lighting Geometry: sumber cahaya, arah (side key, backlit rim, soft overhead), suhu warna Kelvin (misal 4000K warm golden hour / 5600K soft diffused studio), kualitas bayangan & specular highlight.
  6) Tactile Environment & Strategic Props: permukaan & latar nyata yang memperkuat positioning dan style "${visualStyle}".
  7) Micro-Texture & Photorealism: detail serat bahan, permukaan natural, cahaya memantul alami, realisme kulit alami bila ada model/tangan — murni positive phrasing tanpa kata negasi.
  8) Color Grade & Finish: color science / film look yang selaras dengan emosi target sambil menjaga akurasi warna produk 100%${hasLogo ? ", plus penempatan halus logo brand referensi di pojok aman atau elemen visual yang menyatu" : ""}.`;

  const anglesSchema = angles
    .map(
      (a) => `        {
          "angle": "${a.angle}",
          "angleLabel": "${a.label}",
          "prompt": "<130-200 word production-ready English prompt tailored specifically to '${a.label}' following all layers above>",
          "directorNote": "<1-2 kalimat actionable Bahasa Indonesia: rekomendasi rasio/penggunaan di funnel iklan & tips eksekusi terbaik untuk variasi ini>"
        }`
    )
    .join(",\n");

  const designBlueprintSchema =
    imageMode === "design"
      ? `      "designBlueprint": {
        "gridType": "nama grid spesifik dari VHCT Model + pembagian rasio ruang (contoh: Swiss Modular Split 60/40 — 4:5 Portrait)",
        "colorPalette": "tone palette + exact hex per role: Background (#HEX), Hero (warna akurat produk), Accent (#HEX), Text (#HEX), Support (#HEX)",
        "typography": "font pairing maksimal 2 typeface: Display font + weight, Body font + weight, serta skala ukuran (Headline / Sub / CTA)",
        "hierarchy": "L1 Anchor (elemen + posisi) → L2 Context (elemen + posisi) → L3 Action (elemen + posisi)",
        "composition": "deskripsi komposisi, persentase negative space, platform safe zones, dan integrasi produk-background"
      },`
      : "";

  const modeInstruction =
    imageMode === "design"
      ? `- AKTIFKAN Skill 2B (Graphic Design Composer / VHCT Model) untuk mengisi "designBlueprint" secara lengkap dan presisi, lalu turunkan langsung menjadi prompt desain poster di "visualPrompts".`
      : `- SKIP Skill 2B (jangan isi designBlueprint), fokus penuh pada Skill 3 (Ads Image Prompt Engineer — AIDA-Visual + 8 DOP Layers) untuk fotografi iklan fotorealistik berkualitas komersial.`;

  return `Lakukan analisis visual mendalam terhadap foto produk terlampir dan hasilkan paket materi iklan kualitas agensi melalui pipeline AdPrompt.

PARAMETER CAMPAIGN:
- Platform target: ${platform}
  • Aspect ratio & safe zone: ${platformSpec.aspectRatio}; ${platformSpec.safeZone}
  • Panduan copy platform: ${platformSpec.guidance}
- Gaya / Tone copy: ${tone} — ${toneGuide[tone]}
- Mode output visual: ${imageMode === "design" ? "DESAIN GRAFIS (Poster / Ad Graphic dengan layout, tipografi, grid VHCT)" : "FOTO REALISTIS (Commercial / Editorial / UGC Photography)"}
- Style visual utama: ${visualStyle} — ${styleGuide[visualStyle]}
- Logo brand referensi: ${hasLogo ? "TERLAMPIR (gambar kedua) — WAJIB diintegrasikan di setiap visual prompt" : "Tidak dilampirkan"}
- Jumlah variasi prompt: ${angles.length} variasi (semuanya harus punya skenario, komposisi, dan pencahayaan yang berbeda nyata)
${additionalInfo ? `- Info tambahan / tema campaign dari penjual (PRIORITAS TINGGI): "${additionalInfo}"` : ""}

ATURAN EKSEKUSI PIPELINE:
- Analisis produk berdasarkan detail NYATA yang terlihat di gambar (VIBES Model Skill 1) — sebutkan bentuk, material, detail warna akurat, dan segmen positioning.
- Pastikan "analysis.colors" selalu memakai format "Nama Warna (#HEX)" (3–4 warna dominan produk & rekomendasi brand).
${modeInstruction}
- Terapkan style "${visualStyle}" secara konsisten namun bervariasi kreatif di SEMUA prompt.
- Ikuti spesifikasi penulisan prompt berikut secara ketat:
${promptEngineeringSpec}
- Untuk Copy Iklan (Skill 4): gunakan 4U formula untuk Headline (tajam, spesifik, maks 10 kata), PAS framework untuk Body Copy (dengan line break natural, konkret, tanpa kata klise AI), 1 CTA spesifik sesuai ${platform}, dan 6–8 hashtag berjenjang (broad + medium + niche Indonesia).

DAFTAR ${angles.length} VARIASI WAJIB untuk visualPrompts:
${anglesInstructions}

Kembalikan HANYA JSON valid dengan struktur persis berikut (tanpa markdown fence, tanpa teks lain):
{
  "analysis": {
    "productName": "nama produk yang spesifik & akurat berdasarkan visual",
    "productCategory": "kategori & sub-kategori produk spesifik",
    "description": "2-3 kalimat ringkas namun tajam berdasarkan VIBES Model (material, finishing, positioning, dan visual hook terkuat)",
    "targetAudience": "persona spesifik (usia, profesi/keseharian, pain point utama, dan desire)",
    "keyFeatures": ["USP visual/fungsional 1", "USP 2", "USP 3", "USP 4"],
    "mood": "2-3 kata mood/brand personality utama",
    "colors": ["Nama Warna 1 (#HEX)", "Nama Warna 2 (#HEX)", "Nama Warna 3 (#HEX)"]
  },
  "results": [
    {
      ${designBlueprintSchema}
      "visualPrompts": [
${anglesSchema}
      ],
      "adCopyHeadline": "headline iklan tajam maks 10 kata — 4U formula, tanpa klise",
      "adCopyBody": "body copy PAS framework dalam bahasa Indonesia natural dengan line breaks rapi (3-5 kalimat kuat yang konkret & relatable sesuai tone ${tone})",
      "adCopyCta": "1 CTA spesifik dan mudah dilakukan sesuai platform ${platform}",
      "hashtags": ["#hashtag1", "#hashtag2", "#hashtag3", "#hashtag4", "#hashtag5", "#hashtag6"],
      "platform": "${platform}"
    }
  ]
}`;
}

function parseJsonResponse(text: string): GenerateResponse {
  try {
    return JSON.parse(text.trim());
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Format respons AI tidak valid.");
    return JSON.parse(match[0]);
  }
}

const GOOGLE_MODELS = [
  "gemini-3-flash-preview",
  "gemini-2.5-flash",
  "gemini-3.1-flash-lite-preview",
] as const;

async function runGoogle(
  apiKey: string,
  imageBase64: string,
  imageMimeType: string,
  userPrompt: string,
  logoBase64?: string,
  logoMimeType?: string
): Promise<GenerateResponse> {
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { apiVersion: "v1beta" },
  });

  const parts: Part[] = [
    { text: `${SYSTEM_PROMPT}\n\n${userPrompt}` },
    { inlineData: { data: imageBase64, mimeType: imageMimeType } },
  ];

  if (logoBase64 && logoMimeType) {
    parts.push({ text: "Berikut adalah gambar kedua — logo brand resmi sebagai referensi penempatan logo:" });
    parts.push({ inlineData: { data: logoBase64, mimeType: logoMimeType } });
  }

  let lastError: unknown;
  for (const modelName of GOOGLE_MODELS) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        config: {
          responseMimeType: "application/json",
          temperature: 0.75,
        },
        contents: [{ role: "user", parts }],
      });
      const text = response.text;
      if (!text) throw new Error("Tidak ada respons teks dari Gemini.");
      return parseJsonResponse(text);
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : "";
      if (!msg.includes("404") && !msg.toLowerCase().includes("not found")) throw err;
    }
  }
  throw lastError;
}

export async function POST(req: NextRequest) {
  try {
    const body: GenerateRequest = await req.json();
    const {
      imageBase64,
      imageMimeType,
      logoBase64,
      logoMimeType,
      platform,
      tone,
      imageMode = "photo",
      imageCount = 3,
      selectedLayout,
      visualStyle = "lifestyle",
      additionalInfo,
      googleKey,
    } = body;

    if (!imageBase64 || !imageMimeType) {
      return NextResponse.json({ error: "Foto produk diperlukan." }, { status: 400 });
    }

    const toneGuide: Record<string, string> = {
      profesional: "tegas, kredibel, terstruktur, berwibawa namun tetap approachable (sapaan Anda/kamu profesional)",
      casual: "hangat, santai, conversational seperti rekomendasi teman terpercaya (sapaan kamu/aku)",
      lucu: "witty, playful, punchy dengan twist humor ringan yang cerdas dan tidak garing",
      mewah: "elegan, tenang, confident, berkelas, menonjolkan craftsmanship & eksklusivitas tanpa terkesan jualan keras",
      muda: "energik, cepat, relatable dengan kultur urban Gen Z Indonesia (campur English ringan natural seperti vibe/outfit/worth it tanpa berlebihan)",
    };

    const styleGuide: Record<string, string> = {
      minimalis: "ultra-clean architectural minimalism, generous negative space (35%+), muted monochrome/neutral tones, sculptural soft shadows, zero visual noise",
      editorial: "high-fashion magazine editorial, curated luxury art direction, refined tonal contrast, sophisticated surfaces (travertine, linen, brushed metal), polished storytelling",
      lifestyle: "warm sunlit editorial lifestyle, golden-hour natural window light, believable aspirational Indonesian urban/home setting, lived-in elegance and human warmth",
      bold: "high-impact graphic contrast, vibrant saturated color accents, punchy directional lighting, confident dynamic angles, thumb-stopping commercial energy",
      playful: "energetic pop-color palette, upbeat lighting, tactile colorful props, youthful dynamic framing, crisp modern joyfulness",
      moody: "cinematic low-key chiaroscuro lighting, rich deep shadows, dramatic rim light edge separation, atmospheric luxury depth and mystery",
    };

    let safeImageCount: number | "all" = "all";
    if (imageCount !== "all") {
      safeImageCount = Math.min(Math.max(Number(imageCount) || 3, 1), 8);
    }

    const userPrompt = buildUserPrompt(
      platform,
      tone,
      imageMode,
      safeImageCount,
      selectedLayout,
      visualStyle,
      Boolean(logoBase64 && logoMimeType),
      toneGuide,
      styleGuide,
      additionalInfo
    );

    const key = googleKey?.trim() || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";
    if (!key) {
      return NextResponse.json(
        { error: "Google Gemini API key diperlukan. Set key melalui tombol 'Atur API Key' di navbar." },
        { status: 401 }
      );
    }

    const parsed = await runGoogle(key, imageBase64, imageMimeType, userPrompt, logoBase64, logoMimeType);

    return NextResponse.json(parsed);
  } catch (err) {
    console.error("Analyze API error:", err);

    const rawMsg = err instanceof Error ? err.message : "Terjadi kesalahan server.";
    let msg = rawMsg;
    try {
      const parsedErr = JSON.parse(rawMsg);
      if (parsedErr?.error?.message) {
        msg = parsedErr.error.message;
      }
    } catch {
      // Keep raw message if not JSON
    }

    if (msg.includes("API_KEY_INVALID") || msg.includes("API key")) {
      return NextResponse.json(
        { error: "Google Gemini API key tidak valid. Periksa kembali key kamu." },
        { status: 401 }
      );
    }
    if (msg.includes("429") || msg.toLowerCase().includes("quota") || msg.toLowerCase().includes("rate")) {
      return NextResponse.json(
        { error: "Kuota atau batas permintaan Gemini tercapai. Tunggu sebentar lalu coba lagi." },
        { status: 429 }
      );
    }

    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
