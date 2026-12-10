import { Suspense } from "react";
import { BookOpen } from "lucide-react";
import { TutorialsCatalog } from "@/components/TutorialsCatalog";

export default function LearnIndexPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-2 border-b border-zinc-200 pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-600 uppercase tracking-wider font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          ALL PROGRAMMING TUTORIALS
        </div>
        <h1 className="text-3xl font-bold text-zinc-950 tracking-tight">
          Tutorials Hub — Python, JavaScript, Java, C, C++ & MySQL
        </h1>
        <p className="text-sm text-zinc-600 max-w-2xl">
          Every tutorial includes human-style explanations in Hinglish and
          English, interactive code examples, and quick quizzes.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="cv-card p-8 text-sm text-zinc-600">
            Loading tutorials catalog...
          </div>
        }
      >
        <TutorialsCatalog />
      </Suspense>
    </div>
  );
}
