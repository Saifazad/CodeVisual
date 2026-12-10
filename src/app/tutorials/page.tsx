import { Suspense } from "react";
import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { TutorialsCatalog } from "@/components/TutorialsCatalog";

export const metadata: Metadata = {
  title: "All Tutorials — Python, JavaScript, Java, C, C++ & MySQL",
  description:
    "Browse 50+ interactive coding tutorials in Hinglish and English covering Python, JavaScript, Java, C, C++, MySQL, and DSA.",
};

export default function TutorialsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-2 border-b border-zinc-200 pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500">
          <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
          ALL PROGRAMMING TUTORIALS
        </div>
        <h1 className="text-3xl font-bold text-zinc-950 tracking-tight">
          Tutorials Hub — Python, JavaScript, Java, C, C++ &amp; MySQL
        </h1>
        <p className="text-sm text-zinc-600 max-w-2xl">
          Pick any language or topic below. Every tutorial includes human-style
          explanations in both Hinglish and English, interactive code examples,
          and quick quizzes.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl bg-white border border-zinc-200 p-8 text-sm text-zinc-500">
            Loading tutorials catalog...
          </div>
        }
      >
        <TutorialsCatalog />
      </Suspense>
    </div>
  );
}
