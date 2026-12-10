import { Suspense } from "react";
import type { Metadata } from "next";
import { Code2 } from "lucide-react";
import { PracticeWorkspace } from "@/components/PracticeWorkspace";
import { DailyChallengeBanner } from "@/components/DailyChallengeBanner";

export const metadata: Metadata = {
  title: "Coding Practice Arena — Visual Pattern Sheet",
  description:
    "Solve curated Hash Map, Sliding Window, and DP problems with visual hints and live in-browser Python test-case verification.",
};

export default function PracticePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-700 font-semibold">
            <Code2 className="w-3.5 h-3.5" />
            PATTERN-BASED PRACTICE ARENA
          </div>
          <h1 className="text-3xl font-bold text-zinc-950 tracking-tight">
            Coding Practice Sheet
          </h1>
          <p className="text-sm text-zinc-600">
            Select a problem to view its visual pattern tip and verify your
            Python solution against live in-browser test cases.
          </p>
        </div>
      </div>

      <DailyChallengeBanner />

      <Suspense
        fallback={
          <div className="rounded-2xl bg-white border border-zinc-200 p-8 text-sm text-zinc-500">
            Loading practice problems...
          </div>
        }
      >
        <PracticeWorkspace />
      </Suspense>
    </div>
  );
}
