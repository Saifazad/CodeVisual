"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";

interface StackFrame {
  call: string;
  n: number;
  waitingExpr: string;
  returnValue?: string;
}

interface StackStep {
  activeLine: number;
  phase: "Push" | "Base Case" | "Unwind";
  title: string;
  explanation: string;
  frames: StackFrame[];
}

const CODE_LINES = [
  "def fact(n):",
  "    if n <= 1:",
  "        return 1",
  "    return n * fact(n - 1)",
  "",
  "result = fact(4)",
];

const STACK_STEPS: StackStep[] = [
  {
    activeLine: 5,
    phase: "Push",
    title: "Call fact(4)",
    explanation:
      "Execution starts at fact(4). It pauses at `4 * fact(3)` and pushes frame n=4 onto the call stack.",
    frames: [{ call: "fact(4)", n: 4, waitingExpr: "4 * fact(3)" }],
  },
  {
    activeLine: 3,
    phase: "Push",
    title: "Push fact(3)",
    explanation:
      "n=3 is not <= 1, so fact(3) waits on `3 * fact(2)` and pushes another frame on top.",
    frames: [
      { call: "fact(4)", n: 4, waitingExpr: "4 * fact(3)" },
      { call: "fact(3)", n: 3, waitingExpr: "3 * fact(2)" },
    ],
  },
  {
    activeLine: 3,
    phase: "Push",
    title: "Push fact(2)",
    explanation:
      "fact(2) waits on `2 * fact(1)`. Stack depth is now 3 frames.",
    frames: [
      { call: "fact(4)", n: 4, waitingExpr: "4 * fact(3)" },
      { call: "fact(3)", n: 3, waitingExpr: "3 * fact(2)" },
      { call: "fact(2)", n: 2, waitingExpr: "2 * fact(1)" },
    ],
  },
  {
    activeLine: 2,
    phase: "Base Case",
    title: "Base case reached at fact(1)",
    explanation:
      "n <= 1 is True! fact(1) does not recurse further and returns 1 immediately.",
    frames: [
      { call: "fact(4)", n: 4, waitingExpr: "4 * fact(3)" },
      { call: "fact(3)", n: 3, waitingExpr: "3 * fact(2)" },
      { call: "fact(2)", n: 2, waitingExpr: "2 * fact(1)" },
      { call: "fact(1)", n: 1, waitingExpr: "return 1", returnValue: "1" },
    ],
  },
  {
    activeLine: 3,
    phase: "Unwind",
    title: "fact(2) resumes & returns 2",
    explanation:
      "fact(1) popped and handed back 1. Now fact(2) computes 2 * 1 = 2.",
    frames: [
      { call: "fact(4)", n: 4, waitingExpr: "4 * fact(3)" },
      { call: "fact(3)", n: 3, waitingExpr: "3 * fact(2)" },
      { call: "fact(2)", n: 2, waitingExpr: "2 * 1", returnValue: "2" },
    ],
  },
  {
    activeLine: 3,
    phase: "Unwind",
    title: "fact(3) resumes & returns 6",
    explanation: "fact(3) receives 2 from fact(2) and returns 3 * 2 = 6.",
    frames: [
      { call: "fact(4)", n: 4, waitingExpr: "4 * fact(3)" },
      { call: "fact(3)", n: 3, waitingExpr: "3 * 2", returnValue: "6" },
    ],
  },
  {
    activeLine: 5,
    phase: "Unwind",
    title: "fact(4) completes with 24",
    explanation:
      "fact(4) receives 6, computes 4 * 6 = 24, and assigns result = 24.",
    frames: [
      { call: "fact(4)", n: 4, waitingExpr: "4 * 6", returnValue: "24" },
    ],
  },
];

export function RecursionStackVisualizer() {
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const step = STACK_STEPS[stepIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= STACK_STEPS.length - 1) {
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
          <Layers className="w-4 h-4 text-zinc-700" />
          <h2 className="text-sm font-semibold text-zinc-950">
            Interactive Call Stack Visualizer (`fact(4)`)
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
              if (stepIdx === STACK_STEPS.length - 1) setStepIdx(0);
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
              setStepIdx((s) => Math.min(STACK_STEPS.length - 1, s + 1));
            }}
            disabled={stepIdx === STACK_STEPS.length - 1}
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
                  <span className="whitespace-pre">{line || " "}</span>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl bg-white border border-zinc-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-zinc-950">
                Step {stepIdx + 1}/{STACK_STEPS.length}: {step.title}
              </span>
              <span
                className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-semibold ${
                  step.phase === "Base Case"
                    ? "bg-amber-50 border border-amber-200 text-amber-800"
                    : step.phase === "Unwind"
                    ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
                    : "bg-zinc-100 border border-zinc-200 text-zinc-800"
                }`}
              >
                {step.phase}
              </span>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed">
              {step.explanation}
            </p>
          </div>
        </div>

        {/* Call Stack Tower (Top frame rendered at top) */}
        <div className="lg:col-span-7 p-5 flex flex-col justify-between gap-4 bg-white">
          <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-semibold">
            Call Stack (Top of Stack ↑ — Depth: {step.frames.length})
          </div>

          <div className="flex flex-col-reverse gap-2.5 min-h-[210px] justify-start">
            {step.frames.map((frame, idx) => {
              const isTop = idx === step.frames.length - 1;
              return (
                <div
                  key={frame.call}
                  className={`rounded-xl px-4 py-3 border flex flex-wrap items-center justify-between gap-2 transition-all ${
                    frame.returnValue
                      ? "bg-emerald-50 border-emerald-400 text-emerald-950"
                      : isTop
                      ? "bg-amber-50 border-amber-400 text-zinc-950 shadow-xs"
                      : "bg-zinc-50 border-zinc-200 text-zinc-700"
                  }`}
                >
                  <div className="flex items-center gap-3 font-mono text-xs sm:text-sm">
                    <span className="font-bold">{frame.call}</span>
                    <span className="text-zinc-500">n = {frame.n}</span>
                  </div>
                  <div className="font-mono text-xs flex items-center gap-2">
                    <span className="text-zinc-600">{frame.waitingExpr}</span>
                    {frame.returnValue && (
                      <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-semibold">
                        → {frame.returnValue}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
