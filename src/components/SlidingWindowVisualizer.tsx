"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";

interface WindowStep {
  activeLine: number;
  title: string;
  explanation: string;
  left: number;
  right: number;
  windowSum: number;
  best: number;
  addedIdx?: number;
  removedIdx?: number;
}

const NUMS = [2, 1, 5, 1, 3, 2];
const K = 3;

const CODE_LINES = [
  "nums = [2, 1, 5, 1, 3, 2]; k = 3",
  "window_sum = sum(nums[:k])",
  "best = window_sum",
  "for r in range(k, len(nums)):",
  "    window_sum += nums[r] - nums[r - k]",
  "    best = max(best, window_sum)",
];

const WINDOW_STEPS: WindowStep[] = [
  {
    activeLine: 1,
    title: "Initialize first window [0..2]",
    explanation:
      "Sum the first k = 3 elements (2 + 1 + 5 = 8). This sets our baseline window.",
    left: 0,
    right: 2,
    windowSum: 8,
    best: 8,
  },
  {
    activeLine: 4,
    title: "Slide right to index 3",
    explanation:
      "Instead of re-summing [1, 5, 1], add incoming nums[3] = 1 and subtract outgoing nums[0] = 2 → 8 + 1 - 2 = 7.",
    left: 1,
    right: 3,
    windowSum: 7,
    best: 8,
    addedIdx: 3,
    removedIdx: 0,
  },
  {
    activeLine: 4,
    title: "Slide right to index 4",
    explanation:
      "Add incoming nums[4] = 3 and subtract outgoing nums[1] = 1 → 7 + 3 - 1 = 9. New best found!",
    left: 2,
    right: 4,
    windowSum: 9,
    best: 9,
    addedIdx: 4,
    removedIdx: 1,
  },
  {
    activeLine: 5,
    title: "Slide right to index 5",
    explanation:
      "Add incoming nums[5] = 2 and subtract outgoing nums[2] = 5 → 9 + 2 - 5 = 6. Best remains 9.",
    left: 3,
    right: 5,
    windowSum: 6,
    best: 9,
    addedIdx: 5,
    removedIdx: 2,
  },
];

export function SlidingWindowVisualizer() {
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const step = WINDOW_STEPS[stepIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= WINDOW_STEPS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1700);
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <section className="cv-card overflow-hidden">
      <div className="px-5 py-3.5 border-b border-zinc-200 bg-zinc-50 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <h2 className="text-sm font-semibold text-zinc-950">
            Interactive Sliding Window Visualizer (k = {K})
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
            disabled={stepIdx === 0}
            aria-label="Previous step"
            className="p-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-400 disabled:opacity-40 transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (stepIdx === WINDOW_STEPS.length - 1) setStepIdx(0);
              setIsPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold transition"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                Auto-Play
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((s) => Math.min(WINDOW_STEPS.length - 1, s + 1));
            }}
            disabled={stepIdx === WINDOW_STEPS.length - 1}
            aria-label="Next step"
            className="p-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-400 disabled:opacity-40 transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            aria-label="Reset visualizer"
            className="p-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:border-zinc-400 transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Code Trace */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-zinc-200 p-4 bg-zinc-50 flex flex-col justify-between gap-4">
          <div className="rounded-xl bg-white border border-zinc-200 p-2.5 space-y-1 font-mono text-xs sm:text-sm">
            {CODE_LINES.map((line, idx) => {
              const isActive = idx === step.activeLine;
              return (
                <div
                  key={idx}
                  className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg transition ${
                    isActive
                      ? "bg-emerald-50 border border-emerald-200 text-zinc-950 font-semibold"
                      : "text-zinc-600"
                  }`}
                >
                  <span className="text-[11px] text-zinc-400 w-4 select-none">
                    {idx + 1}
                  </span>
                  <span className="whitespace-pre">{line}</span>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl bg-white border border-zinc-200 p-3.5 space-y-1">
            <div className="text-xs font-semibold text-zinc-950">
              Step {stepIdx + 1}/{WINDOW_STEPS.length}: {step.title}
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed">
              {step.explanation}
            </p>
          </div>
        </div>

        {/* Array & Pointer Window */}
        <div className="lg:col-span-7 p-5 space-y-5 flex flex-col justify-between bg-white">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {NUMS.map((val, idx) => {
              const inWindow = idx >= step.left && idx <= step.right;
              const isAdded = idx === step.addedIdx;
              const isRemoved = idx === step.removedIdx;

              return (
                <div key={idx} className="space-y-1.5 text-center">
                  <div className="text-[10px] font-mono text-zinc-500">
                    idx {idx}
                  </div>
                  <div
                    className={`rounded-xl py-3.5 border font-mono text-base font-bold transition-all ${
                      isAdded
                        ? "bg-emerald-50 border-emerald-400 text-emerald-900 scale-105 shadow-xs"
                        : inWindow
                        ? "bg-amber-50 border-amber-400 text-amber-950"
                        : isRemoved
                        ? "bg-rose-50 border-rose-300 text-rose-700"
                        : "bg-zinc-50 border-zinc-200 text-zinc-400"
                    }`}
                  >
                    {val}
                  </div>
                  <div className="h-5 flex items-center justify-center gap-1 text-[10px] font-mono">
                    {idx === step.left && (
                      <span className="px-1.5 py-0.5 rounded bg-zinc-200 text-zinc-900 font-semibold">
                        L
                      </span>
                    )}
                    {idx === step.right && (
                      <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">
                        R
                      </span>
                    )}
                    {isRemoved && (
                      <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 font-semibold">
                        -{val}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-200">
            <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3">
              <div className="text-[11px] font-mono text-zinc-500">
                Current window_sum
              </div>
              <div className="text-xl font-bold font-mono text-zinc-950 mt-0.5">
                {step.windowSum}
              </div>
            </div>
            <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3">
              <div className="text-[11px] font-mono text-emerald-800">
                Best Max Sum
              </div>
              <div className="text-xl font-bold font-mono text-emerald-700 mt-0.5">
                {step.best}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
