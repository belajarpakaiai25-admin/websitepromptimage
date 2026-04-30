"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import Image from "next/image";
import { Upload, X, ImageIcon, AlertCircle } from "lucide-react";
import { cn, formatFileSize } from "@/lib/utils";

interface ImageUploaderProps {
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
  onImageSelect,
  onImageClear,
  selectedFile,
  previewUrl,
}: ImageUploaderProps) {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: { errors: readonly { message: string }[] }[]) => {
      setError(null);

      if (rejectedFiles.length > 0) {
        const err = rejectedFiles[0].errors[0].message;
        if (err.includes("too large")) {
          setError("Ukuran file terlalu besar. Maksimal 5 MB.");
        } else {
          setError("Format file tidak didukung. Gunakan JPG, PNG, WebP, atau GIF.");
        }
        return;
      }

      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];
      const url = URL.createObjectURL(file);
      onImageSelect(file, url);
    },
    [onImageSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxSize: MAX_SIZE,
    multiple: false,
  });

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setError(null);
    onImageClear();
  };

  if (previewUrl && selectedFile) {
    return (
      <div className="glass-card overflow-hidden">
        <div className="relative">
          <div className="relative h-72 w-full">
            <Image
              src={previewUrl}
              alt="Preview produk"
              fill
              className="object-contain"
              unoptimized
            />
          </div>
          <button
            onClick={handleClear}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-gray-900/80 text-gray-300 transition hover:bg-red-500 hover:text-white"
            title="Hapus foto"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="border-t border-white/10 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <ImageIcon className="h-4 w-4 text-orange-400" />
            <span className="max-w-xs truncate font-medium text-gray-200">
              {selectedFile.name}
            </span>
            <span className="ml-auto">{formatFileSize(selectedFile.size)}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div
        {...getRootProps()}
        className={cn(
          "glass-card group cursor-pointer border-2 border-dashed p-10 text-center transition-all",
          isDragActive
            ? "border-orange-500 bg-orange-500/10"
            : "border-white/10 hover:border-orange-500/50 hover:bg-white/5"
        )}
      >
        <input {...getInputProps()} />

        <div className="flex flex-col items-center gap-4">
          <div
            className={cn(
              "flex h-16 w-16 items-center justify-center rounded-2xl transition-colors",
              isDragActive
                ? "bg-orange-500/20"
                : "bg-white/5 group-hover:bg-orange-500/10"
            )}
          >
            <Upload
              className={cn(
                "h-8 w-8 transition-colors",
                isDragActive ? "text-orange-400" : "text-gray-500 group-hover:text-orange-400"
              )}
            />
          </div>

          {isDragActive ? (
            <p className="text-lg font-semibold text-orange-400">
              Lepaskan foto di sini...
            </p>
          ) : (
            <>
              <div>
                <p className="text-base font-semibold text-gray-200">
                  Drag & drop foto produkmu
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  atau{" "}
                  <span className="text-orange-400 underline">
                    klik untuk pilih file
                  </span>
                </p>
              </div>
              <p className="text-xs text-gray-600">
                JPG, PNG, WebP, GIF · Maks. 5 MB
              </p>
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}
    </div>
  );
}
