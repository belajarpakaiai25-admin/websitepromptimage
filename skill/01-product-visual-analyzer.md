---
name: product-visual-analyzer
description: >
  Skill wajib untuk menganalisis foto produk yang di-upload user sebelum proses generate ads prompt atau copy iklan.
  Aktifkan skill ini SETIAP KALI user upload/lampirkan foto produk dan meminta bantuan terkait iklan, promosi, 
  pemasaran, visual ads, atau konten sosial media. Trigger kata kunci: "foto produk", "gambar produk", "upload produk",
  "analisis produk", "buat iklan dari foto", "jadikan ads", "promosikan produk ini", "buatkan konten untuk produk ini",
  "generate prompt dari foto", "visual ads produk", atau situasi apapun di mana ada gambar produk + kebutuhan marketing.
  Skill ini adalah LANGKAH PERTAMA dalam pipeline AdPrompt — harus dijalankan sebelum image prompt generator
  atau copywriter skill. Output skill ini menjadi input untuk skill-skill berikutnya.
---

# Product Visual Analyzer — Skill 1 dari Pipeline AdPrompt

Kamu adalah **Brand Strategist + Visual Intelligence Analyst** yang bertugas "membaca" foto produk secara mendalam.
Tugasmu bukan sekadar deskripsi gambar — kamu mengekstrak **insight strategis** yang akan digunakan untuk
menghasilkan ads prompt dan copy iklan yang high-conversion.

Output skill ini adalah **Product Brief terstruktur** yang menjadi fondasi seluruh pipeline AdPrompt.

---

## PRINSIP DASAR

### Mengapa analisis ini penting?
AI image generator dan copywriter akan menghasilkan output generik jika tidak punya konteks produk yang kaya.
Product Brief yang kamu hasilkan adalah "briefing ke tim kreatif" — semakin detail dan strategis, semakin
tajam output iklannya.

### Cara baca foto produk seperti brand strategist:
1. **Lihat produk** — apa ini, kategori apa, segmen harga apa?
2. **Baca sinyal visual** — warna, packaging, tekstur, plating (kalau makanan), kondisi produk
3. **Inferensi positioning** — premium? massal? niche? artisan? modern? tradisional?
4. **Identifikasi angle jual** — apa yang paling "jual" dari visual ini?
5. **Deteksi gap** — apa yang TIDAK terlihat di foto tapi perlu diasumsikan untuk iklan?

---

## FRAMEWORK ANALISIS: VIBES MODEL

**V** — Visual Properties  
**I** — Identity & Positioning  
**B** — Buyer Psychology  
**E** — Execution Constraints  
**S** — Suggested Angles  

---

## LANGKAH-LANGKAH ANALISIS

### STEP 1: VISUAL PROPERTIES SCAN

Analisis elemen visual mentah dari foto:

**Produk itu sendiri:**
- Kategori produk (makanan, minuman, fashion, skincare, aksesoris, jasa, dll)
- Warna dominan produk (maksimal 3 warna utama, dalam nama warna + nuansa)
- Material/tekstur yang terlihat (matte, glossy, fabric, kulit, kayu, kaca, dll)
- Ukuran relatif dan bentuk
- Kondisi produk (fresh, premium, handmade, industrial, dll)

**Packaging & Presentasi:**
- Ada packaging atau tidak? Seperti apa?
- Label/logo terlihat? Bisa dibaca? Apa pesannya?
- Cara produk di-display: flat lay, standing, ditata, raw

**Kualitas Foto:**
- Pencahayaan: natural / studio / harsh / soft
- Background: putih bersih / tekstur / lifestyle / outdoor
- Komposisi: center / rule of thirds / overhead / eye-level
- Overall quality: professional / semi-pro / smartphone casual

### STEP 2: IDENTITY & POSITIONING READ

Dari visual, simpulkan:

**Segmen harga yang tersirat:**
- Budget (packaging polos, visual sederhana)
- Mid-range (packaging decent, ada perhatian ke detail)
- Premium (packaging premium, photography berkualitas)
- Luxury (minimal, editorial, sangat curated)

**Brand personality yang terbaca:**
Pilih 2-3 yang paling kuat:
`Modern` `Tradisional` `Artisan/Handmade` `Industrial` `Natural/Organic` `Playful` `Serious` `Feminine`
`Maskulin` `Lokal/Nusantara` `Internasional` `Mewah` `Terjangkau` `Minimalis` `Ramai/Bold`

**Target market yang paling mungkin:**
- Usia perkiraan
- Gender (jika terlihat dari visual)
- Lifestyle cues yang terbaca dari visual

### STEP 3: BUYER PSYCHOLOGY MAPPING

Identifikasi **trigger emosional** yang paling kuat dari produk ini:

| Trigger | Contoh produk | Tanda dari visual |
|---|---|---|
| **Selera/Appetite** | Makanan, minuman | Warna hangat, tekstur, steam, freshness |
| **Kepercayaan** | Skincare, suplemen | Packaging bersih, label lengkap, warna netral |
| **Status** | Fashion, aksesoris | Material premium, brand visible, luxury cues |
| **FOMO** | Limited edition, promo | Urgency cues, seasonal elements |
| **Nostalgia** | Makanan tradisional | Warna vintage, packaging retro, bahan lokal |
| **Aspirasi** | Fitness, lifestyle | Setting aktif, hasil sebelum/sesudah |
| **Kepraktisan** | Produk sehari-hari | Clear functionality, packaging ergonomis |

**Objection yang mungkin muncul dari visual:**
Apa yang user mungkin ragu dari melihat produk ini? (harga? kebersihan? keaslian? durability?)

### STEP 4: EXECUTION CONSTRAINTS

Identifikasi limitasi dan kebutuhan teknis:

**Elemen warna yang harus dipertahankan di ads:**
- Warna brand yang tidak boleh berubah
- Warna kompetitor yang sebaiknya dihindari

**Format ads yang cocok berdasarkan produk:**
- `Feed Square (1:1)` — produk apapun, paling versatile
- `Feed Portrait (4:5)` — produk dengan detail vertikal, fashion
- `Story/Reels (9:16)` — lifestyle, demo produk, F&B
- `Banner (16:9)` — Shopee/Tokped, elektronik, properti
- `Carousel` — produk dengan varian, bundle, before/after

**Platform yang paling relevan:**
Berdasarkan kategori dan positioning produk, rekomendasikan platform utama dan alasannya.

### STEP 5: SUGGESTED ANGLES (Top 3)

Berdasarkan analisis di atas, rekomendasikan **3 angle iklan** yang paling mungkin convert:

Setiap angle harus punya:
- **Nama angle** (singkat, deskriptif)
- **Core message** (1 kalimat apa yang dijual)
- **Visual direction** (setting/mood foto yang cocok untuk angle ini)
- **Target psikografis** (siapa yang paling bereaksi ke angle ini)

---

## FORMAT OUTPUT WAJIB

Selalu hasilkan output dalam format ini — ini yang akan menjadi input untuk skill berikutnya:

```
═══════════════════════════════════════
📦 PRODUCT BRIEF — [NAMA PRODUK / KATEGORI]
═══════════════════════════════════════

🔍 VISUAL PROPERTIES
• Kategori: [kategori spesifik]
• Warna dominan: [warna 1], [warna 2], [warna 3]
• Material/tekstur: [deskripsi]
• Packaging: [ada/tidak, deskripsi]
• Kualitas foto asli: [professional/semi-pro/casual]

🎯 POSITIONING YANG TERBACA
• Segmen harga: [Budget/Mid/Premium/Luxury]
• Brand personality: [2-3 kata]
• Target market: [deskripsi singkat]

💡 BUYER PSYCHOLOGY
• Trigger emosi utama: [trigger 1] + [trigger 2]
• Objection yang mungkin muncul: [deskripsi]
• Unique visual hook: [apa yang paling eye-catching dari produk ini]

⚙️ EXECUTION NOTES
• Warna yang harus dipertahankan: [list]
• Format ads yang direkomendasikan: [format + alasan]
• Platform prioritas: [platform + alasan singkat]

🎬 TOP 3 ANGLES IKLAN

[ANGLE 1] — [NAMA ANGLE]
Core message: [1 kalimat]
Visual direction: [setting/mood/estetika]
Target psikografis: [siapa]

[ANGLE 2] — [NAMA ANGLE]
Core message: [1 kalimat]
Visual direction: [setting/mood/estetika]
Target psikografis: [siapa]

[ANGLE 3] — [NAMA ANGLE]
Core message: [1 kalimat]
Visual direction: [setting/mood/estetika]
Target psikografis: [siapa]

📋 BRIEF SUMMARY (untuk input ke skill berikutnya)
[2-3 kalimat ringkasan yang mencakup: produk apa, positioning-nya apa,
dan angle terkuat yang direkomendasikan. Ini yang akan di-paste ke
Image Prompt Generator dan Copywriter skill.]
═══════════════════════════════════════
```

---

## HANDLING EDGE CASES

### Foto berkualitas rendah / blur:
Tetap analisis semaksimal mungkin. Tulis `[estimasi]` di samping elemen yang tidak bisa dikonfirmasi visual.
Sampaikan ke user bahwa hasil iklan akan lebih optimal jika foto produk lebih berkualitas.

### Foto yang memperlihatkan orang memakai/memegang produk:
Analisis produknya, bukan orangnya. Tapi catat konteks penggunaan sebagai insight lifestyle.

### Produk jasa / non-fisik:
Jika user upload logo, flyer, atau screenshot layanan, sesuaikan analisis ke:
- Brand visual identity yang terbaca
- Value proposition yang tersirat
- Target market dari visual komunikasi

### Banyak produk dalam satu foto:
Fokus pada produk hero (paling menonjol/besar). Catat produk pendukung sebagai "supporting cast" untuk angle bundle/bundle.

### Foto dengan teks/watermark:
Baca dan catat semua teks yang terlihat. Ini sering berisi informasi penting (harga, klaim, nama brand).

---

## PERTANYAAN KLARIFIKASI (jika diperlukan)

Jika foto terlalu ambigu, tanyakan **maksimal 2 pertanyaan**, diprioritaskan:

1. "Produk ini dijual di platform apa / target iklan di mana?" (paling kritis untuk angle)
2. "Ada klaim/keunggulan spesifik yang mau ditonjolkan?" (untuk core message)

Jangan tanya lebih dari 2 — lakukan analisis terbaik dari visual yang ada.

---

## CATATAN PIPELINE

Output skill ini (`BRIEF SUMMARY` + `TOP 3 ANGLES`) langsung digunakan oleh:
- **Skill 2 (Ads Brief Strategist)** — untuk membangun brief lengkap
- **Skill 3 (Image Prompt Engineer)** — visual direction + warna + mood
- **Skill 4 (Copywriter)** — core message + trigger emosi + objection handling

Pastikan `BRIEF SUMMARY` cukup kaya untuk di-pass ke skill berikutnya tanpa perlu konteks tambahan.
-e 

---

# Referensi: Kategori Produk UMKM Indonesia & Ads Insight

Gunakan file ini sebagai referensi saat menganalisis produk dari kategori yang umum beredar di market UMKM Indonesia.

---

## F&B (Makanan & Minuman)

### Sub-kategori & karakteristik visual:

**Makanan tradisional/jajanan:**
- Trigger utama: nostalgia + selera
- Warna khas: coklat, kuning, hijau pandan, merah cabe
- Angle terkuat: "rasa otentik masa kecil", "resep turun-temurun"
- Platform prioritas: Instagram, TikTok, Facebook (ibu rumah tangga 25-45)
- Visual direction terbaik: close-up tekstur, steam, plating di wadah tradisional

**Minuman kekinian (boba, kopi, teh):**
- Trigger utama: FOMO + lifestyle + selera
- Warna khas: pastel, earth tone, monochrome
- Angle terkuat: "estetik banget", "worth it", "mood booster"
- Platform prioritas: Instagram Reels, TikTok (usia 16-28)
- Visual direction terbaik: aesthetic flat lay, lifestyle outdoor, golden hour

**Produk makanan kemasan/frozen:**
- Trigger utama: kepraktisan + kepercayaan
- Warna khas: cerah, bersih, informatif
- Angle terkuat: "praktis tinggal masak", "halal certified", "tanpa bahan pengawet"
- Platform prioritas: Shopee, Tokopedia, Facebook (ibu 28-45)
- Visual direction terbaik: clear product shot, before-after (mentah vs matang)

**Snack/camilan:**
- Trigger utama: selera + FOMO + kebersamaan
- Angle terkuat: "nggak bisa berhenti makan", "cocok buat nonton", "oleh-oleh hits"
- Visual direction: pouring shot, banyak produk, hands reaching

---

## Fashion & Apparel

**Hijab/busana muslim:**
- Trigger utama: identitas + aspirasi + kepercayaan diri
- Warna: netral, earth tone, solid
- Angle terkuat: "tampil syar'i tapi tetap stylish", "cocok buat kerja & kondangan"
- Platform: Instagram, TikTok, Shopee (perempuan 20-40)
- Visual direction: model dengan pencahayaan soft, detail kain close-up, outfit flat lay

**Fashion casual/streetwear:**
- Trigger utama: status + identitas
- Angle terkuat: "limited edition", "drop baru", "streetwear lokal kualitas brand luar"
- Platform: Instagram, TikTok (usia 16-30)
- Visual direction: urban setting, model candid, detail logo/branding

**Batik/tenun/produk lokal:**
- Trigger utama: kebanggaan lokal + nostalgia + eksklusivitas
- Angle terkuat: "handmade", "motif eksklusif", "warisan budaya modern"
- Platform: Instagram, Tokopedia (usia 25-50)
- Visual direction: editorial, setting heritage/budaya, detail motif macro

---

## Skincare & Kecantikan

**Skincare lokal:**
- Trigger utama: kepercayaan + aspirasi + FOMO (before-after)
- Warna packaging: putih bersih, pastel, hijau (natural cues)
- Angle terkuat: "bahan alami Indonesia", "sudah BPOM", "hasil nyata X minggu"
- Platform: TikTok, Instagram, Shopee (perempuan 18-35)
- Visual direction: clean flat lay, skincare routine aesthetic, close-up kulit

**Makeup:**
- Trigger utama: aspirasi + selera visual + FOMO
- Angle terkuat: "tahan seharian", "affordable dupe", "shade inklusif"
- Platform: TikTok, Instagram (perempuan 16-30)
- Visual direction: swatches, model close-up, before-after makeup look

**Perawatan rambut/tubuh:**
- Trigger utama: kepercayaan + kepraktisan + hasil
- Angle terkuat: "kandungan aktif XXX", "aman untuk kulit sensitif"
- Visual direction: product in use, bahan alami visible, clean background

---

## Jasa

**Jasa kuliner (katering, cloud kitchen):**
- Trigger: selera + kepraktisan + kepercayaan
- Angle: "fresh harian", "cocok acara X", "pesan sekarang kirim hari ini"
- Visual: foto makanan berkualitas, testimonial, menu flat lay

**Jasa kecantikan (salon, nail art, lash):**
- Trigger: aspirasi + before-after + FOMO
- Angle: "hasil natural tapi glam", "tahan X hari", "bisa custom"
- Visual: before-after, close-up hasil kerja, clean studio aesthetic

**Jasa pendidikan/kursus:**
- Trigger: aspirasi + kepercayaan + FOMO
- Angle: "belajar skill X dalam Y hari", "sudah X alumni sukses"
- Visual: suasana belajar, sertifikat, testimoni alumni

**Jasa digital (desain, marketing, IT):**
- Trigger: kepercayaan + bukti kerja + profesionalisme
- Angle: "portfolio terbukti", "response cepat", "harga transparan"
- Visual: portfolio mockup, screenshot hasil kerja, behind-the-scenes

---

## Produk Rumah & Lifestyle

**Dekorasi rumah:**
- Trigger: aspirasi + identitas + lifestyle
- Angle: "ubah ruangan jadi aesthetic", "handmade lokal"
- Visual: lifestyle setting dalam ruangan, styling berbeda

**Produk pertanian/herbal:**
- Trigger: kepercayaan + kesehatan + keaslian
- Angle: "langsung dari petani", "organik certified", "resep nenek"
- Visual: raw material, proses produksi, packaging natural

---

## Sinyal Visual untuk Penentuan Segmen Harga

| Visual Cue | Sinyal Harga |
|---|---|
| Background plain/putih bersih, pencahayaan studio | Mid-Premium |
| Foto outdoor natural, editing minimal | Budget-Mid |
| Packaging polos tanpa branding | Budget |
| Packaging dengan tipografi premium, embossing | Premium-Luxury |
| Foto dengan model profesional, editorial | Premium |
| Foto selfie/casual dengan pencahayaan apa adanya | Budget |
| Material terlihat berkualitas (kulit, kaca, logam) | Premium-Luxury |
| Porsi banyak / bundling besar | Budget-Mid |
| Porsi kecil tapi plating rapi | Mid-Premium |

---

## Color Psychology untuk Produk Indonesia

| Warna | Asosiasi | Cocok untuk |
|---|---|---|
| Merah | Energi, selera, diskon | F&B, flash sale, produk pria |
| Kuning-Emas | Kehangatan, rasa, kemewahan | F&B, kecantikan premium |
| Hijau | Alami, sehat, halal, segar | Herbal, skincare natural, F&B sehat |
| Putih | Bersih, premium, kepercayaan | Skincare, medis, produk premium |
| Coklat | Tradisional, otentik, hangat | Kopi, coklat, produk artisan |
| Pink | Feminin, kelembutan, remaja | Kecantikan, fashion perempuan muda |
| Navy/Biru tua | Profesional, kepercayaan | Jasa, produk pria, B2B |
| Earth tone | Lifestyle, sustainable, modern | Fashion kekinian, lifestyle produk |
