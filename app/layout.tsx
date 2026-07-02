import type { Metadata, Viewport } from "next";
import { ViewTransitions } from "next-view-transitions";

import { Providers } from "@/app/providers";
import { CustomCursor } from "@/components/portfolio/custom-cursor";
import { HoverPreviewLayer } from "@/components/portfolio/hover-preview";
import { Spotlight } from "@/components/portfolio/spotlight";

import "./globals.css";

export const metadata: Metadata = {
  title: "王成旭 | Full-Stack Developer",
  description:
    "王成旭的沉浸式作品集，聚焦嵌入式、AI 应用、物联网与全栈交付能力。",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { color: "#0a0a0a", media: "(prefers-color-scheme: dark)" },
    { color: "#f8f4ef", media: "(prefers-color-scheme: light)" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="zh-CN" suppressHydrationWarning>
        <body className="bg-background font-sans text-foreground antialiased">
          <a
            className="interactive-focus fixed left-4 top-4 z-[140] -translate-y-20 rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground shadow-glow transition-transform focus-visible:translate-y-0"
            href="#main-content"
          >
            跳到主要内容
          </a>
          <Providers>{children}</Providers>
          <Spotlight />
          <HoverPreviewLayer />
          <CustomCursor />
        </body>
      </html>
    </ViewTransitions>
  );
}
