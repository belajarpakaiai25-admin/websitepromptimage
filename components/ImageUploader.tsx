"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import Image from "next/image";
import { ImagePlus, Layers, X, RefreshCw, AlertCircle, FileImage } from "lucide-react";
import { cn, formatFileSize } from "@/lib/utils";

interface ImageUploaderProps {
  id: string;
  label: string;
  badge?: string;
  hint: string;
  variant?: "product" | "logo";
  onImageSelect: (file: File, previewUrl: string) => void;
  onImageClear: () => void;
  selectedFile: File | null;
  previewUrl: string | null;
}

const ACCEPTED_TYPES = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
  "image/gif": [".gif"],
};

const MAX_SIZE = 5 * 1024 * 1024; // 5 MB

export default function ImageUploader({
  id,
  label,
  badge,
  hint,
  variant = "product",
  onImageSelect,
  onImageClear,
  selectedFile,
  previewUrl,
}: ImageUploaderProps) {
  const [error, setError] = useState<string | null>(null);
  const lastUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (lastUrlRef.current) {
        URL.revokeObjectURL(lastUrlRef.current);
      }
    };
  }, []);

  const onDrop = useCallback(
    (
      acceptedFiles: File[],
      rejectedFiles: { errors: readonly { message: string }[] }[]
    ) => {
      setError(null);

      if (rejectedFiles.length > 0) {
        const err = rejectedFiles[0].errors[0]?.message ?? "";
        if (err.toLowerCase().includes("larger") || err.toLowerCase().includes("too large")) {
          setError("Ukuran file terlalu besar. Maksimal 5 MB.");
        } else {
          setError("Format tidak didukung. Gunakan JPG, PNG, WebP, atau GIF.");
        }
        return;
      }

      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];
      if (lastUrlRef.current) {
        URL.revokeObjectURL(lastUrlRef.current);
      }
      const url = URL.createObjectURL(file);
      lastUrlRef.current = url;
      onImageSelect(file, url);
    },
    [onImageSelect]
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxSize: MAX_SIZE,
    multiple: false,
  });

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setError(null);
    if (lastUrlRef.current) {
      URL.revokeObjectURL(lastUrlRef.current);
      lastUrlRef.current = null;
    }
    onImageClear();
  };

  const EmptyIcon = variant === "logo" ? Layers : ImagePlus;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-zinc-300"
        >
          {label}
        </label>
        {badge && (
          <span
            className={cn(
              "rounded-md px-1.5 py-0.5 font-mono text-[10px] font-medium",
              variant === "product"
                ? "bg-accent-50 text-accent-700 dark:bg-accent-500/15 dark:text-accent-300"
                : "bg-stone-100 text-stone-500 dark:bg-zinc-800 dark:text-zinc-400"
            )}
          >
            {badge}
          </span>
        )}
      </div>

      {previewUrl && selectedFile ? (
        <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-50/70 dark:border-zinc-800 dark:bg-[#18181c]">
          <div className="relative flex h-44 w-full items-center justify-center bg-[radial-gradient(#d6d3d1_1px,transparent_1px)] [background-size:14px_14px] p-3 dark:bg-[radial-gradient(#27272a_1px,transparent_1px)]">
            <div className="relative h-full w-full">
              <Image
                src={previewUrl}
                alt={`Pratinjau ${label}`}
                fill
                className="object-contain"
                unoptimized
              />
            </div>

            <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5">
              <button
                type="button"
                onClick={open}
                aria-label={`Ganti ${label}`}
                title="Ganti gambar"
                className="pressable focus-ring flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200/90 bg-white/90 text-stone-700 shadow-sm backdrop-blur-sm hover:bg-white hover:text-stone-950 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleClear}
                aria-label={`Hapus ${label}`}
                title="Hapus gambar"
                className="pressable focus-ring flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200/90 bg-white/90 text-stone-600 shadow-sm backdrop-blur-sm hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:border-red-500/40 dark:hover:bg-red-500/20 dark:hover:text-red-300"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <input {...getInputProps({ id })} />
          </div>

          <div className="flex items-center gap-2 border-t border-stone-200/80 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-[#121215]">
            <FileImage className="h-3.5 w-3.5 shrink-0 text-accent-600 dark:text-accent-400" aria-hidden="true" />
            <span className="truncate font-medium text-stone-700 dark:text-zinc-200">
              {selectedFile.name}
            </span>
            <span className="ml-auto shrink-0 font-mono text-[11px] text-stone-500 dark:text-zinc-400">
              {formatFileSize(selectedFile.size)}
            </span>
          </div>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={cn(
            "pressable focus-ring group flex h-44 flex-col items-center justify-center rounded-xl border border-dashed px-4 text-center",
            isDragActive
              ? "border-accent-500 bg-accent-50/70 dark:bg-accent-500/10"
              : "border-stone-300 bg-stone-50/70 hover:border-accent-500/60 hover:bg-stone-100/60 dark:border-zinc-700/90 dark:bg-[#18181c]/80 dark:hover:border-accent-500/50 dark:hover:bg-zinc-800/60"
          )}
        >
          <input {...getInputProps({ id })} />

          <div
            className={cn(
              "mb-3 flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-200",
              isDragActive
                ? "border-accent-300 bg-accent-100 text-accent-600 dark:border-accent-500/40 dark:bg-accent-500/20 dark:text-accent-300"
                : "border-stone-200 bg-white text-stone-500 shadow-studio-sm group-hover:border-accent-200 group-hover:text-accent-600 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-400 dark:group-hover:border-accent-500/30 dark:group-hover:text-accent-400"
            )}
          >
            <EmptyIcon className="h-5 w-5" aria-hidden="true" />
          </div>

          {isDragActive ? (
            <p className="text-sm font-semibold text-accent-700 dark:text-accent-300">
              Lepaskan gambar di sini
            </p>
          ) : (
            <>
              <p className="text-sm font-semibold text-stone-800 dark:text-zinc-100">
                {hint}
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
                Drag & drop atau{" "}
                <span className="font-medium text-accent-600 underline decoration-accent-500/40 underline-offset-2 dark:text-accent-400">
                  pilih file
                </span>
              </p>
              <p className="mt-2 font-mono text-[10px] text-stone-400 dark:text-zinc-500">
                JPG · PNG · WebP · Maks. 5 MB
              </p>
            </>
          )}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
