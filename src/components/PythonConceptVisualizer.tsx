"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";

export type PythonConceptMode =
  | "oop-memory"
  | "decorator-flow"
  | "generator-yield"
  | "async-loop";

interface ConceptStep {
  activeLine: number;
  badge: string;
  title: string;
  explanation: string;
  boxes: Array<{ label: string; value: string; tone: "indigo" | "amber" | "emerald" }>;
}

const CONCEPT_CONFIG: Record<
  PythonConceptMode,
  { heading: string; codeLines: string[]; steps: ConceptStep[] }
> = {
  "oop-memory": {
    heading: "OOP Memory: Class Blueprint vs Instance `self`",
    codeLines: [
      "class User:",
      '    role = "member"          # shared class attr',
      "    def __init__(self, name):",
      "        self.name = name     # instance attr",
      "",
      'u1 = User("Aarav")',
      'u2 = User("Meera")',
    ],
    steps: [
      {
        activeLine: 1,
        badge: "Class",
        title: "Define `User` blueprint",
        explanation:
          "Python creates one `User` class object in memory storing `role = 'member'` and `__init__`.",
        boxes: [
          { label: "User (Class)", value: 'role = "member"', tone: "indigo" },
        ],
      },
      {
        activeLine: 5,
        badge: "Instance 1",
        title: 'Create `u1 = User("Aarav")`',
        explanation:
          "`__init__` runs with `self = u1`, storing `name = 'Aarav'` inside `u1.__dict__`. `u1.role` falls back to `User.role`.",
        boxes: [
          { label: "User (Class)", value: 'role = "member"', tone: "indigo" },
          { label: "u1.__dict__", value: 'name = "Aarav"', tone: "emerald" },
        ],
      },
      {
        activeLine: 6,
        badge: "Instance 2",
        title: 'Create `u2 = User("Meera")`',
        explanation:
          "`u2` gets its own separate `__dict__`. Changing `u1.name` never touches `u2.name`!",
        boxes: [
          { label: "User (Class)", value: 'role = "member"', tone: "indigo" },
          { label: "u1.__dict__", value: 'name = "Aarav"', tone: "amber" },
          { label: "u2.__dict__", value: 'name = "Meera"', tone: "emerald" },
        ],
      },
    ],
  },
  "decorator-flow": {
    heading: "Decorator Execution Flow (`@log_calls`)",
    codeLines: [
      "def log_calls(fn):",
      "    def wrapper(*args):",
      '        print("Before", fn.__name__)',
      "        res = fn(*args)",
      '        print("After")',
      "        return res",
      "    return wrapper",
      "",
      "@log_calls",
      "def add(a, b): return a + b",
    ],
    steps: [
      {
        activeLine: 8,
        badge: "Wrap Time",
        title: "`@log_calls` swaps `add` with `wrapper`",
        explanation:
          "At definition time, Python runs `add = log_calls(add)`. Now `add` points to `wrapper` while remembering original `fn` via closure.",
        boxes: [
          { label: "Name `add`", value: "→ wrapper(*args)", tone: "indigo" },
          { label: "Closure `fn`", value: "→ original add(a, b)", tone: "amber" },
        ],
      },
      {
        activeLine: 2,
        badge: "Before",
        title: "Call `add(2, 3)` enters `wrapper`",
        explanation:
          "Pre-processing runs first (logging, auth check, or start timer) before touching the real function.",
        boxes: [
          { label: "Step 1", value: 'print("Before add")', tone: "amber" },
          { label: "Pending", value: "fn(2, 3)", tone: "indigo" },
        ],
      },
      {
        activeLine: 3,
        badge: "Execute",
        title: "Forward `*args` to original `fn`",
        explanation:
          "`wrapper` delegates `(2, 3)` to original `add`, captures `res = 5`, runs post-hook, and returns `5`.",
        boxes: [
          { label: "fn(2, 3)", value: "returns 5", tone: "emerald" },
          { label: "Step 3", value: 'print("After") → 5', tone: "emerald" },
        ],
      },
    ],
  },
  "generator-yield": {
    heading: "Generator `yield` vs Full List in Memory",
    codeLines: [
      "def count_up(n):",
      "    i = 1",
      "    while i <= n:",
      "        yield i    # pause & hand value",
      "        i += 1",
      "",
      "gen = count_up(1_000_000)",
      "next(gen)  # -> 1",
    ],
    steps: [
      {
        activeLine: 6,
        badge: "O(1) RAM",
        title: "Calling `count_up(...)` does NOT run loop",
        explanation:
          "Instead of allocating 1,000,000 integers in RAM, Python returns a lightweight generator object paused at line 1.",
        boxes: [
          { label: "List [1..1M]", value: "~8.4 MB RAM", tone: "amber" },
          { label: "Generator `gen`", value: "~200 bytes RAM", tone: "emerald" },
        ],
      },
      {
        activeLine: 3,
        badge: "Yield 1",
        title: "First `next(gen)` runs until `yield 1`",
        explanation:
          "Function runs until `yield i`, hands back `1`, and freezes its local variable `i = 1` right on the frame.",
        boxes: [
          { label: "Yielded", value: "1", tone: "emerald" },
          { label: "Saved State", value: "paused at line 4 (i=1)", tone: "indigo" },
        ],
      },
      {
        activeLine: 4,
        badge: "Yield 2",
        title: "Second `next(gen)` resumes from line 5",
        explanation:
          "Execution wakes up right after `yield`, increments `i = 2`, loops, and yields `2` on demand!",
        boxes: [
          { label: "Yielded", value: "2", tone: "emerald" },
          { label: "Saved State", value: "paused at line 4 (i=2)", tone: "indigo" },
        ],
      },
    ],
  },
  "async-loop": {
    heading: "Async Event Loop: Overlapping I/O Wait",
    codeLines: [
      "async def fetch(name):",
      '    print("Start", name)',
      "    await asyncio.sleep(1)  # yield control",
      '    print("Done", name)',
      "",
      'await asyncio.gather(fetch("A"), fetch("B"))',
    ],
    steps: [
      {
        activeLine: 1,
        badge: "Task A",
        title: "Event Loop runs `fetch('A')`",
        explanation:
          "Task A starts immediately and prints `Start A`, then hits `await sleep(1)` and hands control back to the Event Loop.",
        boxes: [
          { label: "Task A", value: "Waiting on I/O (1s)", tone: "amber" },
          { label: "Task B", value: "Queued", tone: "indigo" },
        ],
      },
      {
        activeLine: 2,
        badge: "Switch!",
        title: "While A waits, Loop starts `fetch('B')`",
        explanation:
          "Instead of sitting idle like sync code, the Event Loop immediately runs Task B until it also awaits I/O.",
        boxes: [
          { label: "Task A", value: "Waiting on I/O", tone: "amber" },
          { label: "Task B", value: "Waiting on I/O", tone: "amber" },
        ],
      },
      {
        activeLine: 3,
        badge: "1s Total",
        title: "Both finish in ~1s instead of 2s",
        explanation:
          "Once timers resolve, the loop resumes Task A and Task B to completion — single thread, zero wasted wait time!",
        boxes: [
          { label: "Task A", value: "Done A", tone: "emerald" },
          { label: "Task B", value: "Done B", tone: "emerald" },
        ],
      },
    ],
  },
};

export function PythonConceptVisualizer({ mode }: { mode: PythonConceptMode }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const config = CONCEPT_CONFIG[mode];
  const safeIdx = Math.min(stepIdx, config.steps.length - 1);
  const step = config.steps[safeIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= config.steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => clearInterval(timer);
  }, [isPlaying, config.steps.length]);

  return (
    <section className="cv-card overflow-hidden">
      <div className="px-5 py-3.5 border-b border-zinc-200 bg-zinc-50 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-zinc-700" />
          <h2 className="text-sm font-semibold text-zinc-950">
            {config.heading}
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
            disabled={safeIdx === 0}
            aria-label="Previous step"
            className="p-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-400 disabled:opacity-40 transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (safeIdx >= config.steps.length - 1) setStepIdx(0);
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
              setStepIdx((s) => Math.min(config.steps.length - 1, s + 1));
            }}
            disabled={safeIdx >= config.steps.length - 1}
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
        <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-zinc-200 p-4 bg-zinc-50 space-y-3">
          <div className="rounded-xl bg-white border border-zinc-200 p-2.5 space-y-1 font-mono text-xs">
            {config.codeLines.map((line, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-2.5 px-3 py-1 rounded-lg ${
                  idx === step.activeLine
                    ? "bg-emerald-50 border border-emerald-200 text-zinc-950 font-semibold"
                    : "text-zinc-600"
                }`}
              >
                <span className="text-[10px] text-zinc-400 w-4 select-none">
                  {idx + 1}
                </span>
                <span className="whitespace-pre">{line || " "}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 p-5 flex flex-col justify-between gap-4 bg-white">
          <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-zinc-950">
                {step.title}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-zinc-700 border border-zinc-200 font-medium">
                {step.badge}
              </span>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed">
              {step.explanation}
            </p>
          </div>

          <div className="space-y-2.5">
            {step.boxes.map((box) => {
              const toneClass =
                box.tone === "emerald"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                  : box.tone === "amber"
                  ? "bg-amber-50 border-amber-200 text-amber-900"
                  : "bg-zinc-50 border-zinc-200 text-zinc-950";
              return (
                <div
                  key={box.label}
                  className={`rounded-xl px-4 py-3 border font-mono text-xs flex items-center justify-between gap-3 ${toneClass}`}
                >
                  <span className="text-zinc-500">{box.label}</span>
                  <span className="font-bold">{box.value}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
