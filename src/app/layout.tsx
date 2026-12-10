import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://codevisual.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CodeVisual — Learn Coding & DSA Visually (Hinglish + English)",
    template: "%s | CodeVisual",
  },
  description:
    "Interactive visual-first platform for Python, JavaScript, Java, C, C++, MySQL, and DSA with step-by-step memory diagrams, Hinglish & English mentor guides, and live in-browser coding.",
  keywords: [
    "Python tutorial in Hinglish",
    "Visual DSA",
    "Python memory visualizer",
    "JavaScript tutorial",
    "Java C C++ MySQL tutorials",
    "Coding practice online",
  ],
  openGraph: {
    title: "CodeVisual — Learn Coding & DSA Visually",
    description:
      "Understand Python, JavaScript, Java, C, C++, MySQL & DSA with interactive diagrams and Hinglish + English explanations.",
    type: "website",
    siteName: "CodeVisual",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-zinc-950 selection:bg-zinc-950 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-zinc-950/[0.07] bg-white/85 backdrop-blur-md py-10 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-600">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg cv-btn-primary font-mono text-xs font-bold">
                CV
              </span>
              <span className="font-semibold text-zinc-950 tracking-tight">
                CodeVisual
              </span>
              <span className="text-zinc-300">•</span>
              <span className="text-xs text-zinc-600">
                Visual-First CS &amp; Coding Platform
              </span>
            </div>
            <p className="text-xs text-zinc-500">
              Built for clarity — interactive diagrams, Hinglish + English guides, zero ads.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
