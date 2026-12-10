"use client";

import React from "react";
import { BookOpen, CheckCircle2, Circle, HelpCircle, Play } from "lucide-react";
import { toggleLessonComplete, useProgress } from "@/lib/progress";

interface LessonProgressButtonProps {
  lessonSlug: string;
}

export function LessonProgressButton({
  lessonSlug,
}: LessonProgressButtonProps) {
  const { progress } = useProgress();
  const completed = progress.completedLessons.includes(lessonSlug);

  return (
    <button
      type="button"
      onClick={() => toggleLessonComplete(lessonSlug)}
      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition ${
        completed
          ? "bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100"
          : "bg-white text-zinc-700 border-zinc-300 hover:border-zinc-950 hover:text-zinc-950"
      }`}
    >
      {completed ? (
        <>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          Completed
        </>
      ) : (
        <>
          <Circle className="w-3.5 h-3.5 text-zinc-400" />
          Mark Complete
        </>
      )}
    </button>
  );
}

/** 3-Step study mastery checklist bar synced with localStorage XP. */
export function LessonMasteryBar({
  lessonSlug,
  previewOnly = false,
}: {
  lessonSlug: string;
  previewOnly?: boolean;
}) {
  const { progress } = useProgress();
  const isHinglish = progress.preferredLang === "hinglish";
  const codeRan = progress.codeRunLessons.includes(lessonSlug);
  const quizPassed = progress.quizPassedLessons.includes(lessonSlug);
  const completed = progress.completedLessons.includes(lessonSlug);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="cv-card px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mr-1">
          Study Flow:
        </span>

        <button
          type="button"
          onClick={() => scrollTo("lesson-walkthrough")}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-100 text-zinc-950 border border-zinc-200 font-medium hover:border-zinc-300 transition"
        >
          <BookOpen className="w-3.5 h-3.5 text-zinc-700" />
          <span>1. Concept &amp; Why</span>
        </button>

        <span className="text-zinc-300">→</span>

        <button
          type="button"
          onClick={() => scrollTo("lesson-playground")}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition ${
            codeRan
              ? "bg-emerald-50 text-emerald-800 border-emerald-300 font-semibold"
              : "bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400"
          }`}
        >
          {codeRan ? (
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          ) : (
            <Play className="w-3 h-3 text-amber-600" />
          )}
          <span>
            {previewOnly
              ? "2. Code Preview"
              : isHinglish
              ? "2. Code Lab Run"
              : "2. Run Code Lab"}
          </span>
          {!previewOnly && !codeRan && (
            <span className="text-[10px] font-mono text-amber-700 font-semibold">
              +10 XP
            </span>
          )}
        </button>

        <span className="text-zinc-300">→</span>

        <button
          type="button"
          onClick={() => scrollTo("lesson-quiz")}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition ${
            quizPassed
              ? "bg-emerald-50 text-emerald-800 border-emerald-300 font-semibold"
              : "bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400"
          }`}
        >
          {quizPassed ? (
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          ) : (
            <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
          )}
          <span>{isHinglish ? "3. Quick Quiz" : "3. Quiz Check"}</span>
          {!quizPassed && (
            <span className="text-[10px] font-mono text-amber-700 font-semibold">
              +15 XP
            </span>
          )}
        </button>
      </div>

      <span className="text-[11px] font-mono text-zinc-500 font-semibold">
        {completed
          ? "✓ Lesson Mastered"
          : `${Number(codeRan) + Number(quizPassed) + 1}/3`}
      </span>
    </div>
  );
}
