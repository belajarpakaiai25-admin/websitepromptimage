"use client";

import { useEffect, useState } from "react";
import { KeyRound, Moon, Sun, ArrowUpRight } from "lucide-react";
import { cn, getStoredKeys, hasActiveApiKey, KEYS_UPDATED_EVENT } from "@/lib/utils";
import type { ApiKeys } from "@/lib/types";

interface NavbarProps {
  onOpenApiKeys: () => void;
}

export default function Navbar({ onOpenApiKeys }: NavbarProps) {
  const [keys, setKeys] = useState<ApiKeys>({ googleKey: "" });
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setKeys(getStoredKeys());
    setIsDark(document.documentElement.classList.contains("dark"));

    const syncKeys = () => setKeys(getStoredKeys());
    window.addEventListener(KEYS_UPDATED_EVENT, syncKeys);
    window.addEventListener("storage", syncKeys);
    return () => {
      window.removeEventListener(KEYS_UPDATED_EVENT, syncKeys);
      window.removeEventListener("storage", syncKeys);
    };
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("adprompt_theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage restrictions
    }
  };

  const keyReady = mounted && hasActiveApiKey(keys);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Navigasi utama"
        className="pointer-events-auto mx-auto flex h-14 max-w-7xl items-center justify-between rounded-2xl border border-stone-200/90 bg-white/85 px-3.5 shadow-studio-sm backdrop-blur-md dark:border-zinc-800/90 dark:bg-[#121215]/85 dark:shadow-studio-dark sm:px-5"
      >
        {/* Brand */}
        <a
          href="#generator"
          className="focus-ring flex items-center gap-2.5 rounded-lg py-1 pr-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-stone-900 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-950">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                d="M12 3L20 19H16.2L14.5 15.4H9.5L7.8 19H4L12 3Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="1.5" fill="#f97316" />
            </svg>
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-base font-bold tracking-tight text-stone-900 dark:text-zinc-50">
              AdPrompt
            </span>
            <span className="hidden rounded-md border border-stone-200 bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-600 dark:border-zinc-700/80 dark:bg-zinc-800 dark:text-zinc-400 sm:inline-block">
              Studio
            </span>
          </div>
        </a>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenApiKeys}
            className={cn(
              "pressable focus-ring flex h-9 items-center gap-2 rounded-xl border px-3 text-xs font-semibold sm:text-sm",
              keyReady
                ? "border-stone-200 bg-stone-50/90 text-stone-700 hover:border-stone-300 hover:bg-stone-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700"
                : "border-accent-500/40 bg-accent-50 text-accent-700 hover:border-accent-500/60 hover:bg-accent-100/80 dark:border-accent-500/40 dark:bg-accent-500/15 dark:text-accent-300 dark:hover:bg-accent-500/20"
            )}
          >
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                keyReady ? "bg-emerald-500" : "bg-amber-500"
              )}
              aria-hidden="true"
            />
            <KeyRound className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {mounted ? (keyReady ? "Gemini Aktif" : "Atur API Key") : "API Key"}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            title={isDark ? "Mode Terang" : "Mode Gelap"}
            className="pressable focus-ring flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-stone-50/90 text-stone-600 hover:border-stone-300 hover:bg-stone-100 hover:text-stone-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            {mounted && isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#generator"
            className="pressable focus-ring hidden h-9 items-center gap-1 rounded-xl bg-stone-900 px-3.5 text-xs font-semibold text-white hover:bg-stone-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white md:inline-flex"
          >
            Mulai Buat
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
