import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock } from "lucide-react";
import { findLessonBySlug, TRACKS } from "@/data/curriculum";
import { LessonExplanationSection } from "@/components/LessonExplanationSection";
import { MemoryVisualizer } from "@/components/MemoryVisualizer";
import { SlicingPlayground } from "@/components/SlicingPlayground";
import { SlidingWindowVisualizer } from "@/components/SlidingWindowVisualizer";
import { RecursionStackVisualizer } from "@/components/RecursionStackVisualizer";
import { VariablesMemoryVisualizer } from "@/components/VariablesMemoryVisualizer";
import { DictHashVisualizer } from "@/components/DictHashVisualizer";
import { SqlJoinsVisualizer } from "@/components/SqlJoinsVisualizer";
import { PythonConceptVisualizer } from "@/components/PythonConceptVisualizer";
import { CodePlayground } from "@/components/CodePlayground";
import { QuickQuiz } from "@/components/QuickQuiz";
import { LessonSidebar } from "@/components/LessonSidebar";
import {
  LessonMasteryBar,
  LessonProgressButton,
} from "@/components/LessonProgressButton";

async function LessonContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const found = findLessonBySlug(slug);

  if (!found) {
    notFound();
  }

  const { track, module: activeModule, lesson } = found;

  // Find next lesson in the same track
  const flatLessons = track.modules.flatMap((m) => m.lessons);
  const currentIdx = flatLessons.findIndex((l) => l.slug === lesson.slug);
  const nextLesson =
    currentIdx >= 0 && currentIdx < flatLessons.length - 1
      ? flatLessons[currentIdx + 1]
      : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <LessonSidebar
        trackTitle={track.title}
        modules={track.modules}
        currentSlug={lesson.slug}
      />

      {/* Main Interactive Lesson Area */}
      <article className="lg:col-span-9 space-y-6">
        {/* Modern Editorial Lesson Header */}
        <header className="rounded-2xl cv-card-featured p-5 sm:p-6 space-y-3.5 bg-white/95 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.06),_transparent_55%)]">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500">
            <Link href="/tracks" className="hover:text-zinc-950 transition">
              {track.title}
            </Link>
            <span className="text-zinc-300">/</span>
            <span className="text-zinc-800 font-medium">{activeModule.title}</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-[-0.025em]">
              {lesson.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                {lesson.difficulty}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-full bg-zinc-50 text-zinc-700 border border-zinc-200">
                <Clock className="w-3 h-3 text-zinc-500" />
                {lesson.readTime}
              </span>
              <LessonProgressButton lessonSlug={lesson.slug} />
            </div>
          </div>
        </header>

        {/* 3-Step Mastery Study Flow Bar */}
        <LessonMasteryBar
          lessonSlug={lesson.slug}
          previewOnly={lesson.previewOnly}
        />

        {/* Bilingual Human-Style Explanation (Hinglish & English) */}
        <div id="lesson-walkthrough" className="scroll-mt-24">
          <LessonExplanationSection
            explain={lesson.explain}
            lessonSlug={lesson.slug}
            codeLanguage={lesson.codeLanguage ?? "python"}
            previewOnly={lesson.previewOnly}
          />
        </div>

        {/* Lesson-Specific Interactive Visualizers */}
        {lesson.visualizer && (
          <div className="space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-700 font-semibold">
              Interactive Visual Trace
            </div>
            {lesson.visualizer === "memory-slicing" && (
              <div className="space-y-6">
                <MemoryVisualizer />
                <SlicingPlayground />
              </div>
            )}
            {lesson.visualizer === "sliding-window" && (
              <SlidingWindowVisualizer />
            )}
            {lesson.visualizer === "recursion-stack" && (
              <RecursionStackVisualizer />
            )}
            {lesson.visualizer === "variables" && (
              <VariablesMemoryVisualizer mode="variables" />
            )}
            {lesson.visualizer === "mutable" && (
              <VariablesMemoryVisualizer mode="mutable" />
            )}
            {lesson.visualizer === "dict-hash" && <DictHashVisualizer />}
            {lesson.visualizer === "sql-joins" && <SqlJoinsVisualizer />}
            {(lesson.visualizer === "oop-memory" ||
              lesson.visualizer === "decorator-flow" ||
              lesson.visualizer === "generator-yield" ||
              lesson.visualizer === "async-loop") && (
              <PythonConceptVisualizer mode={lesson.visualizer} />
            )}
          </div>
        )}

        {/* Embedded Language Playground */}
        <div id="lesson-playground" className="space-y-3 scroll-mt-24">
          <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-700 font-semibold">
            Hands-On Code Lab
          </div>
          <CodePlayground
            language={lesson.codeLanguage ?? "python"}
            previewOnly={lesson.previewOnly}
            initialCode={lesson.codeExample}
            expectedOutput={lesson.expectedOutput}
            storageKey={`lesson:${lesson.slug}`}
          />
        </div>

        {/* Lesson-Specific Micro-Quiz */}
        <div id="lesson-quiz" className="space-y-3 scroll-mt-24">
          <div className="text-[11px] font-mono uppercase tracking-wider text-amber-700 font-semibold">
            Quick Knowledge Check
          </div>
          <QuickQuiz lessonSlug={lesson.slug} quiz={lesson.quiz} />
        </div>

        {/* Bottom Navigation */}
        <div className="rounded-2xl cv-card px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/tracks"
            className="text-sm text-zinc-600 hover:text-zinc-950 font-medium transition"
          >
            ← All Modules
          </Link>
          {nextLesson ? (
            <Link
              href={`/learn/${nextLesson.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl cv-btn-primary text-sm font-semibold"
            >
              Next: {nextLesson.title}
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <Link
              href="/practice"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition shadow-sm"
            >
              Practice Problems →
            </Link>
          )}
        </div>
      </article>
    </div>
  );
}

export default function LearnLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Suspense
        fallback={
          <div className="cv-card p-8 text-sm text-zinc-600">
            Loading interactive lesson...
          </div>
        }
      >
        <LessonContent params={params} />
      </Suspense>
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const found = findLessonBySlug(slug);
  if (!found) {
    return { title: "Lesson Not Found" };
  }

  const { track, lesson } = found;
  return {
    title: lesson.title,
    description: `${lesson.summary} Includes Hinglish & English human explanation, interactive code lab, and quiz (${track.title}).`,
    openGraph: {
      title: `${lesson.title} | CodeVisual`,
      description: lesson.summary,
      type: "article",
    },
  };
}

export function generateStaticParams() {
  return TRACKS.flatMap((t) =>
    t.modules.flatMap((m) => m.lessons.map((l) => ({ slug: l.slug })))
  );
}
