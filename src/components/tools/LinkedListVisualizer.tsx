"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  SkipBack,
  StepForward,
} from "lucide-react";

type ListOp = "search" | "insert-tail" | "insert-head" | "delete";
type SpeedOption = 0.5 | 1 | 2;

const SPEED_MS: Record<SpeedOption, number> = {
  0.5: 1000,
  1: 550,
  2: 260,
};

interface ListFrame {
  nodes: number[];
  currIdx: number | null;
  foundIdx: number | null;
  activeLine: number;
  caption: string;
  steps: number;
}

const OP_META: Record<
  ListOp,
  { name: string; time: string; space: string; codeLines: string[] }
> = {
  search: {
    name: "Linked List Search",
    time: "O(n)",
    space: "O(1)",
    codeLines: [
      "def search(head, target):",
      "    curr = head",
      "    idx = 0",
      "    while curr is not None:",
      "        if curr.val == target:",
      "            return idx",
      "        curr = curr.next",
      "        idx += 1",
      "    return -1",
    ],
  },
  "insert-tail": {
    name: "Insert at Tail",
    time: "O(n)",
    space: "O(1)",
    codeLines: [
      "def insert_tail(head, val):",
      "    node = Node(val)",
      "    if not head: return node",
      "    curr = head",
      "    while curr.next is not None:",
      "        curr = curr.next",
      "    curr.next = node",
      "    return head",
    ],
  },
  "insert-head": {
    name: "Insert at Head",
    time: "O(1)",
    space: "O(1)",
    codeLines: [
      "def insert_head(head, val):",
      "    node = Node(val)",
      "    node.next = head",
      "    head = node",
      "    return head",
    ],
  },
  delete: {
    name: "Delete Node",
    time: "O(n)",
    space: "O(1)",
    codeLines: [
      "def delete_val(head, target):",
      "    if head and head.val == target:",
      "        return head.next",
      "    curr = head",
      "    while curr and curr.next:",
      "        if curr.next.val == target:",
      "            curr.next = curr.next.next",
      "            return head",
      "        curr = curr.next",
    ],
  },
};

function buildListFrames(
  initial: number[],
  op: ListOp,
  value: number
): ListFrame[] {
  const nodes = [...initial];
  const frames: ListFrame[] = [
    {
      nodes: [...nodes],
      currIdx: null,
      foundIdx: null,
      activeLine: 0,
      caption: `Singly Linked List ready (${nodes.length} nodes). Press Play or Step.`,
      steps: 0,
    },
  ];

  let steps = 0;

  if (op === "search") {
    for (let i = 0; i < nodes.length; i++) {
      steps++;
      frames.push({
        nodes: [...nodes],
        currIdx: i,
        foundIdx: null,
        activeLine: 4,
        caption: `Visiting node index ${i} (${nodes[i]}) — checking if ${nodes[i]} == ${value}.`,
        steps,
      });
      if (nodes[i] === value) {
        frames.push({
          nodes: [...nodes],
          currIdx: i,
          foundIdx: i,
          activeLine: 5,
          caption: `Found ${value} at node index ${i}!`,
          steps,
        });
        return frames;
      }
    }
    frames.push({
      nodes: [...nodes],
      currIdx: null,
      foundIdx: null,
      activeLine: 8,
      caption: `Reached NULL — value ${value} not found in list.`,
      steps,
    });
    return frames;
  }

  if (op === "insert-head") {
    steps++;
    const nextNodes = [value, ...nodes];
    frames.push({
      nodes: nextNodes,
      currIdx: 0,
      foundIdx: 0,
      activeLine: 3,
      caption: `Created Node(${value}), pointed node.next -> old HEAD, updated HEAD in O(1).`,
      steps,
    });
    return frames;
  }

  if (op === "insert-tail") {
    for (let i = 0; i < nodes.length; i++) {
      steps++;
      frames.push({
        nodes: [...nodes],
        currIdx: i,
        foundIdx: null,
        activeLine: i < nodes.length - 1 ? 5 : 4,
        caption:
          i < nodes.length - 1
            ? `Traversing node ${i} (${nodes[i]}) -> moving curr = curr.next.`
            : `Reached tail node ${i} (${nodes[i]}) where curr.next is NULL.`,
        steps,
      });
    }
    steps++;
    const nextNodes = [...nodes, value];
    frames.push({
      nodes: nextNodes,
      currIdx: nextNodes.length - 1,
      foundIdx: nextNodes.length - 1,
      activeLine: 6,
      caption: `Linked tail.next -> new Node(${value}).`,
      steps,
    });
    return frames;
  }

  // delete
  if (nodes.length > 0 && nodes[0] === value) {
    steps++;
    frames.push({
      nodes: nodes.slice(1),
      currIdx: null,
      foundIdx: null,
      activeLine: 2,
      caption: `HEAD matched ${value} — moved HEAD = head.next.`,
      steps,
    });
    return frames;
  }

  for (let i = 0; i < nodes.length - 1; i++) {
    steps++;
    frames.push({
      nodes: [...nodes],
      currIdx: i,
      foundIdx: null,
      activeLine: 5,
      caption: `At node ${i} (${nodes[i]}), checking curr.next (${nodes[i + 1]}).`,
      steps,
    });
    if (nodes[i + 1] === value) {
      const nextNodes = [...nodes.slice(0, i + 1), ...nodes.slice(i + 2)];
      steps++;
      frames.push({
        nodes: nextNodes,
        currIdx: i,
        foundIdx: i,
        activeLine: 6,
        caption: `Bypassed ${value}: set curr.next = curr.next.next.`,
        steps,
      });
      return frames;
    }
  }

  frames.push({
    nodes: [...nodes],
    currIdx: null,
    foundIdx: null,
    activeLine: 4,
    caption: `Value ${value} not found; list unchanged.`,
    steps,
  });
  return frames;
}

export function LinkedListVisualizer() {
  const [op, setOp] = useState<ListOp>("search");
  const [nodes, setNodes] = useState<number[]>([12, 24, 38, 51, 67]);
  const [valueInput, setValueInput] = useState<number>(38);
  const [speed, setSpeed] = useState<SpeedOption>(1);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const meta = OP_META[op];
  const frames = useMemo(
    () => buildListFrames(nodes, op, valueInput),
    [nodes, op, valueInput]
  );

  const safeStepIdx = Math.min(stepIdx, frames.length - 1);
  const frame = frames[safeStepIdx];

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

  function handleRandomize() {
    setIsPlaying(false);
    const next = Array.from(
      { length: 5 },
      () => Math.floor(Math.random() * 75) + 10
    );
    setNodes(next);
    setValueInput(next[2]);
    setStepIdx(0);
  }

  return (
    <div className="space-y-4">
      {/* Control Toolbar */}
      <div className="cv-card p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-zinc-600">
            <span className="font-mono uppercase tracking-wider text-[11px] font-medium">
              Operation
            </span>
            <select
              value={op}
              onChange={(e) => {
                setIsPlaying(false);
                setOp(e.target.value as ListOp);
                setStepIdx(0);
              }}
              aria-label="Linked List Operation"
              className="px-3 py-1.5 rounded-lg bg-white border border-zinc-300 text-sm font-medium text-zinc-950 focus:outline-none focus:border-zinc-950"
            >
              <option value="search">Search Value</option>
              <option value="insert-tail">Insert at Tail</option>
              <option value="insert-head">Insert at Head</option>
              <option value="delete">Delete Value</option>
            </select>
          </label>

          <label className="flex items-center gap-2 text-xs text-zinc-600">
            <span className="font-mono uppercase tracking-wider text-[11px] font-medium">
              Value
            </span>
            <input
              type="number"
              value={valueInput}
              onChange={(e) => {
                setIsPlaying(false);
                setValueInput(Number(e.target.value) || 0);
                setStepIdx(0);
              }}
              aria-label="Node value"
              className="w-20 px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-300 text-sm font-mono font-semibold text-amber-900 focus:outline-none focus:border-amber-600"
            />
          </label>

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

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRandomize}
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

      {/* Main Split Canvas 70% / 30% */}
      <div className="grid grid-cols-1 lg:grid-cols-[7fr_3fr] gap-4 items-stretch">
        <div className="cv-card p-5 flex flex-col justify-between gap-6">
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

          {/* Linked List Chain */}
          <div className="min-h-[250px] flex flex-wrap items-center justify-center gap-2 p-4 rounded-xl bg-zinc-50 border border-zinc-200">
            {frame.nodes.map((val, idx) => {
              const isCurr = frame.currIdx === idx;
              const isFound = frame.foundIdx === idx;
              return (
                <React.Fragment key={`${idx}-${val}`}>
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="h-4 flex items-center gap-1 text-[10px] font-mono">
                      {idx === 0 && (
                        <span className="px-1.5 py-0.5 rounded bg-zinc-200 text-zinc-800 font-semibold">
                          HEAD
                        </span>
                      )}
                      {isCurr && !isFound && (
                        <span className="px-1.5 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-800 font-semibold">
                          curr
                        </span>
                      )}
                    </div>

                    <div
                      className={`flex items-stretch rounded-xl border font-mono text-sm transition-all ${
                        isFound
                          ? "bg-emerald-50 border-emerald-500 text-emerald-900 scale-105 shadow-sm"
                          : isCurr
                          ? "bg-amber-50 border-amber-500 text-amber-950 scale-105 shadow-sm"
                          : "bg-white border-zinc-300 text-zinc-950 shadow-xs"
                      }`}
                    >
                      <div className="px-3.5 py-2.5 font-bold">{val}</div>
                      <div className="px-2 py-2.5 border-l border-zinc-200 text-[10px] text-zinc-500 flex items-center">
                        next
                      </div>
                    </div>

                    <span className="text-[10px] font-mono text-zinc-500">
                      idx {idx}
                    </span>
                  </div>

                  <ArrowRight className="w-4 h-4 text-zinc-400 shrink-0" />
                </React.Fragment>
              );
            })}

            <div className="px-3 py-2 rounded-lg bg-white border border-dashed border-zinc-300 font-mono text-xs text-zinc-500">
              NULL
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-zinc-600">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 border border-amber-600" />
                Active Pointer (`curr`)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 border border-emerald-600" />
                Matched / Updated Node
              </span>
            </div>
            <span className="font-semibold text-zinc-900">{meta.name}</span>
          </div>
        </div>

        {/* Right 30% */}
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
                <div className="text-[10px] text-zinc-500">Nodes</div>
                <div className="text-base font-bold text-zinc-950 mt-0.5">
                  {frame.nodes.length}
                </div>
              </div>
              <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-2.5">
                <div className="text-[10px] text-zinc-500">Pointer Hops</div>
                <div className="text-base font-bold text-amber-700 mt-0.5">
                  {frame.steps}
                </div>
              </div>
              <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-2.5">
                <div className="text-[10px] text-zinc-500">Time</div>
                <div className="text-sm font-bold text-emerald-700 mt-0.5">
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
