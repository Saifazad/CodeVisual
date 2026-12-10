"use client";

import React, { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface VarStep {
  activeLine: number;
  title: string;
  explanation: string;
  labels: Array<{ name: string; target: "obj1" | "obj2" }>;
  obj1: { label: string; value: string; mutated?: boolean };
  obj2: { label: string; value: string } | null;
}

const MODES: Record<
  "variables" | "mutable",
  { heading: string; code: string[]; steps: VarStep[] }
> = {
  variables: {
    heading: "Variables Are Labels, Not Boxes",
    code: ["x = 10", "y = x", "x = 20"],
    steps: [
      {
        activeLine: 0,
        title: "Bind `x` to int 10",
        explanation:
          "Python creates integer object `10` in memory and attaches label `x` to it.",
        labels: [{ name: "x", target: "obj1" }],
        obj1: { label: "int @0x104", value: "10" },
        obj2: null,
      },
      {
        activeLine: 1,
        title: "Alias `y = x`",
        explanation:
          "`y = x` does NOT copy `10` into a new box — label `y` points to the exact same object.",
        labels: [
          { name: "x", target: "obj1" },
          { name: "y", target: "obj1" },
        ],
        obj1: { label: "int @0x104", value: "10" },
        obj2: null,
      },
      {
        activeLine: 2,
        title: "Reassign `x = 20`",
        explanation:
          "Moving `x` to `20` creates a new object `20` and moves label `x`. Label `y` stays on `10`!",
        labels: [
          { name: "x", target: "obj2" },
          { name: "y", target: "obj1" },
        ],
        obj1: { label: "int @0x104", value: "10" },
        obj2: { label: "int @0x208", value: "20" },
      },
    ],
  },
  mutable: {
    heading: "Mutable List Mutation vs Immutable Rebind",
    code: ["nums = [1, 2]", "alias = nums", "alias.append(3)"],
    steps: [
      {
        activeLine: 0,
        title: "Create list `[1, 2]`",
        explanation:
          "Label `nums` binds to a mutable list object `[1, 2]` on the heap.",
        labels: [{ name: "nums", target: "obj1" }],
        obj1: { label: "list @0x440", value: "[1, 2]" },
        obj2: null,
      },
      {
        activeLine: 1,
        title: "Alias `alias = nums`",
        explanation:
          "Both `nums` and `alias` point to the exact same mutable list object.",
        labels: [
          { name: "nums", target: "obj1" },
          { name: "alias", target: "obj1" },
        ],
        obj1: { label: "list @0x440", value: "[1, 2]" },
        obj2: null,
      },
      {
        activeLine: 2,
        title: "In-place `alias.append(3)`",
        explanation:
          "`append` mutates `@0x440` directly in place, so BOTH `nums` and `alias` now see `[1, 2, 3]`!",
        labels: [
          { name: "nums", target: "obj1" },
          { name: "alias", target: "obj1" },
        ],
        obj1: { label: "list @0x440", value: "[1, 2, 3]", mutated: true },
        obj2: null,
      },
    ],
  },
};

export function VariablesMemoryVisualizer({
  mode = "variables",
}: {
  mode?: "variables" | "mutable";
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const config = MODES[mode];
  const step = config.steps[stepIdx];

  return (
    <section className="cv-card overflow-hidden">
      <div className="px-5 py-3.5 border-b border-zinc-200 bg-zinc-50 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-zinc-700" />
          <h2 className="text-sm font-semibold text-zinc-950">
            {config.heading}
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            disabled={stepIdx === 0}
            aria-label="Previous step"
            className="p-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-400 disabled:opacity-40 transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-zinc-600 px-2">
            {stepIdx + 1}/{config.steps.length}
          </span>
          <button
            type="button"
            onClick={() =>
              setStepIdx((s) => Math.min(config.steps.length - 1, s + 1))
            }
            disabled={stepIdx === config.steps.length - 1}
            aria-label="Next step"
            className="p-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-400 disabled:opacity-40 transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-zinc-200 p-4 bg-zinc-50 space-y-4">
          <div className="rounded-xl bg-white border border-zinc-200 p-2.5 space-y-1 font-mono text-xs sm:text-sm">
            {config.code.map((line, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg ${
                  idx === step.activeLine
                    ? "bg-emerald-50 border border-emerald-200 text-zinc-950 font-semibold"
                    : "text-zinc-600"
                }`}
              >
                <span className="text-[11px] text-zinc-400 w-4">{idx + 1}</span>
                <span>{line}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white border border-zinc-200 p-3.5 space-y-1">
            <div className="text-xs font-semibold text-zinc-950">
              {step.title}
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed">
              {step.explanation}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 p-5 flex flex-col justify-center gap-4 bg-white">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase text-zinc-500 font-semibold">
                Variable Labels
              </div>
              {step.labels.map((lbl) => (
                <div
                  key={lbl.name}
                  className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-zinc-50 border border-zinc-200 font-mono text-sm"
                >
                  <span className="text-zinc-950 font-bold">{lbl.name}</span>
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-600">
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
                    {lbl.target === "obj1" ? step.obj1.label : step.obj2?.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <div className="text-[11px] font-mono uppercase text-zinc-500 font-semibold">
                Heap Objects
              </div>
              <div
                className={`rounded-xl p-4 border font-mono transition ${
                  step.obj1.mutated
                    ? "bg-amber-50 border-amber-400 text-amber-950"
                    : "bg-emerald-50 border-emerald-300 text-emerald-950"
                }`}
              >
                <div className="text-[10px] text-zinc-500">
                  {step.obj1.label}
                </div>
                <div className="text-lg font-bold mt-1">{step.obj1.value}</div>
              </div>

              {step.obj2 && (
                <div className="rounded-xl p-4 border bg-zinc-50 border-zinc-300 text-zinc-950 font-mono">
                  <div className="text-[10px] text-zinc-500">
                    {step.obj2.label}
                  </div>
                  <div className="text-lg font-bold mt-1">
                    {step.obj2.value}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
