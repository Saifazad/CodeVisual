"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Sparkles, Tag } from "lucide-react";
import { PRACTICE_PROBLEMS } from "@/data/curriculum";
import { LivePythonRunner } from "@/components/LivePythonRunner";
import { markProblemSolved, useProgress } from "@/lib/progress";

type DifficultyFilter = "All" | "Easy" | "Medium" | "Hard";

export function PracticeWorkspace() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const problemParam = Number(searchParams.get("problem"));
  const { progress } = useProgress();

  const [difficultyFilter, setDifficultyFilter] =
    useState<DifficultyFilter>("All");
  const [patternFilter, setPatternFilter] = useState<string>("All");

  const patterns = useMemo(
    () => ["All", ...Array.from(new Set(PRACTICE_PROBLEMS.map((p) => p.pattern)))],
    []
  );

  const filteredProblems = useMemo(() => {
    return PRACTICE_PROBLEMS.filter((p) => {
      const diffOk =
        difficultyFilter === "All" || p.difficulty === difficultyFilter;
      const patOk = patternFilter === "All" || p.pattern === patternFilter;
      return diffOk && patOk;
    });
  }, [difficultyFilter, patternFilter]);

  const urlMatched = PRACTICE_PROBLEMS.find((p) => p.id === problemParam);
  const selectedId = urlMatched?.id ?? PRACTICE_PROBLEMS[1].id;
  const active =
    PRACTICE_PROBLEMS.find((p) => p.id === selectedId) ?? PRACTICE_PROBLEMS[0];

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["All", "Easy", "Medium", "Hard"] as DifficultyFilter[]).map(
            (diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setDifficultyFilter(diff)}
                className={`px-3 py-1 rounded-lg text-xs font-mono border transition ${
                  difficultyFilter === diff
                    ? "bg-zinc-950 text-white border-zinc-950 font-semibold"
                    : "bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-950"
                }`}
              >
                {diff}
              </button>
            )
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {patterns.map((pat) => (
            <button
              key={pat}
              type="button"
              onClick={() => setPatternFilter(pat)}
              className={`px-3 py-1 rounded-lg text-xs font-mono border transition ${
                patternFilter === pat
                  ? "bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold"
                  : "bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-950"
              }`}
            >
              {pat}
            </button>
          ))}
        </div>
      </div>

      {/* Problem Picker Table */}
      <div className="cv-card overflow-hidden">
        <div className="grid grid-cols-12 px-5 py-3 border-b border-zinc-200 bg-zinc-50 text-[11px] font-mono uppercase text-zinc-500 font-semibold">
          <div className="col-span-6">Problem</div>
          <div className="col-span-3">Pattern</div>
          <div className="col-span-2">Difficulty</div>
          <div className="col-span-1 text-right">Acc.</div>
        </div>
        <div className="divide-y divide-zinc-200">
          {filteredProblems.length === 0 ? (
            <div className="px-5 py-6 text-center text-xs text-zinc-500">
              No problems match the selected filters.
            </div>
          ) : (
            filteredProblems.map((prob) => {
              const isSelected = prob.id === active.id;
              const isSolved = progress.solvedProblems.includes(prob.id);
              return (
                <button
                  key={prob.id}
                  type="button"
                  onClick={() =>
                    router.replace(`/practice?problem=${prob.id}`, {
                      scroll: false,
                    })
                  }
                  className={`w-full text-left grid grid-cols-12 items-center px-5 py-3.5 text-sm transition ${
                    isSelected
                      ? "bg-zinc-100 text-zinc-950"
                      : "hover:bg-zinc-50 text-zinc-700"
                  }`}
                >
                  <div className="col-span-6 font-medium truncate pr-2 flex items-center gap-2 text-zinc-950">
                    {isSolved && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    <span className="truncate">
                      {prob.id}. {prob.title}
                    </span>
                  </div>
                  <div className="col-span-3">
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-zinc-100 border border-zinc-200 text-zinc-700">
                      {prob.pattern}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span
                      className={`text-xs font-mono font-medium ${
                        prob.difficulty === "Easy"
                          ? "text-emerald-700"
                          : prob.difficulty === "Medium"
                          ? "text-amber-700"
                          : "text-rose-700"
                      }`}
                    >
                      {prob.difficulty}
                    </span>
                  </div>
                  <div className="col-span-1 text-right font-mono text-xs text-zinc-500">
                    {prob.acceptance}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Active Problem Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 cv-card p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-zinc-950 tracking-tight">
              {active.id}. {active.title}
            </h2>
            {progress.solvedProblems.includes(active.id) && (
              <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                <CheckCircle2 className="w-3 h-3" />
                Solved
              </span>
            )}
          </div>

          <p className="text-sm text-zinc-700 leading-relaxed">
            {active.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {active.companies.map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-100 border border-zinc-200 text-zinc-600"
              >
                <Tag className="w-3 h-3 text-zinc-500" />
                {c}
              </span>
            ))}
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-950">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Visual Pattern Hint ({active.pattern})
            </div>
            <p className="text-sm text-amber-900 leading-relaxed">
              {active.visualTip}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <LivePythonRunner
            key={active.id}
            initialCode={active.starterCode}
            storageKey={`practice:${active.id}`}
            title={`Solution Sandbox — ${active.title}`}
            testCases={active.testCases}
            onAllTestsPassed={() => markProblemSolved(active.id)}
          />
        </div>
      </div>
    </div>
  );
}
