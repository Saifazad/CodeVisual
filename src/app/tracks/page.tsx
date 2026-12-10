import { Suspense } from "react";
import Link from "next/link";
import { Map, Sparkles } from "lucide-react";
import { TracksExplorer } from "@/components/TracksExplorer";

export default function TracksPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500">
            <Map className="w-3.5 h-3.5 text-emerald-600" />
            GUIDED LEARNING ROADMAPS
          </div>
          <h1 className="text-3xl font-bold text-zinc-950 tracking-tight">
            Structured Learning Tracks
          </h1>
          <p className="text-sm text-zinc-600 max-w-2xl">
            Follow ordered modules with interactive diagrams, hands-on coding
            playgrounds, and quick quizzes — your progress saves automatically in
            this browser.
          </p>
        </div>

        <Link
          href="/learn/python-lists-slicing"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-semibold transition shadow-sm"
        >
          <Sparkles className="w-4 h-4" />
          Resume: Python Lists &amp; Slicing
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl bg-white border border-zinc-200 p-8 text-sm text-zinc-500">
            Loading learning tracks...
          </div>
        }
      >
        <TracksExplorer />
      </Suspense>
    </div>
  );
}
