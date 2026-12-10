"use client";

import React, { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";

const SAMPLE_NUMS = [10, 20, 30, 40, 50, 60];

export function SlicingPlayground() {
  const [start, setStart] = useState<number>(1);
  const [stop, setStop] = useState<number>(5);
  const [step, setStep] = useState<number>(2);

  const selectedIndices = useMemo(() => {
    const n = SAMPLE_NUMS.length;
    if (step === 0) return [];

    const norm = (idx: number) => (idx < 0 ? Math.max(0, n + idx) : Math.min(n, idx));
    const s = norm(start);
    const e = norm(stop);
    const out: number[] = [];

    if (step > 0) {
      for (let i = s; i < e; i += step) {
        if (i >= 0 && i < n) out.push(i);
      }
    } else {
      const revStart = start < 0 ? Math.min(n - 1, n + start) : Math.min(n - 1, start);
      const revStop = stop < 0 ? n + stop : stop;
      for (let i = revStart; i > revStop; i += step) {
        if (i >= 0 && i < n) out.push(i);
      }
    }
    return out;
  }, [start, stop, step]);

  const resultValues = selectedIndices.map((idx) => SAMPLE_NUMS[idx]);

  return (
    <section className="cv-card p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
          <h2 className="text-sm font-semibold text-zinc-950">
            Interactive List Slicing Playground
          </h2>
        </div>

        <div className="font-mono text-sm px-3 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200 text-zinc-800">
          nums[
          <span className="text-zinc-950 font-semibold">{start}</span>:
          <span className="text-amber-700 font-semibold">{stop}</span>:
          <span className="text-emerald-700 font-semibold">{step}</span>] →{" "}
          <span className="text-emerald-700 font-semibold">
            [{resultValues.join(", ")}]
          </span>
        </div>
      </div>

      {/* Visual Array Boxes */}
      <div className="overflow-x-auto pb-2">
        <div className="grid grid-cols-6 gap-2.5 min-w-[460px]">
          {SAMPLE_NUMS.map((val, idx) => {
            const pickOrder = selectedIndices.indexOf(idx);
            const isSelected = pickOrder !== -1;
            const negIndex = idx - SAMPLE_NUMS.length;

            return (
              <div key={idx} className="flex flex-col items-center gap-1.5">
                <span className="text-[11px] font-mono text-zinc-500">
                  +{idx}
                </span>
                <div
                  className={`w-full py-3.5 rounded-xl border text-center font-mono text-base font-semibold relative transition-all ${
                    isSelected
                      ? "bg-emerald-50 border-emerald-400 text-emerald-900 shadow-sm scale-[1.03]"
                      : "bg-zinc-50 border-zinc-200 text-zinc-400"
                  }`}
                >
                  {val}
                  {isSelected && (
                    <span className="absolute -top-2 -right-1.5 text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-600 text-white font-bold">
                      #{pickOrder + 1}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-mono text-zinc-500">
                  {negIndex}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-zinc-200">
        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-zinc-600 font-mono">start</span>
            <span className="text-zinc-950 font-mono font-semibold">
              {start}
            </span>
          </div>
          <input
            type="range"
            min={-6}
            max={6}
            value={start}
            onChange={(e) => setStart(Number(e.target.value))}
            className="w-full accent-zinc-950"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-zinc-600 font-mono">stop (exclusive)</span>
            <span className="text-amber-700 font-mono font-semibold">
              {stop}
            </span>
          </div>
          <input
            type="range"
            min={-6}
            max={6}
            value={stop}
            onChange={(e) => setStop(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-zinc-600 font-mono">step</span>
            <span className="text-emerald-700 font-mono font-semibold">
              {step}
            </span>
          </div>
          <input
            type="range"
            min={-2}
            max={3}
            value={step}
            onChange={(e) => {
              const v = Number(e.target.value);
              setStep(v === 0 ? 1 : v);
            }}
            className="w-full accent-emerald-600"
          />
        </div>
      </div>
    </section>
  );
}
