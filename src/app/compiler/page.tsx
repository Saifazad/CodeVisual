import { Suspense } from "react";
import type { Metadata } from "next";
import { Terminal } from "lucide-react";
import { OnlineCompilerIDE } from "@/components/compiler/OnlineCompilerIDE";

export const metadata: Metadata = {
  title: "Online Multi-Language Compiler (Python, Java, C++, JS, SQL)",
  description:
    "Write, compile, and share Python, JavaScript, TypeScript, HTML/CSS, Java, C, C++, SQL, Go, Rust, PHP, and Ruby code in a VS Code-powered browser IDE.",
};

export default function CompilerPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2.5">
          <Terminal className="w-4 h-4 text-emerald-600" />
          <h1 className="text-base sm:text-lg font-bold text-zinc-950 tracking-tight">
            CodeVisual Studio — Online Compiler
          </h1>
        </div>
        <span className="text-[11px] font-mono text-zinc-500">
          12 Languages • Monaco IDE • Live Output
        </span>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl cv-card p-8 text-sm text-zinc-500">
            Loading online compiler IDE...
          </div>
        }
      >
        <OnlineCompilerIDE initialLang="python" routeBase="/compiler" />
      </Suspense>
    </div>
  );
}
