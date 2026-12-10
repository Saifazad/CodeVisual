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

interface TraceStep {
  activeLine: number;
  title: string;
  explanation: string;
  variables: Array<{
    name: string;
    targetId: "heap-main" | "heap-slice";
    highlight?: boolean;
  }>;
  heapMain: number[];
  heapSlice: number[] | null;
  highlightMutation?: boolean;
}

const CODE_LINES = [
  "a = [10, 20, 30]",
  "b = a",
  "b.append(40)",
  "c = a[1:3]",
];

const TRACE_STEPS: TraceStep[] = [
  {
    activeLine: 0,
    title: "Create list object & bind `a`",
    explanation:
      "Python allocates a new list `[10, 20, 30]` in heap memory and points variable label `a` to it.",
    variables: [{ name: "a", targetId: "heap-main", highlight: true }],
    heapMain: [10, 20, 30],
    heapSlice: null,
  },
  {
    activeLine: 1,
    title: "Alias assignment (`b = a`)",
    explanation:
      "`b = a` does NOT duplicate the list! It creates a second label `b` pointing to the exact same heap object.",
    variables: [
      { name: "a", targetId: "heap-main" },
      { name: "b", targetId: "heap-main", highlight: true },
    ],
    heapMain: [10, 20, 30],
    heapSlice: null,
  },
  {
    activeLine: 2,
    title: "In-place mutation (`b.append(40)`)",
    explanation:
      "Modifying through `b` mutates the shared list object, so reading `a` also reflects `40`!",
    variables: [
      { name: "a", targetId: "heap-main" },
      { name: "b", targetId: "heap-main", highlight: true },
    ],
    heapMain: [10, 20, 30, 40],
    heapSlice: null,
    highlightMutation: true,
  },
  {
    activeLine: 3,
    title: "Slicing creates a NEW list (`c = a[1:3]`)",
    explanation:
      "Slicing copies elements at indices 1 and 2 (`20, 30`) into a brand-new list object in memory, leaving `a` and `b` untouched.",
    variables: [
      { name: "a", targetId: "heap-main" },
      { name: "b", targetId: "heap-main" },
      { name: "c", targetId: "heap-slice", highlight: true },
    ],
    heapMain: [10, 20, 30, 40],
    heapSlice: [20, 30],
  },
];

export function MemoryVisualizer() {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= TRACE_STEPS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => clearInterval(timer);
  }, [playing]);

  const step = TRACE_STEPS[stepIndex];

  // Y positions for SVG arrows
  const varYMap: Record<string, number> = {
    a: 48,
    b: 112,
    c: 176,
  };

  return (
    <section className="cv-card overflow-hidden">
      <div className="px-5 py-3.5 border-b border-zinc-200 bg-zinc-50 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-zinc-700" />
          <h2 className="text-sm font-semibold text-zinc-950">
            Interactive Memory & Reference Visualizer
          </h2>
        </div>
        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-800 border border-zinc-200 font-medium">
          Step {stepIndex + 1} of {TRACE_STEPS.length}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200">
        {/* Left: Code & Explanation */}
        <div className="lg:col-span-5 p-5 bg-zinc-50 flex flex-col justify-between gap-5">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-3">
              Python Execution
            </div>
            <div className="rounded-xl bg-white border border-zinc-200 p-2 space-y-1 font-mono text-sm">
              {CODE_LINES.map((line, idx) => {
                const active = idx === step.activeLine;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setStepIndex(idx);
                    }}
                    className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                      active
                        ? "bg-emerald-50 border-l-2 border-emerald-600 text-zinc-950 font-semibold"
                        : "text-zinc-600 hover:bg-zinc-50"
                    }`}
                  >
                    <span className="text-xs text-zinc-400 w-4">{idx + 1}</span>
                    <span>{line}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-white border border-zinc-200 p-4">
            <div className="text-xs font-semibold text-zinc-950 mb-1">
              {step.title}
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {step.explanation}
            </p>
          </div>
        </div>

        {/* Right: SVG + Heap Memory Boxes */}
        <div className="lg:col-span-7 p-5 relative min-h-[260px] flex flex-col justify-center bg-white">
          <div className="grid grid-cols-12 items-start gap-2">
            {/* Variables Column */}
            <div className="col-span-3 space-y-5 pt-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Names (Stack)
              </div>
              <div className="space-y-4">
                {step.variables.map((v) => (
                  <div
                    key={v.name}
                    className={`h-12 flex items-center justify-between px-3 rounded-lg border font-mono text-sm font-semibold transition ${
                      v.highlight
                        ? "bg-amber-50 border-amber-400 text-amber-900"
                        : "bg-zinc-50 border-zinc-200 text-zinc-900"
                    }`}
                  >
                    <span>{v.name}</span>
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  </div>
                ))}
              </div>
            </div>

            {/* SVG Connectors */}
            <div className="col-span-2 h-[220px] pt-6">
              <svg
                viewBox="0 0 100 210"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <marker
                    id="arrow-indigo"
                    markerWidth="7"
                    markerHeight="7"
                    refX="6"
                    refY="3.5"
                    orient="auto"
                  >
                    <polygon points="0 0, 7 3.5, 0 7" fill="#18181B" />
                  </marker>
                  <marker
                    id="arrow-emerald"
                    markerWidth="7"
                    markerHeight="7"
                    refX="6"
                    refY="3.5"
                    orient="auto"
                  >
                    <polygon points="0 0, 7 3.5, 0 7" fill="#059669" />
                  </marker>
                </defs>

                {step.variables.map((v) => {
                  const startY = varYMap[v.name] ?? 48;
                  const endY = v.targetId === "heap-main" ? 56 : 168;
                  const isSlice = v.targetId === "heap-slice";
                  return (
                    <path
                      key={v.name}
                      d={`M 0 ${startY} C 45 ${startY}, 55 ${endY}, 94 ${endY}`}
                      fill="none"
                      stroke={isSlice ? "#059669" : "#18181B"}
                      strokeWidth="2.5"
                      strokeDasharray={v.highlight ? "none" : "none"}
                      markerEnd={
                        isSlice ? "url(#arrow-emerald)" : "url(#arrow-indigo)"
                      }
                      className="transition-all duration-300"
                    />
                  );
                })}
              </svg>
            </div>

            {/* Heap Memory Column */}
            <div className="col-span-7 space-y-5 pt-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Heap Memory (List Objects)
              </div>

              {/* Primary List Object */}
              <div className="rounded-xl bg-zinc-50 border border-zinc-300 p-3.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mb-2">
                  <span>list @ 0x7f1a</span>
                  <span className="text-zinc-900 font-semibold">
                    len = {step.heapMain.length}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {step.heapMain.map((item, idx) => {
                    const isNew = step.highlightMutation && idx === 3;
                    return (
                      <div key={idx} className="text-center">
                        <div className="text-[10px] font-mono text-zinc-500 mb-1">
                          {idx}
                        </div>
                        <div
                          className={`py-2 rounded-lg border font-mono text-sm font-semibold transition-all ${
                            isNew
                              ? "bg-amber-50 border-amber-400 text-amber-900"
                              : "bg-white border-zinc-200 text-zinc-950"
                          }`}
                        >
                          {item}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sliced List Object */}
              {step.heapSlice && (
                <div className="rounded-xl bg-emerald-50/70 border border-emerald-300 p-3.5 transition-all">
                  <div className="flex items-center justify-between text-[11px] font-mono text-emerald-700 mb-2">
                    <span>list @ 0x9c40 (new copy)</span>
                    <span className="font-semibold">
                      len = {step.heapSlice.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {step.heapSlice.map((item, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-[10px] font-mono text-emerald-700 mb-1">
                          {idx}
                        </div>
                        <div className="py-2 rounded-lg border bg-white border-emerald-300 text-emerald-900 font-mono text-sm font-semibold">
                          {item}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="px-5 py-3 border-t border-zinc-200 bg-zinc-50 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            setPlaying(false);
            setStepIndex(0);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/60 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => {
              setPlaying(false);
              setStepIndex((s) => Math.max(0, s - 1));
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-zinc-200 text-zinc-700 disabled:opacity-40 hover:border-zinc-400 transition"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Prev
          </button>

          <button
            type="button"
            onClick={() => {
              if (stepIndex >= TRACE_STEPS.length - 1) setStepIndex(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white border border-zinc-200 hover:border-zinc-400 text-zinc-900 transition"
          >
            {playing ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                Play
              </>
            )}
          </button>

          <button
            type="button"
            disabled={stepIndex === TRACE_STEPS.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIndex((s) => Math.min(TRACE_STEPS.length - 1, s + 1));
            }}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-zinc-950 hover:bg-zinc-800 text-white disabled:opacity-40 transition"
          >
            Next Step
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
