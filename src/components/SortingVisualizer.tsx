"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Shuffle, StepForward } from "lucide-react";

interface SortFrame {
  arr: number[];
  comparing: [number, number] | null;
  sortedFrom: number;
  message: string;
  comparisons: number;
  swaps: number;
}

function buildBubbleSortFrames(initial: number[]): SortFrame[] {
  const arr = [...initial];
  const n = arr.length;
  const frames: SortFrame[] = [
    {
      arr: [...arr],
      comparing: null,
      sortedFrom: n,
      message: "Initial unsorted array. Press Play or Step to begin.",
      comparisons: 0,
      swaps: 0,
    },
  ];

  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      comparisons++;
      frames.push({
        arr: [...arr],
        comparing: [j, j + 1],
        sortedFrom: n - i,
        message: `Comparing index ${j} (${arr[j]}) and index ${j + 1} (${arr[j + 1]}).`,
        comparisons,
        swaps,
      });

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        frames.push({
          arr: [...arr],
          comparing: [j, j + 1],
          sortedFrom: n - i,
          message: `Swapped! Moved ${arr[j + 1]} rightward toward its sorted slot.`,
          comparisons,
          swaps,
        });
      }
    }
  }

  frames.push({
    arr: [...arr],
    comparing: null,
    sortedFrom: 0,
    message: "Array is completely sorted!",
    comparisons,
    swaps,
  });

  return frames;
}

const DEFAULT_ARR = [38, 14, 52, 23, 64, 19, 45];

export function SortingVisualizer() {
  const [frames, setFrames] = useState<SortFrame[]>(() =>
    buildBubbleSortFrames(DEFAULT_ARR)
  );
  const [frameIdx, setFrameIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setFrameIdx((prev) => {
        if (prev >= frames.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 450);
    return () => clearInterval(t);
  }, [playing, frames.length]);

  const current = frames[frameIdx];
  const maxVal = Math.max(...current.arr, 1);

  function randomize() {
    setPlaying(false);
    const next = Array.from({ length: 7 }, () =>
      Math.floor(Math.random() * 65) + 12
    );
    setFrames(buildBubbleSortFrames(next));
    setFrameIdx(0);
  }

  return (
    <div className="cv-card overflow-hidden">
      <div className="px-5 py-3.5 border-b border-zinc-200 bg-zinc-50 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-zinc-950">
            Bubble Sort Step Visualizer
          </h2>
          <p className="text-xs text-zinc-600 mt-0.5">{current.message}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={randomize}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-400 hover:text-zinc-950 transition"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Randomize
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setFrameIdx(0);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-400 hover:text-zinc-950 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => {
              if (frameIdx >= frames.length - 1) setFrameIdx(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-zinc-950 hover:bg-zinc-800 text-white transition"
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
            disabled={frameIdx >= frames.length - 1}
            onClick={() => {
              setPlaying(false);
              setFrameIdx((i) => Math.min(frames.length - 1, i + 1));
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-zinc-200 text-zinc-800 disabled:opacity-40 hover:border-zinc-400 transition"
          >
            <StepForward className="w-3.5 h-3.5" />
            Step
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200">
        {/* Bars Canvas */}
        <div className="lg:col-span-8 p-6 flex items-end justify-center gap-3 h-72 bg-zinc-50">
          {current.arr.map((val, idx) => {
            const isComparing =
              current.comparing &&
              (current.comparing[0] === idx || current.comparing[1] === idx);
            const isSorted = idx >= current.sortedFrom;
            const heightPct = Math.round((val / maxVal) * 100);

            return (
              <div
                key={idx}
                className="flex-1 max-w-16 flex flex-col items-center justify-end h-full gap-2"
              >
                <span className="text-xs font-mono font-semibold text-zinc-900">
                  {val}
                </span>
                <div
                  style={{ height: `${Math.max(18, heightPct * 0.72)}%` }}
                  className={`w-full rounded-t-lg border transition-all duration-300 ${
                    isComparing
                      ? "bg-amber-400 border-amber-600"
                      : isSorted
                      ? "bg-emerald-500 border-emerald-600"
                      : "bg-zinc-200 border-zinc-300"
                  }`}
                />
                <span className="text-[11px] font-mono text-zinc-500">
                  [{idx}]
                </span>
              </div>
            );
          })}
        </div>

        {/* Stats & Complexity */}
        <div className="lg:col-span-4 p-5 space-y-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Live Execution Stats
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3">
              <div className="text-xs text-zinc-600">Comparisons</div>
              <div className="text-xl font-mono font-semibold text-amber-700 mt-0.5">
                {current.comparisons}
              </div>
            </div>
            <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3">
              <div className="text-xs text-zinc-600">Swaps</div>
              <div className="text-xl font-mono font-semibold text-zinc-950 mt-0.5">
                {current.swaps}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3.5 font-mono text-xs text-zinc-700 space-y-1">
            <div>
              Time Complexity: <span className="text-amber-700 font-semibold">O(n²)</span>
            </div>
            <div>
              Space Complexity: <span className="text-emerald-700 font-semibold">O(1)</span>
            </div>
            <div>
              Step: <span className="text-zinc-950 font-semibold">{frameIdx + 1}</span> /{" "}
              {frames.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
