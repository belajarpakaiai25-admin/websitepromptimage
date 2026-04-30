import { ArrowDown, Zap, Image, Copy } from "lucide-react";

const features = [
  {
    icon: Image,
    title: "Upload Foto Produk",
    desc: "Foto produkmu langsung dianalisis oleh AI",
  },
  {
    icon: Zap,
    title: "Generate Instant",
    desc: "Dapatkan prompt & copy iklan dalam detik",
  },
  {
    icon: Copy,
    title: "Siap Pakai",
    desc: "Langsung copy-paste ke platform iklanmu",
  },
];

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-16 text-center">
      {/* Background gradient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-pink-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm text-orange-400">
          <Zap className="h-3.5 w-3.5" />
          Powered by BelajarPakai AI · Gratis & Langsung Pakai
        </div>

        {/* Heading */}
        <h1 className="mb-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          Buat Iklan Produkmu{" "}
          <span className="gradient-text">dalam Hitungan Detik</span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-400">
          Upload foto produk UMKM-mu, AI akan langsung menganalisis dan
          menghasilkan <strong className="text-gray-200">visual prompt</strong>{" "}
          untuk Nano Banana AI serta{" "}
          <strong className="text-gray-200">copy iklan</strong> yang menarik
          untuk Instagram, TikTok, dan Facebook.
        </p>

        {/* CTA */}
        <a
          href="#generator"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-pink-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/25 transition hover:shadow-orange-500/40 hover:scale-105"
        >
          Mulai Generate Sekarang
          <ArrowDown className="h-4 w-4" />
        </a>

        {/* Feature pills */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card p-5 text-left">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/15">
                <Icon className="h-5 w-5 text-orange-400" />
              </div>
              <h3 className="mb-1 font-semibold text-white">{title}</h3>
              <p className="text-sm text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
