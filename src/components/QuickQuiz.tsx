"use client";

import React from "react";
import { CheckCircle2, HelpCircle, XCircle } from "lucide-react";
import type { LessonQuiz } from "@/data/curriculum";
import { recordQuizAnswer, useProgress } from "@/lib/progress";

interface QuickQuizProps {
  lessonSlug: string;
  quiz: LessonQuiz;
}

export function QuickQuiz({ lessonSlug, quiz }: QuickQuizProps) {
  const { progress } = useProgress();
  const selected = progress.quizAnswers[lessonSlug] ?? null;
  const alreadyPassed = progress.quizPassedLessons.includes(lessonSlug);

  function handleSelect(optionId: string) {
    recordQuizAnswer(lessonSlug, optionId, optionId === quiz.correctId);
  }

  return (
    <section className="rounded-2xl cv-card p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-amber-600" />
          <h2 className="text-sm font-semibold text-zinc-950">{quiz.prompt}</h2>
        </div>

        {alreadyPassed && (
          <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
            <CheckCircle2 className="w-3 h-3" />
            Passed
          </span>
        )}
      </div>

      <pre className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 font-mono text-xs sm:text-sm text-zinc-900 overflow-x-auto">
        {quiz.code}
      </pre>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {quiz.options.map((opt) => {
          const isPicked = selected === opt.id;
          const isRight = opt.id === quiz.correctId;
          let styles =
            "bg-zinc-50 border-zinc-200 text-zinc-800 hover:border-zinc-400 hover:bg-white";
          if (selected) {
            if (isRight) {
              styles = "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold";
            } else if (isPicked) {
              styles = "bg-rose-50 border-rose-400 text-rose-900";
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              className={`flex items-center justify-between px-4 py-2.5 rounded-xl border font-mono text-xs sm:text-sm transition ${styles}`}
            >
              <span>{opt.label}</span>
              {selected && isRight && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              {selected && isPicked && !isRight && (
                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {selected && (
        <div
          className={`rounded-xl p-3.5 text-xs sm:text-sm border ${
            selected === quiz.correctId
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-amber-50 border-amber-200 text-amber-950"
          }`}
        >
          {progress.preferredLang === "hinglish" ? (
            <span>
              {selected === quiz.correctId
                ? quiz.explanationCorrectHinglish
                : quiz.explanationWrongHinglish}
            </span>
          ) : (
            <span>
              <strong>
                {selected === quiz.correctId ? "Spot on!" : "Not quite!"}
              </strong>{" "}
              {selected === quiz.correctId
                ? quiz.explanationCorrect
                : quiz.explanationWrong}
            </span>
          )}
        </div>
      )}
    </section>
  );
}
