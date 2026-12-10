"use client";

import React, { useState } from "react";
import { Play, RotateCcw, StepForward, ChevronLeft } from "lucide-react";

const HERO_STEPS = [
  {
    line: 1,
    activeIndex: -1,
    total: 0,
    x: null as number | null,
    note: "Initialize `nums` list and set accumulator `total = 0`.",
  },
  {
    line: 3,
    activeIndex: 0,
    total: 4,
    x: 4,
    note: "Iteration 1: pointer picks `nums[0] = 4`, adds to `total` → `4`.",
  },
  {
    line: 3,
    activeIndex: 1,
    total: 11,
    x: 7,
    note: "Iteration 2: pointer advances to `nums[1] = 7`, `total` becomes `11`.",
  },
  {
    line: 3,
    activeIndex: 2,
    total: 13,
    x: 2,
    note: "Iteration 3: `nums[2] = 2` added, `total` updates to `13`.",
  },
  {
    line: 3,
    activeIndex: 3,
    total: 22,
    x: 9,
    note: "Iteration 4: final element `9` added, loop finishes with `total = 22`.",
  },
];

const CODE_LINES = [
  <>
    <span className="text-sky-700 font-semibold">nums</span>{" "}
    <span className="text-zinc-500">=</span>{" "}
    <span className="text-zinc-600">[</span>
    <span className="text-amber-700">4</span>,{" "}
    <span className="text-amber-700">7</span>,{" "}
    <span className="text-amber-700">2</span>,{" "}
    <span className="text-amber-700">9</span>
    <span className="text-zinc-600">]</span>
  </>,
  <>
    <span className="text-sky-700 font-semibold">total</span>{" "}
    <span className="text-zinc-500">=</span>{" "}
    <span className="text-amber-700">0</span>
  </>,
  <>
    <span className="text-purple-700 font-semibold">for</span>{" "}
    <span className="text-sky-700 font-semibold">x</span>{" "}
    <span className="text-purple-700 font-semibold">in</span>{" "}
    <span className="text-sky-700 font-semibold">nums</span>:
  </>,
  <>
    {"    "}
    <span className="text-sky-700 font-semibold">total</span>{" "}
    <span className="text-zinc-500">+=</span>{" "}
    <span className="text-sky-700 font-semibold">x</span>
  </>,
  <>
    <span className="text-emerald-700 font-semibold">print</span>(
    <span className="text-sky-700 font-semibold">total</span>){"  "}
    <span className="text-zinc-400 italic"># → 22</span>
  </>,
];

export function HeroMiniVisualizer() {
  const [step, setStep] = useState(1);
  const current = HERO_STEPS[step];
  const nums = [4, 7, 2, 9];

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-emerald-500/10 via-zinc-200/40 to-amber-500/10 blur-2xl pointer-events-none"
      />
      <div className="relative rounded-2xl cv-card-featured overflow-hidden">
        <div className="px-4 py-3 border-b border-zinc-200/80 flex items-center justify-between bg-zinc-50/90">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 text-xs font-mono text-zinc-600 font-medium">
              loop_trace.py — Live Step Preview
            </span>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white text-zinc-700 border border-zinc-200/90 shadow-2xs">
            Step {step + 1}/{HERO_STEPS.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80">
          {/* Clean Light Studio Code Pane */}
          <div className="p-4 bg-zinc-50/75 flex flex-col justify-between">
            <div className="font-mono text-xs sm:text-[13px] space-y-1">
              {CODE_LINES.map((lineNode, idx) => {
                const isHighlighted = idx === current.line;
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 px-2.5 py-1.5 rounded-lg transition-all ${
                      isHighlighted
                        ? "bg-emerald-50 border-l-2 border-emerald-600 text-zinc-950 shadow-2xs"
                        : "text-zinc-700 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <span
                      className={`text-[11px] w-3 select-none font-mono ${
                        isHighlighted ? "text-emerald-700 font-bold" : "text-zinc-400"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <pre className="whitespace-pre font-mono">{lineNode}</pre>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-zinc-700 bg-white border border-zinc-200/90 rounded-xl p-3 leading-relaxed shadow-2xs">
              {current.note}
            </p>
          </div>

          {/* Crisp light visual memory state side */}
          <div className="p-4 flex flex-col justify-between gap-4 bg-white">
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">
                  List Memory (`nums`)
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-500 border border-zinc-200/80">
                  0x7f1a
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {nums.map((val, idx) => {
                  const isActive = current.activeIndex === idx;
                  const isVisited = current.activeIndex > idx;
                  return (
                    <div key={idx} className="flex flex-col items-center">
                      <span className="text-[10px] font-mono text-zinc-400 mb-1">
                        [{idx}]
                      </span>
                      <div
                        className={`w-full py-2.5 rounded-xl border text-center font-mono text-sm font-semibold transition-all duration-200 ${
                          isActive
                            ? "bg-amber-50 border-amber-400 text-amber-800 scale-105 ring-2 ring-amber-400/25 shadow-sm"
                            : isVisited
                            ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                            : "bg-zinc-50/80 border-zinc-200 text-zinc-800"
                        }`}
                      >
                        {val}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-amber-50/50 border border-amber-200/70 p-2.5">
                <div className="text-[11px] font-mono text-zinc-500">pointer x</div>
                <div className="text-base font-mono font-bold text-amber-700 mt-0.5">
                  {current.x === null ? "—" : current.x}
                </div>
              </div>
              <div className="rounded-xl bg-emerald-50/50 border border-emerald-200/70 p-2.5">
                <div className="text-[11px] font-mono text-zinc-500">total sum</div>
                <div className="text-base font-mono font-bold text-emerald-700 mt-0.5">
                  {current.total}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="px-4 py-2.5 border-t border-zinc-200 bg-zinc-50 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-600 hover:text-zinc-950 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-white border border-zinc-200 text-zinc-700 disabled:opacity-40 hover:border-zinc-400 transition"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={() =>
                setStep((s) => (s < HERO_STEPS.length - 1 ? s + 1 : 0))
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold cv-btn-primary"
            >
              {step < HERO_STEPS.length - 1 ? (
                <>
                  Next Step
                  <StepForward className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  Replay
                  <Play className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
