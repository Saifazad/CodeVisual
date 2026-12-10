"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Flame, Sparkles, Trophy, Zap } from "lucide-react";
import { PRACTICE_PROBLEMS } from "@/data/curriculum";
import { getUserRank, useProgress } from "@/lib/progress";

export function DailyChallengeBanner() {
  const { progress, hydrated } = useProgress();

  // Deterministic after mount via day-of-month, safe default before hydration.
  const dayIndex = hydrated
    ? new Date().getDate() % PRACTICE_PROBLEMS.length
    : 0;
  const potd = PRACTICE_PROBLEMS[dayIndex];
  const isSolved = progress.solvedProblems.includes(potd.id);
  const rank = getUserRank(progress.xp);

  return (
    <section className="relative overflow-hidden rounded-2xl cv-card-featured p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 bg-[radial-gradient(ellipse_at_top_left,_rgba(245,158,11,0.08),_transparent_50%),_radial-gradient(ellipse_at_bottom_right,_rgba(16,185,129,0.06),_transparent_50%)]">
      <div className="relative space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80 font-semibold">
            <Sparkles className="w-3 h-3 text-amber-600" />
            Problem of the Day (+50 XP)
          </span>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white border border-zinc-200 text-zinc-700">
            {potd.pattern} • {potd.difficulty}
          </span>
          {isSolved && (
            <span className="text-[11px] font-mono text-emerald-700 font-semibold">
              Completed Today ✓
            </span>
          )}
        </div>

        <h2 className="text-lg font-bold text-zinc-950 tracking-tight">
          #{potd.id}. {potd.title}
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 max-w-2xl">
          {potd.visualTip}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        {hydrated && (
          <div className="flex items-center gap-2 rounded-xl bg-white border border-zinc-200/90 px-3.5 py-2 font-mono text-xs shadow-2xs">
            <span className="inline-flex items-center gap-1 text-amber-600 font-semibold">
              <Flame className="w-3.5 h-3.5" />
              {progress.streakCount}d
            </span>
            <span className="text-zinc-300">|</span>
            <span className="inline-flex items-center gap-1 text-zinc-800 font-semibold">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              {progress.xp} XP
            </span>
            <span className="text-zinc-300 hidden sm:inline">|</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-emerald-700 font-semibold">
              <Trophy className="w-3.5 h-3.5" />
              {rank}
            </span>
          </div>
        )}

        <Link
          href={`/practice?problem=${potd.id}`}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl cv-btn-primary text-xs sm:text-sm font-semibold"
        >
          {isSolved ? "Review Solution" : "Solve Now"}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
