"use client";

import { useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import GeneratorForm from "@/components/GeneratorForm";
import ResultsPanel from "@/components/ResultsPanel";
import type { GenerateResponse } from "@/lib/types";

export default function HomePage() {
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleResult = (data: GenerateResponse) => {
    setResult(data);
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <HeroSection />

      {/* Generator Section */}
      <section id="generator" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          {/* Section header */}
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-extrabold text-white sm:text-4xl">
              Generate Iklan Sekarang
            </h2>
            <p className="mx-auto max-w-xl text-gray-400">
              Upload foto produkmu dan biarkan AI menganalisis serta membuat
              materi iklan yang siap pakai.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Form */}
            <div className="glass-card p-6 lg:p-8">
              <h3 className="mb-6 text-lg font-bold text-white">
                Input Produk
              </h3>
              <GeneratorForm onResult={handleResult} />
            </div>

            {/* Results */}
            <div ref={resultsRef}>
              {result ? (
                <ResultsPanel result={result} />
              ) : (
                <div className="glass-card flex h-full min-h-[400px] flex-col items-center justify-center gap-4 p-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/5">
                    <span className="text-4xl">✨</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-300">
                      Hasil iklan akan muncul di sini
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Upload foto dan klik Generate untuk memulai
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-4 py-8 text-center text-sm text-gray-600">
        <p>
          Dibuat dengan{" "}
          <span className="text-orange-500">♥</span>{" "}
          untuk UMKM Indonesia · Powered by{" "}
          <span className="text-gray-400">BelajarPakai AI</span>
        </p>
      </footer>
    </div>
  );
}
