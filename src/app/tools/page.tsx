import { Suspense } from "react";
import type { Metadata } from "next";
import { SlidersHorizontal } from "lucide-react";
import { DsaToolsStudio } from "@/components/tools/DsaToolsStudio";

export const metadata: Metadata = {
  title: "Interactive DSA & Algorithm Visualizer",
  description:
    "Visualize Quick Sort, Merge Sort, Binary Search, Linked Lists, Binary Trees, Recursion Stack, and run Python 3 in-browser.",
};

export default function ToolsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-700 font-semibold">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            INTERACTIVE DSA &amp; ALGORITHM VISUALIZER
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
            Visual Algorithm Studio &amp; Sandbox
          </h1>
          <p className="text-sm text-zinc-600 max-w-2xl">
            Step through sorting, searching, linked lists, trees, and recursion
            with synchronized Python line highlighting and live complexity stats.
          </p>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl bg-white border border-zinc-200 p-8 text-sm text-zinc-500">
            Loading algorithm visualizer studio...
          </div>
        }
      >
        <DsaToolsStudio />
      </Suspense>
    </div>
  );
}
