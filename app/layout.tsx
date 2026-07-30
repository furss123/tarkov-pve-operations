import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.includes("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  const image = new URL("/og.png", base).toString();

  return {
    metadataBase: base,
    title: "타르코프 PvE 1.0 작전판",
    description:
      "Escape from Tarkov PvE 1.0의 550개 퀘스트, 스토리 챕터, 지도별 작전과 보관품을 자연스러운 한국어로 확인하세요.",
    openGraph: {
      title: "타르코프 PvE 1.0 작전판",
      description: "550개 퀘스트 · 스토리 챕터 10개 · 자연스러운 한국어 공략",
      type: "website",
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "타르코프 PvE 1.0 작전판",
      description: "550개 퀘스트 · 스토리 챕터 10개 · 자연스러운 한국어 공략",
      images: [image],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
