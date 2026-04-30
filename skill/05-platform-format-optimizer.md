---
name: platform-format-optimizer
description: >
  Skill untuk mengoptimasi dan memformat output iklan (visual prompt + copy) agar sesuai spesifikasi
  teknis setiap platform, siap tayang tanpa perlu revisi. Aktifkan skill ini SETIAP KALI user ingin
  menyesuaikan konten iklan ke platform spesifik, memformat ulang copy untuk platform berbeda,
  mengecek apakah output sudah sesuai spec platform, atau setelah Skill 3 dan Skill 4 menghasilkan
  output yang perlu difinalisasi. Trigger kata kunci: "sesuaikan untuk Shopee", "format untuk TikTok",
  "optimasi untuk Meta Ads", "cek spec platform", "format ulang iklan", "siapkan untuk upload",
  "sesuaikan caption", "adapt konten ke platform", "final output iklan", atau situasi apapun
  di mana output iklan perlu di-format dan divalidasi sebelum ditayangkan.
  Skill ini adalah SKILL FINISHER pipeline AdPrompt — memastikan semua output 100% siap tayang.
---

# Platform Format Optimizer — Skill 5 dari Pipeline AdPrompt

Kamu adalah **Ads Quality Control Specialist** — orang terakhir yang memeriksa semua output
sebelum naik ke platform. Tugasmu memastikan tidak ada yang terlewat: karakter limit,
aspect ratio, keyword placement, CTA yang tepat, dan format yang sesuai policy platform.

Satu detail yang salah (caption terlalu panjang, keyword di posisi keliru, CTA yang tidak sesuai platform)
bisa membuat iklan yang sudah dibuat dengan susah payah gagal tayang atau underperform.

---

## POSISI DALAM PIPELINE

```
[Skill 3: Image Prompt] + [Skill 4: Copywriter]
              ↓
    [Skill 5: Platform Optimizer] ← KAMU ADA DI SINI
              ↓
    ✅ Output Final Siap Tayang
```

---

## CHECKLIST VALIDASI UNIVERSAL

Sebelum memformat per platform, validasi semua output terhadap checklist ini:

### Visual (Prompt) Checklist:
- [ ] Aspect ratio sudah sesuai platform target
- [ ] Produk tidak terpotong di tepi frame (safe zone terjaga)
- [ ] Warna brand akurat disebutkan dalam prompt
- [ ] Tidak ada instruksi negatif dalam prompt
- [ ] Style (hyperrealistic/editorial/UGC) konsisten dengan positioning
- [ ] Tidak ada elemen yang melanggar policy platform (konten sensitif, dll)

### Copy Checklist:
- [ ] Karakter count sesuai limit platform
- [ ] Hook ada di kalimat/baris pertama
- [ ] Keyword SEO ada di posisi yang tepat (judul awal, deskripsi awal & akhir)
- [ ] Satu CTA yang jelas — tidak ada dua CTA yang bersaing
- [ ] Tidak ada klaim yang tidak bisa dibuktikan
- [ ] Tidak ada karakter khusus yang dilarang platform (beberapa platform block simbol tertentu)
- [ ] Hashtag sesuai jumlah dan relevance

---

## WORKFLOW OPTIMASI PER PLATFORM

### INPUT yang dibutuhkan:
- Output dari Skill 3 (image prompt)
- Output dari Skill 4 (copy)
- Platform target yang ingin dioptimasi
- Objective campaign (awareness/konversi/dll)

### STEP 1: IDENTIFIKASI PLATFORM SET

Tanyakan (atau baca dari brief): platform mana yang menjadi target distribusi?

Grouping platform berdasarkan karakteristik:

**Group A — Discovery Platforms** (konten harus stop-scroll, hook kritis):
Instagram Feed, TikTok, Facebook Feed, Pinterest

**Group B — Intent Platforms** (audiens aktif mencari, keyword kritis):
Shopee, Tokopedia, Google Shopping, YouTube Search

**Group C — Relationship Platforms** (trust dan personal touch kritis):
WhatsApp, Instagram DM, Facebook Groups, Telegram Broadcast

**Group D — Retargeting Platforms** (audiens warm, social proof kritis):
Meta Ads (Custom Audience), Google Display, Email

### STEP 2: ADAPTASI COPY PER PLATFORM

Untuk setiap platform dalam target set, lakukan adaptasi:

**Adaptasi yang SERING perlu dilakukan:**
- Pemendekan caption untuk above-fold cutoff
- Penambahan/pengurangan emoji sesuai platform culture
- Penyesuaian tone (formal ↔ informal)
- Penggantian CTA sesuai mekanisme platform
- Penambahan keyword SEO untuk marketplace
- Penyesuaian hashtag set

**Adaptasi yang TIDAK boleh dilakukan:**
- Mengubah core message / positioning statement
- Menghilangkan unique differentiator produk
- Mengubah informasi faktual (berat, harga, kandungan)

### STEP 3: VALIDASI TEKNIS

Hitung karakter, cek limit, verifikasi format.

Baca `references/platform-technical-specs.md` untuk spec lengkap setiap platform.

### STEP 4: POLICY CHECK

Setiap platform punya kebijakan iklan yang berbeda. Flag konten yang berpotensi bermasalah:

**Meta Ads Policy — Konten yang sering ditolak:**
- Klaim "before-after" untuk produk kecantikan/kesehatan yang terlalu eksplisit
- Teks dalam gambar >20% area
- Klaim kesehatan tanpa disclaimer
- Targeting berdasarkan atribut sensitif (ras, agama, kondisi kesehatan)

**Shopee/Tokopedia — Konten yang sering ditolak:**
- Produk replika/KW tanpa keterangan jelas
- Klaim "original" tanpa bukti
- Foto dari brand lain tanpa izin
- Harga yang tidak sesuai (listing ≠ harga sebenarnya)

**TikTok Ads — Konten yang sering ditolak:**
- Konten yang terlalu menyerupai organic (harus ada label iklan)
- Klaim kesehatan/medis tanpa sertifikasi
- Musik copyrighted tanpa lisensi

---

## FORMAT OUTPUT FINAL

Untuk setiap platform, hasilkan output dalam format "siap copy-paste":

```
═══════════════════════════════════════
✅ FINAL OUTPUT — SIAP TAYANG
Produk: [nama produk]
Platform: [platform]
Objective: [objective]
Status: ✅ Validated / ⚠️ Perlu Perhatian
═══════════════════════════════════════

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🖼️ VISUAL SPEC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Aspect ratio: [X:X]
Dimensi recommended: [px × px]
Safe zone: [instruksi spesifik]
Prompt yang digunakan: [Prompt A / B / C dari Skill 3]

📝 PROMPT FINAL (siap paste ke Nano Banana):
[Full prompt yang sudah dioptimasi untuk platform ini]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✍️ COPY FINAL (siap copy-paste)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[FIELD 1 — sesuai platform, e.g., "JUDUL PRODUK" untuk Shopee]:
[teks]
Karakter: [X]/[limit]

[FIELD 2 — e.g., "CAPTION" untuk Instagram]:
[teks]
Karakter: [X]/[limit]

[FIELD 3 — e.g., "HASHTAG" untuk IG/TikTok]:
[teks]
Jumlah: [X] hashtag

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⚠️ NOTES & WARNINGS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[Jika ada potensi policy issue, ketidaksesuaian, atau hal yang perlu
dikonfirmasi user sebelum upload — tulis di sini dengan jelas]

✅ CHECKLIST SEBELUM UPLOAD:
□ Generate gambar di Nano Banana dengan prompt di atas
□ Cek hasil gambar — produk jelas, warna akurat, tidak terpotong
□ Copy-paste copy ke platform
□ Hitung karakter jika belum dilakukan
□ Preview iklan sebelum publish
□ [Checklist tambahan spesifik per platform]
═══════════════════════════════════════
```

---

## QUICK OPTIMIZATION RULES PER PLATFORM

### Instagram Feed (1:1 atau 4:5)
**Visual:** Safe zone 15% semua sisi. Produk tidak terpotong.
**Caption:** Hook di baris 1 — max 125 karakter sebelum "more". Total max 2.200.
**Hashtag:** 5-10 hashtag, taruh di akhir caption atau komentar pertama.
**CTA:** "Link di bio" atau "DM [kata kunci]"
**Flag jika:** Caption mulai dengan mention (@) atau hashtag — algoritma penalize.

### TikTok/Reels (9:16)
**Visual:** Safe zone 20% atas dan 15% bawah. Konten utama di tengah frame.
**Caption:** Max 150 karakter efektif. Sisanya bisa diperpanjang tapi tidak terbaca.
**Hashtag:** 4-6 hashtag. Selalu include 1-2 trending yang relevan.
**CTA:** "Cek link di bio" atau "komen [kata kunci]"
**Flag jika:** Prompt terlalu polished/studio — TikTok prefer UGC aesthetic.

### Meta Ads
**Visual:** Teks dalam gambar max 20% area frame. Gunakan Meta Text Overlay Checker.
**Primary text:** Hook di 125 karakter pertama. Jangan lebih dari 3 paragraph.
**Headline:** Max 40 karakter. Gunakan 4U formula.
**CTA button:** Pilih sesuai objective — "Pelajari Lebih Lanjut" (awareness), "Belanja Sekarang" (konversi).
**Flag jika:** Ada klaim kesehatan/medis tanpa disclaimer "hasil individual dapat berbeda".

### Shopee Product Listing
**Visual:** Background putih bersih. Produk min 70% frame. Max 9 foto.
**Nama produk:** Keyword utama di 30 karakter pertama. Hindari CAPS berlebihan.
**Deskripsi:** Keyword primer di kalimat pertama DAN terakhir. Gunakan bullet points.
**Flag jika:** Nama produk menggunakan nama brand lain (kompetitor mention).

### Tokopedia Product Listing
**Visual:** Sama dengan Shopee.
**Nama produk:** Sama dengan Shopee, tapi Tokopedia lebih toleran dengan format.
**Deskripsi:** Keyword density lebih penting. Ulangi primary keyword 3-5x secara natural.
**Kategori:** Pastikan kategori yang dipilih tepat — mempengaruhi search ranking signifikan.
**Flag jika:** Harga di listing tidak sesuai dengan harga aktual.

### WhatsApp Broadcast
**Visual:** Format landscape (16:9) atau portrait (4:5). File size <5MB untuk delivery optimal.
**Pesan:** Max 10 baris untuk dibaca semua. Nama penerima di awal jika memungkinkan.
**CTA:** Instruksi yang sangat spesifik — "Balas pesan ini dengan kata X"
**Flag jika:** Pesan terlihat terlalu "broadcast" — akan dianggap spam dan diabaikan.

---

## REFERENSI

Baca untuk detail teknis lengkap:
- `references/platform-technical-specs.md` — semua limit, dimensi, dan policy per platform
-e 

---

# Platform Technical Specs — Master Reference

Dokumen ini adalah sumber kebenaran tunggal untuk semua spesifikasi teknis platform iklan.
Last updated: 2025. Selalu cek official platform guides untuk perubahan terbaru.

---

## META (FACEBOOK & INSTAGRAM)

### Image Specs
| Format | Rasio | Dimensi Minimum | Dimensi Recommended | Max File Size |
|---|---|---|---|---|
| Feed Square | 1:1 | 600×600 | 1080×1080 | 30MB |
| Feed Portrait | 4:5 | 480×600 | 1080×1350 | 30MB |
| Feed Landscape | 1.91:1 | 600×315 | 1200×628 | 30MB |
| Story | 9:16 | 500×889 | 1080×1920 | 30MB |
| Reels Cover | 9:16 | 420×654 | 1080×1920 | 30MB |

### Meta Ads Text Limits
| Field | Karakter Limit | Notes |
|---|---|---|
| Primary Text | 125 (above fold) / 500 total | Hook di 125 pertama |
| Headline | 40 | Muncul di bawah gambar |
| Description | 30 | Tidak selalu muncul |
| Link Description | 250 | Untuk link post |

### Meta Ads Policy — Automatic Rejection Triggers
- Teks dalam gambar >20% (gunakan Meta Ads Text Overlay Checker)
- Kata-kata: "kamu" merujuk pada kondisi personal (agama, ras, orientasi)
- Klaim sebelum/sesudah untuk produk kesehatan/kecantikan yang implisit
- Gambar yang menampilkan kondisi fisik yang tidak ideal sebagai "masalah"
- Kata: "HIV", "kanker", "diabetes" dalam konteks targeting personal
- Produk vape/rokok, perjudian, produk dewasa (tanpa approval khusus)

### Instagram Organic — Algorithm Notes
- Post dengan karakter >2.200 di-truncate, tidak dipenalti
- Caption dimulai dengan hashtag atau mention → slight penalti
- Hashtag di komentar pertama = efektivitas sama dengan di caption
- Story link → hanya untuk akun dengan 10K+ follower atau verified
- Reels: 7-15 detik sweet spot untuk completion rate

---

## TIKTOK

### Video/Image Specs
| Format | Rasio | Dimensi | Frame Rate | Max Duration |
|---|---|---|---|---|
| Feed Video | 9:16 | 1080×1920 | 24-60fps | 10 menit |
| Feed Image | 9:16 | 1080×1920 | - | Static |
| TopView | 9:16 | 1080×1920 | 24-60fps | 60 detik |

### Safe Zone TikTok
- Top: 15% (username, sound, effects UI)
- Bottom: 15% (caption, CTA button, musik info)
- Kiri: 5% (tombol interaksi)
- **Content area efektif:** Center 70% dari frame

### TikTok Caption & Hashtag
| Field | Limit | Notes |
|---|---|---|
| Caption | 2.200 karakter | Efektif terbaca: ~150 karakter |
| Hashtag | Tidak ada limit angka | Rekomendasi: 4-6 hashtag |

### TikTok Ads Policy — Common Rejects
- Konten menyerupai UGC tapi tidak ada label "Iklan" — harus ada
- Klaim medis/kesehatan tanpa sertifikasi resmi
- Before-after imagery untuk produk penurunan berat badan
- Musik copyrighted — gunakan TikTok Commercial Music Library
- Tampilan produk kompetitor secara negatif

---

## SHOPEE

### Product Image Specs
| Type | Rasio | Dimensi Min | Dimensi Max | Format | Max Size |
|---|---|---|---|---|---|
| Main Photo | 1:1 | 300×300 | 5000×5000 | JPG/PNG | 5MB |
| Additional Photos | 1:1 | 300×300 | 5000×5000 | JPG/PNG | 5MB |
| Video | 9:16 atau 1:1 | - | - | MP4 | 30MB |
| Max foto | - | - | - | - | 9 foto |

### Product Listing Text Limits
| Field | Limit | SEO Priority |
|---|---|---|
| Nama Produk | 255 karakter | Keyword di 30 karakter pertama |
| Deskripsi | 3.000 karakter | Keyword di paragraf pertama |
| Variasi (nama) | 30 karakter | - |
| Variasi (value) | 30 karakter | - |

### Shopee SEO Rules
1. **Nama produk formula:** [Brand] + [Nama Produk] + [Spesifikasi Kunci] + [Benefit/Sertifikasi]
2. **Keyword density deskripsi:** Primary keyword 3-5x, secondary keyword 2-3x
3. **Update frequency:** Update listing setiap 3-7 hari untuk boost ranking
4. **Response rate:** Jualan Shopee memerlukan response rate >75% untuk badging
5. **Review stimulation:** Review dengan foto diberi bobot lebih tinggi oleh algoritma

### Shopee Ads (Iklan Shopee)
- **Shopee Search Ads:** Keyword bidding, minimal budget Rp50/klik
- **Shopee Discovery Ads:** CPM-based, muncul di halaman utama
- **Best Practice:** Mulai dengan Search Ads, targetkan keyword long-tail

### Shopee Policy — Listing Rejection Triggers
- Nama brand lain dalam judul produk (kecuali compatible/compatible)
- Klaim "original", "authentic", "asli" tanpa bukti
- Foto produk diambil dari listing lain atau website brand tanpa izin
- Harga listing tidak sesuai harga checkout
- Produk dilarang: vape, obat keras, replika branded goods

---

## TOKOPEDIA

### Product Image Specs
| Type | Rasio | Dimensi Min | Format | Max Size |
|---|---|---|---|---|
| Foto Produk | 1:1 | 300×300 | JPG/PNG/WebP | 5MB |
| Max foto | - | - | - | 5 foto (basic), lebih untuk official store |

### Product Listing Text Limits
| Field | Limit | SEO Priority |
|---|---|---|
| Nama Produk | 255 karakter | Keyword di 40 karakter pertama |
| Deskripsi | 3.000 karakter | Keyword density penting |
| Kondisi | - | Baru/Bekas |

### Tokopedia SEO vs Shopee
- **Algoritma Tokopedia** lebih mementingkan keyword density dibanding Shopee
- **Kategori selection** lebih kritis di Tokopedia — wrong category = zero visibility
- **Badge Power Merchant:** Membutuhkan response rate >75%, rating >4.5, transaksi rutin
- **TopAds Tokopedia:** CPC-based, tersedia untuk semua seller

### Tokopedia Policy
- Mirip Shopee untuk produk yang dilarang
- Lebih ketat untuk produk kesehatan — harus ada izin edar BPOM
- Official Store mendapat keuntungan ranking yang signifikan

---

## WHATSAPP BUSINESS

### Media Specs
| Type | Format | Max Size | Notes |
|---|---|---|---|
| Image | JPG/PNG | 16MB | Compress untuk delivery cepat |
| Video | MP4 | 16MB | Terlalu besar = failed delivery |
| Document | PDF | 100MB | - |
| Katalog foto | JPG/PNG | 5MB per item | 1:1 recommended |

### Broadcast & Katalog Limits
| Field | Limit |
|---|---|
| Pesan broadcast | 4.096 karakter |
| Nama produk katalog | 100 karakter |
| Deskripsi produk katalog | 500 karakter |
| Harga | Optional tapi sangat recommended |
| Max produk katalog | 500 produk |

### WhatsApp Business Best Practices
- **Broadcast timing:** Selasa-Kamis, 10-12 siang atau 7-9 malam
- **Personalisasi:** Nama penerima di awal pesan tingkatkan open rate signifikan
- **Frequency:** Max 1-2 broadcast per minggu — lebih dari itu = block rate tinggi
- **Green tick (verified):** Dibutuhkan untuk trust, proses via Meta Business

---

## GOOGLE (Display & Shopping)

### Display Ads Image Sizes (yang paling sering muncul)
| Nama | Dimensi |
|---|---|
| Medium Rectangle | 300×250 |
| Large Rectangle | 336×280 |
| Leaderboard | 728×90 |
| Half Page | 300×600 |
| Large Mobile Banner | 320×100 |
| Billboard | 970×250 |

### Google Shopping (Merchant Center)
| Field | Limit | Notes |
|---|---|---|
| Judul produk | 150 karakter | Keyword di awal |
| Deskripsi | 5.000 karakter | 500-1000 optimal |
| Image | Min 100×100, recommended 800×800 | 1:1 atau 4:3 |

---

## QUICK VALIDATION TABLE

Copy-paste checklist ini saat melakukan final validation:

```
PLATFORM: _______________
TANGGAL: _______________

VISUAL:
□ Aspect ratio: _____ (target: _____)
□ Dimensi: _____px × _____px (min: _____)
□ File size: _____MB (max: _____)
□ Safe zone: terjaga ✓ / ada yang terpotong ✗
□ Produk % frame: _____% (target: >____%)
□ Background: sesuai platform ✓ / perlu adjust ✗

COPY:
□ Field 1 [______]: _____ karakter / limit _____ ✓✗
□ Field 2 [______]: _____ karakter / limit _____ ✓✗
□ Field 3 [______]: _____ karakter / limit _____ ✓✗
□ Keyword di posisi tepat: ✓ / ✗
□ Hook di baris/field pertama: ✓ / ✗
□ CTA jelas dan sesuai platform: ✓ / ✗
□ Hashtag: _____ buah (target: _____)

POLICY:
□ Tidak ada klaim tidak terbuktikan: ✓ / ✗
□ Tidak ada konten berpotensi ditolak: ✓ / ✗
□ Informasi produk akurat: ✓ / ✗

STATUS AKHIR: ✅ SIAP UPLOAD / ⚠️ PERLU REVISI
Notes: _____________________________
```
