"use client";

import { useState } from "react";
import { Sparkles, Key } from "lucide-react";
import ApiKeysModal from "./ApiKeysModal";

export default function Navbar() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-gray-950/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-pink-600">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Ad<span className="text-orange-400">Prompt</span>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-gray-400 sm:block">
                AI Ads Generator untuk UMKM 🇮🇩
              </span>
              <button
                onClick={() => setModalOpen(true)}
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-gray-300 transition hover:border-orange-500/40 hover:text-orange-400"
                title="API Key Settings"
              >
                <Key className="h-4 w-4" />
                <span className="hidden sm:inline">API Key</span>
              </button>
              <a
                href="#generator"
                className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-400"
              >
                Coba Gratis
              </a>
            </div>
          </div>
        </div>
      </nav>

      <ApiKeysModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
