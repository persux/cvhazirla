import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "cvhazırla — Yapay Zeka ile Dakikalar İçinde Portföy",
    template: "%s | cvhazırla",
  },
  description:
    "Yapay zeka ile dakikalar içinde kişisel portföy ve CV web sitenizi oluşturun. Kendi alan adınızda yayınlayın, işverenlere gönderin.",
  keywords: ["cv hazırla", "portföy", "yapay zeka", "ai cv", "kişisel site", "özgeçmiş"],
  authors: [{ name: "cvhazırla" }],
  creator: "cvhazırla",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "https://cvhazirla.app",
  ),
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://cvhazirla.app",
    title: "cvhazırla — Yapay Zeka ile Dakikalar İçinde Portföy",
    description:
      "Yapay zeka ile dakikalar içinde kişisel portföy ve CV web sitenizi oluşturun.",
    siteName: "cvhazırla",
  },
  twitter: {
    card: "summary_large_image",
    title: "cvhazırla — Yapay Zeka ile Dakikalar İçinde Portföy",
    description: "Yapay zeka ile dakikalar içinde kişisel portföy ve CV web sitenizi oluşturun.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
