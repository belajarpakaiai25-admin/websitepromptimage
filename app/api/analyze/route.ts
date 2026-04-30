import { readFileSync } from "fs";
import { join } from "path";
import Anthropic from "@anthropic-ai/sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import type { GenerateRequest, GenerateResponse } from "@/lib/types";

// Load all skill files at module init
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
    return files.map((f) => readFileSync(join(dir, f), "utf-8")).join("\n\n");
  } catch (e) {
    console.error("Failed to load skill files:", e);
    return "";
  }
}

const SKILLS_CONTENT = loadSkills();

const SYSTEM_PROMPT = `Kamu adalah AI spesialis iklan digital untuk UMKM Indonesia dalam pipeline AdPrompt.

PENTING: Kamu WAJIB menggunakan skill berikut sebagai panduan utama dalam setiap analisis dan pembuatan materi iklan.

===== SKILL PIPELINE ADPROMPT =====

${SKILLS_CONTENT}

===== AKHIR SKILL PIPELINE =====

RINGKASAN CARA KERJA:
1. Skill 1 (Product Visual Analyzer) — VIBES Model untuk baca foto produk secara strategis
2. Skill 2 (Ads Brief Strategist) — SCOPE Model untuk tentukan arah campaign & persona
3. Skill 2B (Graphic Design Composer) — VHCT Model untuk Design Blueprint (HANYA jika mode "design")
4. Skill 3 (Ads Image Prompt Engineer) — AIDA-Visual + DOP Layer untuk visual prompt Nano Banana
5. Skill 4 (Ads Copywriter) — PAS+CTA framework sesuai platform & audiens
6. Skill 5 (Platform Format Optimizer) — validasi output sesuai spec teknis platform

Selalu respond dalam format JSON yang valid sesuai schema yang diminta.`;

// ─── Angle Definitions ──────────────────────────────────────────────────────

const PHOTO_ANGLES = [
  {
    angle: "hero",
    label: "📸 Hero Shot",
    desc: "Produk sebagai bintang utama. Clean background atau gradient. Studio lighting 5600K, minimal shadow. Label/kemasan jelas, warna akurat. Archetype: Hero Product. Optimal untuk thumbnail marketplace dan awareness ads.",
  },
  {
    angle: "lifestyle",
    label: "🌅 Lifestyle / Aspirational",
    desc: "Produk dalam konteks kehidupan nyata target audiens. Golden hour 4000K atau natural window light. Environment aspirasional tapi believable, props relevan. Archetype: Lifestyle Integration. Cocok untuk feed Instagram dan konversi.",
  },
  {
    angle: "ugc",
    label: "🤳 UGC / Social Proof",
    desc: "Autentik seperti konten organik creator. Shot on smartphone aesthetic, natural lighting, tangan nyata memegang produk, setting sehari-hari relatable. Archetype: Social Proof. Cocok untuk TikTok dan retargeting.",
  },
  {
    angle: "flatlay",
    label: "🪴 Flat Lay / Overhead",
    desc: "Bird's eye view dari atas. Produk + props tersusun rapi di permukaan (kayu, marmer, linen). Abundance cues, bahan baku tersebar. Cocok untuk F&B, skincare, produk lifestyle.",
  },
  {
    angle: "detail",
    label: "🔍 Detail / Close-up",
    desc: "Macro close-up sangat dekat ke tekstur dan detail produk. Tack sharp focus, reveal kualitas material dan permukaan, label detail. Archetype: Desire Trigger. Cocok untuk iklan konversi.",
  },
  {
    angle: "occasion",
    label: "🎉 Occasion / Seasonal",
    desc: "Produk dalam setting momen spesial: hadiah, perayaan, kebersamaan, atau seasonal context. Archetype: Celebration/Gifting. Cocok untuk gifting campaign dan seasonal ads.",
  },
  {
    angle: "model",
    label: "🧍 Model / Human Interaction",
    desc: "Menampilkan model yang sedang memakai atau mengonsumsi produk. Fokus pada interaksi manusia dengan produk untuk menambah scale dan relatability.",
  },
  {
    angle: "ingredients",
    label: "🌿 Ingredients / Raw Materials",
    desc: "Produk dikelilingi oleh bahan baku utamanya untuk menonjolkan keaslian dan natural origin. Sangat cocok untuk F&B atau skincare natural.",
  },
];

const DESIGN_ANGLES = [
  {
    angle: "hero_comp",
    label: "🎯 Hero Composition",
    desc: "Produk centered dominan, clean background sesuai palette, headline overlay jelas, CTA visible. Grid: Center Stage. Cocok untuk awareness ads dan main feed post.",
  },
  {
    angle: "split",
    label: "📐 Split Layout",
    desc: "Produk di sisi kiri (60%), copy dan CTA terstruktur di sisi kanan (40%). Typography hierarchy jelas. Grid: Split Composition. Cocok untuk Meta Feed dan promo.",
  },
  {
    angle: "story",
    label: "📱 Story Format 9:16",
    desc: "Layout vertikal: hook headline di atas (20%), visual produk/lifestyle di tengah (60%), CTA bold di bawah (20%). Grid: Top-Bottom. Cocok untuk IG Story dan TikTok.",
  },
  {
    angle: "banner",
    label: "🖼️ Banner Horizontal",
    desc: "Landscape 16:9. Produk di kiri, benefit dan CTA di kanan. Area kanan dikosongkan untuk overlay teks marketplace. Cocok untuk Shopee/Tokped banner.",
  },
  {
    angle: "carousel",
    label: "🎠 Carousel Slide",
    desc: "Square 1:1 slide carousel. Fokus satu pesan/benefit per slide, typography prominent. Grid: Center atau Rule of Thirds. Cocok untuk campaign edukatif.",
  },
  {
    angle: "promo",
    label: "🔥 Promo / Flash Sale",
    desc: "Angka diskon/harga sangat besar sebagai L1 Anchor. Badge urgency (limited, hari ini). Grid: Asymmetric Bold, warna energetik kontras tinggi. Cocok untuk Harbolnas dan flash sale.",
  },
  {
    angle: "testimonial",
    label: "⭐ Testimonial / Review",
    desc: "Layout yang menonjolkan kutipan review bintang 5 dari pelanggan. Ada area untuk foto user/produk dan quote teks yang besar. Grid: Split atau Center.",
  },
  {
    angle: "callout",
    label: "🎯 Feature Callout",
    desc: "Layout dengan garis penunjuk ke bagian-bagian produk yang menjelaskan keunggulannya (USP). Fokus edukasi teknis atau fitur spesifik.",
  },
];

// ─── Prompt Builder ─────────────────────────────────────────────────────────

function buildUserPrompt(
  platform: string,
  tone: string,
  imageMode: string,
  imageCount: number | "all",
  selectedLayout: string | undefined,
  visualStyle: string,
  toneGuide: Record<string, string>,
  platformGuide: Record<string, string>,
  styleGuide: Record<string, string>,
  additionalInfo?: string
): string {
  let allAngles = imageMode === "design" ? DESIGN_ANGLES : PHOTO_ANGLES;
  let angles = allAngles;

  if (selectedLayout && selectedLayout !== "campur" && selectedLayout !== "semua") {
    // If user selected a specific layout, we repeat that layout `imageCount` times
    const matched = allAngles.find((a) => a.angle === selectedLayout) || allAngles[0];
    const count = imageCount === "all" ? 8 : imageCount;
    angles = Array(count).fill(matched);
  } else {
    // If mixed or all
    if (imageCount !== "all") {
      angles = allAngles.slice(0, imageCount);
    }
  }

  const anglesInstructions = angles
    .map((a, i) => `${i + 1}. angle "${a.angle}" (angleLabel: "${a.label}") — ${a.desc}`)
    .join("\n");

  const promptType =
    imageMode === "design"
      ? "prompt desain grafis dalam bahasa Inggris — gunakan VHCT Model Skill 2B: deskripsikan layout yang PROFESIONAL, HIGH-END, dan COMPLEX (bukan sekadar simpel), grid, elemen yang ada (produk, headline, CTA, props), posisi elemen, warna background dan accent, tipografi, serta penempatan logo brand secara eksplisit, dan mood visual"
      : "prompt Nano Banana dalam bahasa Inggris — gunakan AIDA-Visual framework Skill 3 dengan semua DOP layer (SUBJECT + COMPOSITION + CAMERA + LIGHTING + ENVIRONMENT + TEXTURE + COLOR GRADE + CONVERSION BOOSTERS)";

  const anglesSchema = angles
    .map(
      (a) => `        {
          "angle": "${a.angle}",
          "angleLabel": "${a.label}",
          "prompt": "${promptType}. Angle: ${a.label}",
          "directorNote": "tip singkat 1-2 kalimat penggunaan terbaik prompt ini"
        }`
    )
    .join(",\n");

  const designBlueprintSchema =
    imageMode === "design"
      ? `      "designBlueprint": {
        "gridType": "nama grid dari VHCT Model (Center Stage / Split / Top-Bottom / Rule of Thirds / Asymmetric Bold)",
        "colorPalette": "tone palette + hex warna per role: background, hero/produk, accent, text, support",
        "typography": "font pairing: display font + body font + sizing scale (headline px, body px, CTA px)",
        "hierarchy": "L1 anchor (elemen+posisi) → L2 context (elemen+posisi) → L3 action (elemen+posisi)",
        "composition": "deskripsi komposisi, negative space %, safe zones, dan breathing room"
      },`
      : "";

  const modeInstruction =
    imageMode === "design"
      ? `- AKTIFKAN Skill 2B (Graphic Design Composer) — gunakan VHCT Model untuk Design Blueprint SEBELUM generate prompt gambar
- Design Blueprint WAJIB diisi dalam field "designBlueprint"
- Prompt gambar dalam visualPrompts adalah instruksi komposisi desain grafis (bukan foto realistis)`
      : `- SKIP Skill 2B, langsung ke Skill 3 (Image Prompt Engineer) untuk foto realistis
- Gunakan AIDA-Visual + DOP Layer dari Skill 3 — semua layer wajib ada`;

  return `Analisis foto produk ini menggunakan pipeline AdPrompt.

Platform target: ${platform} — ${platformGuide[platform]}
Gaya/Tone: ${tone} — ${toneGuide[tone]}
Mode gambar: ${imageMode === "design" ? "Gambar Desain (grafis, layout, typography, profesional & high-end)" : "Gambar Biasa (foto realistis, Nano Banana AI)"}
Style visual: ${visualStyle} — ${styleGuide[visualStyle]}
Jumlah variasi: ${angles.length} prompt
${additionalInfo ? `Info tambahan dari penjual: ${additionalInfo}` : ""}

INSTRUKSI PIPELINE:
- Gunakan VIBES Model (Skill 1) untuk analisis visual yang mendalam
- PASTIKAN HASIL DESAIN/GAMBAR TERLIHAT PROFESIONAL, ESTETIK, DAN PREMIUM (bukan sekadar simpel).
- JIKA GAMBAR LOGO DIBERIKAN SEBAGAI REFERENSI, pastikan prompt gambar secara eksplisit mencantumkan instruksi untuk menempatkan logo brand pada desain/gambar.
${modeInstruction}
- Gunakan PAS+CTA framework (Skill 4) untuk copy iklan yang convert
- Sesuaikan dengan platform spec (Skill 5) untuk platform ${platform}
- Style "${visualStyle}" harus tercermin di SEMUA prompt yang dihasilkan
- Untuk hashtags: ikuti strategi hashtag tier (mega/large/medium/niche) dari Skill 4

${angles.length} ANGLE/VARIASI WAJIB untuk visualPrompts:
${anglesInstructions}

Respond HANYA dengan JSON berikut (tanpa markdown, tanpa penjelasan tambahan):
{
  "analysis": {
    "productName": "nama produk",
    "productCategory": "kategori produk spesifik",
    "description": "deskripsi produk berdasarkan VIBES Model Skill 1",
    "targetAudience": "persona target — spesifik (usia, situasi, pain point)",
    "keyFeatures": ["USP 1", "USP 2", "USP 3"],
    "mood": "mood/nuansa visual berdasarkan Brand Personality Skill 1",
    "colors": ["warna dominan 1", "warna dominan 2", "warna dominan 3"]
  },
  "results": [
    {
      ${designBlueprintSchema}
      "visualPrompts": [
${anglesSchema}
      ],
      "adCopyHeadline": "headline iklan max 10 kata — 4U formula Skill 4",
      "adCopyBody": "body copy 2-3 kalimat PAS framework Skill 4",
      "adCopyCta": "CTA spesifik sesuai platform ${platform} dari Skill 4",
      "hashtags": ["#hashtag1", "#hashtag2", "#hashtag3"],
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

async function runAnthropic(
  apiKey: string,
  imageBase64: string,
  imageMimeType: string,
  userPrompt: string,
  logoBase64?: string,
  logoMimeType?: string
): Promise<GenerateResponse> {
  const client = new Anthropic({ apiKey });
  
  const content: any[] = [
    {
      type: "image",
      source: {
        type: "base64",
        media_type: imageMimeType,
        data: imageBase64,
      },
    },
  ];

  if (logoBase64 && logoMimeType) {
    content.push({
      type: "text",
      text: "Berikut adalah logo brand sebagai referensi:",
    });
    content.push({
      type: "image",
      source: {
        type: "base64",
        media_type: logoMimeType,
        data: logoBase64,
      },
    });
  }

  content.push({ type: "text", text: userPrompt });

  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: [
      {
        type: "text",
        text: SYSTEM_PROMPT,
        // @ts-ignore
        cache_control: { type: "ephemeral" },
      },
    ],
    messages: [
      {
        role: "user",
        content: content,
      },
    ],
  });

  const textBlock = response.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") throw new Error("Tidak ada respons teks dari AI.");
  return parseJsonResponse(textBlock.text);
}

const GOOGLE_MODELS = ["gemini-3-flash-preview", "gemini-3.1-flash-lite-preview"] as const;

async function runGoogle(
  apiKey: string,
  imageBase64: string,
  imageMimeType: string,
  userPrompt: string,
  logoBase64?: string,
  logoMimeType?: string
): Promise<GenerateResponse> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const contents: any[] = [
    { text: `${SYSTEM_PROMPT}\n\n${userPrompt}` },
    { inlineData: { data: imageBase64, mimeType: imageMimeType } },
  ];

  if (logoBase64 && logoMimeType) {
    contents.push({ text: "Berikut adalah logo brand sebagai referensi:" });
    contents.push({ inlineData: { data: logoBase64, mimeType: logoMimeType } });
  }

  let lastError: unknown;
  for (const modelName of GOOGLE_MODELS) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(contents);
      return parseJsonResponse(result.response.text());
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : "";
      if (!msg.includes("404") && !msg.includes("not found")) throw err;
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
      provider = "anthropic",
      anthropicKey,
      googleKey,
    } = body;

    if (!imageBase64 || !imageMimeType) {
      return NextResponse.json({ error: "Foto produk diperlukan." }, { status: 400 });
    }

    const toneGuide: Record<string, string> = {
      profesional: "formal, kredibel, dan terpercaya",
      casual: "santai, ramah, dan mudah dipahami",
      lucu: "humoris, playful, dan menghibur",
      mewah: "eksklusif, premium, dan berkelas",
      muda: "energik, kekinian, dan relevan dengan Gen Z",
    };

    const platformGuide: Record<string, string> = {
      instagram: "visual-first, estetik, gunakan line breaks dan emoji yang relevan",
      tiktok: "catchy, trendy, gunakan bahasa Gen Z dan slang populer",
      facebook: "lebih panjang, informatif, dan detail",
      general: "universal, bisa dipakai di semua platform",
    };

    const styleGuide: Record<string, string> = {
      minimalis: "bersih, simpel, banyak negative space, warna terbatas, elemen tidak berlebihan",
      editorial: "premium, artistik, high-end look, tipografi elegan, curated dan polished",
      lifestyle: "hangat, relatable, natural light, everyday moment, authentic feel",
      bold: "warna kontras kuat, energetik, eye-catching, typography besar dan impactful",
      playful: "colorful, fun, quirky, youthful energy, pop dan ceria",
      moody: "low key, dramatic lighting, cinematic atmosphere, gelap dan misterius",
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
      toneGuide,
      platformGuide,
      styleGuide,
      additionalInfo
    );

    let parsed: GenerateResponse;

    if (provider === "google") {
      const key = googleKey?.trim() || process.env.GOOGLE_API_KEY || "";
      if (!key) {
        return NextResponse.json(
          { error: "Google API key diperlukan. Set key melalui tombol 'API Key' di navbar." },
          { status: 401 }
        );
      }
      parsed = await runGoogle(key, imageBase64, imageMimeType, userPrompt, logoBase64, logoMimeType);
    } else {
      const key = anthropicKey?.trim() || process.env.ANTHROPIC_API_KEY || "";
      if (!key) {
        return NextResponse.json(
          { error: "Anthropic API key diperlukan. Set key melalui tombol 'API Key' di navbar." },
          { status: 401 }
        );
      }
      parsed = await runAnthropic(key, imageBase64, imageMimeType, userPrompt, logoBase64, logoMimeType);
    }

    return NextResponse.json(parsed);
  } catch (err) {
    console.error("Analyze API error:", err);

    if (err instanceof Anthropic.AuthenticationError) {
      return NextResponse.json(
        { error: "Anthropic API key tidak valid. Periksa kembali key kamu." },
        { status: 401 }
      );
    }
    if (err instanceof Anthropic.RateLimitError) {
      return NextResponse.json(
        { error: "Terlalu banyak permintaan. Tunggu sebentar lalu coba lagi." },
        { status: 429 }
      );
    }
    if (err instanceof Anthropic.BadRequestError) {
      return NextResponse.json(
        { error: "Format gambar tidak didukung atau terlalu besar." },
        { status: 400 }
      );
    }

    const msg = err instanceof Error ? err.message : "Terjadi kesalahan server.";
    if (msg.includes("API_KEY_INVALID") || msg.includes("API key")) {
      return NextResponse.json(
        { error: "Google API key tidak valid. Periksa kembali key kamu." },
        { status: 401 }
      );
    }

    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
