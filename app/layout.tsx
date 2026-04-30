import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AdPrompt — AI Ads Generator untuk UMKM Indonesia",
  description:
    "Upload foto produkmu, dapatkan visual prompt iklan & copy iklan yang menarik dalam hitungan detik. Powered by AI.",
  keywords: ["UMKM", "iklan", "AI", "generator", "prompt", "Indonesia"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
