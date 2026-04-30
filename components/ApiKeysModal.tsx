"use client";

import { useState, useEffect } from "react";
import { X, Key, Eye, EyeOff, Save, ExternalLink } from "lucide-react";
import { cn, getStoredKeys, saveKeys } from "@/lib/utils";
import type { ApiKeys, Provider } from "@/lib/types";

interface ApiKeysModalProps {
  open: boolean;
  onClose: () => void;
}

function KeyInput({
  label,
  value,
  onChange,
  placeholder,
  hint,
  hintUrl,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  hint: string;
  hintUrl: string;
}) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label className="text-sm font-semibold text-gray-300">{label}</label>
        <a
          href={hintUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs text-orange-400 hover:text-orange-300"
        >
          {hint}
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pr-11 text-sm text-gray-200 placeholder-gray-600 transition focus:border-orange-500/50 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}

export default function ApiKeysModal({ open, onClose }: ApiKeysModalProps) {
  const [keys, setKeys] = useState<ApiKeys>({ provider: "anthropic", anthropicKey: "", googleKey: "" });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (open) {
      setKeys(getStoredKeys());
      setSaved(false);
    }
  }, [open]);

  const setProvider = (p: Provider) => setKeys((k) => ({ ...k, provider: p }));

  const handleSave = () => {
    saveKeys(keys);
    setSaved(true);
    setTimeout(onClose, 800);
  };

  const activeKey = keys.provider === "anthropic" ? keys.anthropicKey : keys.googleKey;
  const canSave = activeKey.trim().length > 10;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-gray-900 p-6 shadow-2xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/20">
              <Key className="h-4 w-4 text-orange-400" />
            </div>
            <h2 className="text-base font-bold text-white">API Key Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Provider selector */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-300">
              AI Provider
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["anthropic", "google"] as Provider[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setProvider(p)}
                  className={cn(
                    "rounded-xl border px-4 py-3 text-sm font-medium transition-all",
                    keys.provider === p
                      ? "border-orange-500 bg-orange-500/20 text-orange-300"
                      : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-gray-300"
                  )}
                >
                  {p === "anthropic" ? "🤖 Claude (Anthropic)" : "✨ Gemini (Google)"}
                </button>
              ))}
            </div>
          </div>

          {/* Anthropic key */}
          {keys.provider === "anthropic" && (
            <KeyInput
              label="Anthropic API Key"
              value={keys.anthropicKey}
              onChange={(v) => setKeys((k) => ({ ...k, anthropicKey: v }))}
              placeholder="sk-ant-api03-..."
              hint="Dapatkan key"
              hintUrl="https://console.anthropic.com/settings/keys"
            />
          )}

          {/* Google key */}
          {keys.provider === "google" && (
            <KeyInput
              label="Google AI API Key"
              value={keys.googleKey}
              onChange={(v) => setKeys((k) => ({ ...k, googleKey: v }))}
              placeholder="AIzaSy..."
              hint="Dapatkan key"
              hintUrl="https://aistudio.google.com/app/apikey"
            />
          )}

          {/* Note */}
          <p className="rounded-lg border border-white/5 bg-white/5 px-3 py-2.5 text-xs leading-relaxed text-gray-500">
            API key disimpan hanya di browser kamu (localStorage) dan tidak pernah dikirim ke server kami — hanya dikirim langsung ke API provider yang kamu pilih.
          </p>

          {/* Save */}
          <button
            onClick={handleSave}
            disabled={!canSave}
            className={cn(
              "flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-all",
              canSave
                ? "bg-gradient-to-r from-orange-500 to-pink-600 text-white hover:opacity-90"
                : "cursor-not-allowed bg-gray-700 text-gray-500"
            )}
          >
            <Save className="h-4 w-4" />
            {saved ? "Tersimpan!" : "Simpan & Tutup"}
          </button>
        </div>
      </div>
    </div>
  );
}
