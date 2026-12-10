"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  SkipBack,
  StepForward,
} from "lucide-react";
import {
  ALGO_METADATA,
  buildBinarySearchTrace,
  buildMergeSortTrace,
  buildQuickSortTrace,
  generateRandomArray,
  type AlgorithmId,
} from "@/lib/algoTraces";

type SpeedOption = 0.5 | 1 | 2;

const SPEED_MS: Record<SpeedOption, number> = {
  0.5: 950,
  1: 500,
  2: 220,
};

const DEFAULT_INPUT = [38, 18, 54, 12, 72, 24, 61, 15, 45, 29];

export function ArraySortingVisualizer() {
  const [algorithm, setAlgorithm] = useState<AlgorithmId>("quick-sort");
  const [arraySize, setArraySize] = useState<number>(DEFAULT_INPUT.length);
  const [speed, setSpeed] = useState<SpeedOption>(1);
  const [baseArray, setBaseArray] = useState<number[]>(DEFAULT_INPUT);
  const [target, setTarget] = useState<number>(29);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const meta = ALGO_METADATA[algorithm];

  const frames = useMemo(() => {
    if (algorithm === "quick-sort") return buildQuickSortTrace(baseArray);
    if (algorithm === "merge-sort") return buildMergeSortTrace(baseArray);
    return buildBinarySearchTrace(baseArray, target);
  }, [algorithm, baseArray, target]);

  const safeStepIdx = Math.min(stepIdx, frames.length - 1);
  const frame = frames[safeStepIdx];
  const maxVal = useMemo(() => Math.max(...frame.arr, 100), [frame.arr]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= frames.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, SPEED_MS[speed]);
    return () => clearInterval(timer);
  }, [isPlaying, speed, frames.length]);

  function handleRandomize(nextSize = arraySize) {
    setIsPlaying(false);
    const nextArr = generateRandomArray(nextSize);
    setBaseArray(nextArr);
    setTarget(nextArr[Math.floor(nextArr.length / 2)]);
    setStepIdx(0);
  }

  function handleSizeChange(nextSize: number) {
    setArraySize(nextSize);
    handleRandomize(nextSize);
  }

  function handleAlgorithmChange(nextAlgo: AlgorithmId) {
    setIsPlaying(false);
    setAlgorithm(nextAlgo);
    setStepIdx(0);
  }

  return (
    <div className="space-y-4">
      {/* Control Toolbar */}
      <div className="cv-card p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Algorithm Dropdown */}
          <label className="flex items-center gap-2 text-xs text-zinc-600">
            <span className="font-mono uppercase tracking-wider text-[11px] font-medium">
              Algorithm
            </span>
            <select
              value={algorithm}
              onChange={(e) =>
                handleAlgorithmChange(e.target.value as AlgorithmId)
              }
              aria-label="Algorithm"
              className="px-3 py-1.5 rounded-lg bg-white border border-zinc-300 text-sm font-medium text-zinc-950 focus:outline-none focus:border-zinc-950"
            >
              <option value="quick-sort">Quick Sort</option>
              <option value="merge-sort">Merge Sort</option>
              <option value="binary-search">Binary Search</option>
            </select>
          </label>

          {/* Binary Search Target Selector */}
          {algorithm === "binary-search" && (
            <label className="flex items-center gap-2 text-xs text-zinc-600">
              <span className="font-mono uppercase tracking-wider text-[11px] font-medium">
                Target
              </span>
              <select
                value={target}
                onChange={(e) => {
                  setIsPlaying(false);
                  setTarget(Number(e.target.value));
                  setStepIdx(0);
                }}
                aria-label="Search Target"
                className="px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-300 text-sm font-mono font-semibold text-amber-900 focus:outline-none focus:border-amber-600"
              >
                {[...baseArray]
                  .sort((a, b) => a - b)
                  .map((val, idx) => (
                    <option key={`${val}-${idx}`} value={val}>
                      {val}
                    </option>
                  ))}
                <option value={99}>99 (Not in array)</option>
              </select>
            </label>
          )}

          {/* Array Size Slider */}
          <label className="flex items-center gap-2.5 text-xs text-zinc-600">
            <span className="font-mono uppercase tracking-wider text-[11px] font-medium">
              Size
            </span>
            <input
              type="range"
              min={6}
              max={16}
              value={arraySize}
              onChange={(e) => handleSizeChange(Number(e.target.value))}
              aria-label="Array size"
              className="w-24 accent-zinc-950 cursor-pointer"
            />
            <span className="font-mono text-xs text-zinc-950 font-semibold w-5">
              {arraySize}
            </span>
          </label>

          {/* Speed Selector */}
          <div className="flex items-center gap-1 rounded-lg bg-zinc-100 border border-zinc-200 p-1">
            {([0.5, 1, 2] as SpeedOption[]).map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setSpeed(spd)}
                className={`px-2 py-1 rounded-md text-[11px] font-mono transition ${
                  speed === spd
                    ? "bg-zinc-950 text-white font-semibold"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleRandomize(arraySize)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-zinc-200 hover:border-zinc-400 text-xs font-medium text-zinc-800 transition"
          >
            <Shuffle className="w-3.5 h-3.5 text-zinc-600" />
            Randomize Input
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
            disabled={safeStepIdx === 0}
            aria-label="Previous step"
            className="p-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-400 disabled:opacity-40 transition"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (safeStepIdx >= frames.length - 1) setStepIdx(0);
              setIsPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold transition"
          >
            {isPlaying ? (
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
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((s) => Math.min(frames.length - 1, s + 1));
            }}
            disabled={safeStepIdx >= frames.length - 1}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-zinc-200 hover:border-zinc-400 text-xs font-medium text-zinc-800 disabled:opacity-40 transition"
          >
            <StepForward className="w-3.5 h-3.5" />
            Step
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-zinc-200 hover:border-zinc-400 text-xs font-medium text-zinc-600 hover:text-zinc-950 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Split Canvas: 70% Left / 30% Right */}
      <div className="grid grid-cols-1 lg:grid-cols-[7fr_3fr] gap-4 items-stretch">
        {/* Left/Center (70%) Visualization Canvas */}
        <div className="cv-card p-5 flex flex-col justify-between gap-6">
          {/* Step-by-Step Caption Banner */}
          <div className="rounded-xl bg-zinc-50 border border-zinc-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
              <p className="text-xs sm:text-sm font-medium text-zinc-900">
                {frame.caption}
              </p>
            </div>
            <span className="text-[11px] font-mono text-zinc-500 shrink-0">
              Step {safeStepIdx + 1} / {frames.length}
            </span>
          </div>

          {/* Animated Bars */}
          <div className="h-64 sm:h-72 flex items-end justify-center gap-1.5 sm:gap-2.5 px-2 pt-6 pb-2 bg-zinc-50 rounded-xl border border-zinc-200">
            {frame.arr.map((val, idx) => {
              const isComparing = frame.comparing.includes(idx);
              const isSwapped = frame.swapped.includes(idx);
              const isSorted = frame.sorted.includes(idx);
              const isPivot = frame.pivotIdx === idx;
              const isFound = frame.foundIdx === idx;
              const inRange =
                !frame.range ||
                (idx >= frame.range[0] && idx <= frame.range[1]);

              let barColor =
                "bg-zinc-200 border-zinc-300 text-zinc-900";
              if (isFound || isSorted || isSwapped) {
                barColor =
                  "bg-emerald-500 border-emerald-600 text-white shadow-sm";
              } else if (isComparing) {
                barColor =
                  "bg-amber-400 border-amber-600 text-zinc-950 shadow-sm";
              } else if (isPivot) {
                barColor =
                  "bg-zinc-900 border-zinc-950 text-white shadow-sm";
              } else if (!inRange) {
                barColor = "bg-zinc-100 border-zinc-200 text-zinc-400";
              }

              const heightPct = Math.max(16, Math.round((val / maxVal) * 100));

              return (
                <div
                  key={idx}
                  className="flex-1 max-w-[54px] h-full flex flex-col justify-end items-center gap-1.5"
                >
                  <span
                    className={`text-[11px] font-mono font-semibold transition ${
                      isComparing
                        ? "text-amber-700"
                        : isFound || isSorted || isSwapped
                        ? "text-emerald-700"
                        : "text-zinc-700"
                    }`}
                  >
                    {val}
                  </span>
                  <div
                    style={{ height: `${heightPct}%` }}
                    className={`w-full rounded-t-lg border transition-all duration-200 flex items-start justify-center pt-1 ${barColor}`}
                  >
                    {isPivot && (
                      <span className="text-[9px] font-mono font-bold uppercase px-1 rounded bg-white/20 text-white">
                        P
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-mono text-zinc-500">
                      {idx}
                    </span>
                    {algorithm === "binary-search" && frame.range && (
                      <div className="h-4 flex items-center gap-0.5 text-[9px] font-mono">
                        {idx === frame.range[0] && (
                          <span className="text-zinc-900 font-bold">L</span>
                        )}
                        {idx === frame.midIdx && (
                          <span className="text-amber-700 font-bold">M</span>
                        )}
                        {idx === frame.range[1] && (
                          <span className="text-zinc-900 font-bold">R</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-zinc-600">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 border border-amber-600" />
                Comparing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 border border-emerald-600" />
                Swapped / Sorted / Found
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-zinc-900" />
                Active / Pivot
              </span>
            </div>
            <span className="font-semibold text-zinc-900">{meta.name}</span>
          </div>
        </div>

        {/* Right (30%) Synchronized Code + Complexity Stats */}
        <div className="flex flex-col gap-4">
          <div className="cv-card p-4 space-y-3 flex-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-950">
                Synchronized Python Trace
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 border border-zinc-200 text-zinc-700">
                Line {frame.activeLine + 1}
              </span>
            </div>

            <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-2.5 space-y-0.5 font-mono text-[11px] overflow-x-auto">
              {meta.codeLines.map((line, idx) => {
                const isActive = idx === frame.activeLine;
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 px-2 py-1 rounded transition ${
                      isActive
                        ? "bg-emerald-50 border border-emerald-200 text-zinc-950 font-semibold"
                        : "text-zinc-600"
                    }`}
                  >
                    <span className="text-[10px] text-zinc-400 w-4 select-none shrink-0">
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre">{line}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="cv-card p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-semibold text-zinc-950">
                Live Complexity & Stats
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
              <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-2.5">
                <div className="text-[10px] text-zinc-500">Comparisons</div>
                <div className="text-base font-bold text-amber-700 mt-0.5">
                  {frame.comparisons}
                </div>
              </div>
              <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-2.5">
                <div className="text-[10px] text-zinc-500">
                  {algorithm === "merge-sort" ? "Array Writes" : "Swaps"}
                </div>
                <div className="text-base font-bold text-emerald-700 mt-0.5">
                  {frame.swaps}
                </div>
              </div>
              <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-2.5">
                <div className="text-[10px] text-zinc-500">Time</div>
                <div className="text-sm font-bold text-zinc-950 mt-0.5">
                  {meta.time}
                </div>
              </div>
              <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-2.5">
                <div className="text-[10px] text-zinc-500">Space</div>
                <div className="text-sm font-bold text-zinc-950 mt-0.5">
                  {meta.space}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
