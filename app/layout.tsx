import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import type { ReactNode } from "react";
import { THEME_COLOR, THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://opsagent.dev"),
  title: "OpsAgent: a nightly read-only check of your AWS account",
  description:
    "OpsAgent checks your AWS account every night, read-only, and tells you in plain words what is risky and how to fix it. Flat price per account.",
  // Everything outside (marketing) is private or transactional; that layout opts back in.
  robots: { index: false, follow: false },
};

// Downloaded at build and served from this origin, so no page asks Google for a font and the CSP needs no new host.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

// Dark is the default; the theme switch updates theme-color when another theme is chosen.
export const viewport: Viewport = { colorScheme: "dark light", themeColor: THEME_COLOR.dark };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head>
        {/* A static string of ours, no user input; the CSP already allows inline scripts (next.config.ts). */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
