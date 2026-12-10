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

type TreeAlgo = "bfs" | "inorder" | "preorder" | "bst-search";
type SpeedOption = 0.5 | 1 | 2;

const SPEED_MS: Record<SpeedOption, number> = {
  0.5: 950,
  1: 520,
  2: 240,
};

interface TreeNodePos {
  idx: number;
  val: number;
  x: number;
  y: number;
  parentIdx: number | null;
}

interface TreeFrame {
  activeIdx: number | null;
  visited: number[];
  foundIdx: number | null;
  order: number[];
  activeLine: number;
  caption: string;
}

// Level-order heap positions for a 7-node complete BST:
//         [0]
//       /     \
//     [1]     [2]
//    /  \    /  \
//  [3]  [4][5]  [6]
const COORDS: Array<{ x: number; y: number; parent: number | null }> = [
  { x: 260, y: 42, parent: null },
  { x: 140, y: 122, parent: 0 },
  { x: 380, y: 122, parent: 0 },
  { x: 80, y: 205, parent: 1 },
  { x: 200, y: 205, parent: 1 },
  { x: 320, y: 205, parent: 2 },
  { x: 440, y: 205, parent: 2 },
];

const TREE_META: Record<
  TreeAlgo,
  { name: string; time: string; space: string; codeLines: string[] }
> = {
  bfs: {
    name: "BFS (Level Order)",
    time: "O(V + E)",
    space: "O(V)",
    codeLines: [
      "def bfs(root):",
      "    q = deque([root])",
      "    while q:",
      "        node = q.popleft()",
      "        visit(node.val)",
      "        if node.left: q.append(node.left)",
      "        if node.right: q.append(node.right)",
    ],
  },
  inorder: {
    name: "Inorder DFS (Sorted)",
    time: "O(n)",
    space: "O(h)",
    codeLines: [
      "def inorder(node):",
      "    if not node: return",
      "    inorder(node.left)",
      "    visit(node.val)",
      "    inorder(node.right)",
    ],
  },
  preorder: {
    name: "Preorder DFS",
    time: "O(n)",
    space: "O(h)",
    codeLines: [
      "def preorder(node):",
      "    if not node: return",
      "    visit(node.val)",
      "    preorder(node.left)",
      "    preorder(node.right)",
    ],
  },
  "bst-search": {
    name: "BST Search",
    time: "O(log n)",
    space: "O(1)",
    codeLines: [
      "def bst_search(node, target):",
      "    while node:",
      "        if node.val == target:",
      "            return node",
      "        elif target < node.val:",
      "            node = node.left",
      "        else:",
      "            node = node.right",
      "    return None",
    ],
  },
};

function buildBstHeapFromSorted(sorted7: number[]): number[] {
  // Sorted array -> balanced 7-node BST in level-order indices
  // [s3, s1, s5, s0, s2, s4, s6]
  return [
    sorted7[3],
    sorted7[1],
    sorted7[5],
    sorted7[0],
    sorted7[2],
    sorted7[4],
    sorted7[6],
  ];
}

function buildTreeFrames(
  heap: number[],
  algo: TreeAlgo,
  target: number
): TreeFrame[] {
  const frames: TreeFrame[] = [
    {
      activeIdx: null,
      visited: [],
      foundIdx: null,
      order: [],
      activeLine: 0,
      caption: `Binary Search Tree ready (${heap.length} nodes). Press Play or Step.`,
    },
  ];

  const visited: number[] = [];
  const order: number[] = [];

  if (algo === "bfs") {
    const q = [0];
    while (q.length > 0) {
      const idx = q.shift()!;
      visited.push(idx);
      order.push(heap[idx]);
      frames.push({
        activeIdx: idx,
        visited: [...visited],
        foundIdx: null,
        order: [...order],
        activeLine: 4,
        caption: `Dequeued & visited node ${heap[idx]} (level-order).`,
      });
      if (2 * idx + 1 < heap.length) q.push(2 * idx + 1);
      if (2 * idx + 2 < heap.length) q.push(2 * idx + 2);
    }
    return frames;
  }

  if (algo === "inorder" || algo === "preorder") {
    const dfs = (idx: number) => {
      if (idx >= heap.length) return;
      if (algo === "preorder") {
        visited.push(idx);
        order.push(heap[idx]);
        frames.push({
          activeIdx: idx,
          visited: [...visited],
          foundIdx: null,
          order: [...order],
          activeLine: 2,
          caption: `Preorder visit: ${heap[idx]} before recursing into children.`,
        });
      }
      dfs(2 * idx + 1);
      if (algo === "inorder") {
        visited.push(idx);
        order.push(heap[idx]);
        frames.push({
          activeIdx: idx,
          visited: [...visited],
          foundIdx: null,
          order: [...order],
          activeLine: 3,
          caption: `Inorder visit: ${heap[idx]} (ascending BST order).`,
        });
      }
      dfs(2 * idx + 2);
    };
    dfs(0);
    return frames;
  }

  // bst-search
  let curr: number | null = 0;
  while (curr !== null && curr < heap.length) {
    const val = heap[curr];
    visited.push(curr);
    order.push(val);
    frames.push({
      activeIdx: curr,
      visited: [...visited],
      foundIdx: null,
      order: [...order],
      activeLine: 2,
      caption: `Checking node ${val} against target ${target}.`,
    });

    if (val === target) {
      frames.push({
        activeIdx: curr,
        visited: [...visited],
        foundIdx: curr,
        order: [...order],
        activeLine: 3,
        caption: `Found ${target} in ${visited.length} steps!`,
      });
      return frames;
    }

    if (target < val) {
      frames.push({
        activeIdx: curr,
        visited: [...visited],
        foundIdx: null,
        order: [...order],
        activeLine: 5,
        caption: `${target} < ${val}: Moving to left child.`,
      });
      curr = 2 * curr + 1 < heap.length ? 2 * curr + 1 : null;
    } else {
      frames.push({
        activeIdx: curr,
        visited: [...visited],
        foundIdx: null,
        order: [...order],
        activeLine: 7,
        caption: `${target} > ${val}: Moving to right child.`,
      });
      curr = 2 * curr + 2 < heap.length ? 2 * curr + 2 : null;
    }
  }

  frames.push({
    activeIdx: null,
    visited: [...visited],
    foundIdx: null,
    order: [...order],
    activeLine: 8,
    caption: `Target ${target} not found in BST.`,
  });
  return frames;
}

const DEFAULT_SORTED = [8, 14, 19, 25, 31, 42, 56];

export function TreeGraphVisualizer() {
  const [algo, setAlgo] = useState<TreeAlgo>("bfs");
  const [sortedValues, setSortedValues] = useState<number[]>(DEFAULT_SORTED);
  const [target, setTarget] = useState<number>(42);
  const [speed, setSpeed] = useState<SpeedOption>(1);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const heap = useMemo(
    () => buildBstHeapFromSorted(sortedValues),
    [sortedValues]
  );

  const nodes: TreeNodePos[] = useMemo(
    () =>
      heap.map((val, idx) => ({
        idx,
        val,
        x: COORDS[idx].x,
        y: COORDS[idx].y,
        parentIdx: COORDS[idx].parent,
      })),
    [heap]
  );

  const meta = TREE_META[algo];
  const frames = useMemo(
    () => buildTreeFrames(heap, algo, target),
    [heap, algo, target]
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
    const unique = new Set<number>();
    while (unique.size < 7) {
      unique.add(Math.floor(Math.random() * 85) + 10);
    }
    const nextSorted = Array.from(unique).sort((a, b) => a - b);
    setSortedValues(nextSorted);
    setTarget(nextSorted[5]);
    setStepIdx(0);
  }

  return (
    <div className="space-y-4">
      {/* Control Toolbar */}
      <div className="cv-card p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-zinc-600">
            <span className="font-mono uppercase tracking-wider text-[11px] font-medium">
              Traversal
            </span>
            <select
              value={algo}
              onChange={(e) => {
                setIsPlaying(false);
                setAlgo(e.target.value as TreeAlgo);
                setStepIdx(0);
              }}
              aria-label="Tree Algorithm"
              className="px-3 py-1.5 rounded-lg bg-white border border-zinc-300 text-sm font-medium text-zinc-950 focus:outline-none focus:border-zinc-950"
            >
              <option value="bfs">BFS (Level Order)</option>
              <option value="inorder">Inorder DFS</option>
              <option value="preorder">Preorder DFS</option>
              <option value="bst-search">BST Search</option>
            </select>
          </label>

          {algo === "bst-search" && (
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
                aria-label="BST Search Target"
                className="px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-300 text-sm font-mono font-semibold text-amber-900 focus:outline-none focus:border-amber-600"
              >
                {sortedValues.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
                <option value={99}>99 (Missing)</option>
              </select>
            </label>
          )}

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
            Randomize Tree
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
        <div className="cv-card p-5 flex flex-col justify-between gap-4">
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

          {/* SVG Binary Tree */}
          <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3 flex items-center justify-center">
            <svg
              viewBox="0 0 520 250"
              className="w-full max-w-[560px] h-auto"
              role="img"
              aria-label="Binary Search Tree Visualization"
            >
              {/* Edges */}
              {nodes.map((node) => {
                if (node.parentIdx === null) return null;
                const parent = nodes[node.parentIdx];
                const edgeVisited =
                  frame.visited.includes(node.idx) &&
                  frame.visited.includes(parent.idx);
                return (
                  <line
                    key={`edge-${node.idx}`}
                    x1={parent.x}
                    y1={parent.y}
                    x2={node.x}
                    y2={node.y}
                    stroke={edgeVisited ? "#059669" : "#D4D4D8"}
                    strokeWidth={edgeVisited ? 2.5 : 1.75}
                  />
                );
              })}

              {/* Nodes */}
              {nodes.map((node) => {
                const isFound = frame.foundIdx === node.idx;
                const isActive = frame.activeIdx === node.idx;
                const isVisited = frame.visited.includes(node.idx);

                let fill = "#FFFFFF";
                let stroke = "#18181B";
                let textFill = "#09090B";
                if (isFound) {
                  fill = "#D1FAE5";
                  stroke = "#059669";
                  textFill = "#065F46";
                } else if (isActive) {
                  fill = "#FEF3C7";
                  stroke = "#D97706";
                  textFill = "#92400E";
                } else if (isVisited) {
                  fill = "#ECFDF5";
                  stroke = "#10B981";
                  textFill = "#065F46";
                }

                return (
                  <g key={node.idx}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={22}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isActive || isFound ? 3 : 2}
                    />
                    <text
                      x={node.x}
                      y={node.y + 5}
                      textAnchor="middle"
                      fill={textFill}
                      fontSize="13"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      {node.val}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Traversal Output Trail */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
              <span className="text-zinc-500 mr-1">Visited Order:</span>
              {frame.order.length === 0 ? (
                <span className="text-zinc-400">—</span>
              ) : (
                frame.order.map((val, idx) => (
                  <span
                    key={`${val}-${idx}`}
                    className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold"
                  >
                    {val}
                  </span>
                ))
              )}
            </div>
            <span className="text-[11px] font-mono font-semibold text-zinc-900">
              {meta.name}
            </span>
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
                <div className="text-[10px] text-zinc-500">Visited</div>
                <div className="text-base font-bold text-emerald-700 mt-0.5">
                  {frame.visited.length} / {heap.length}
                </div>
              </div>
              <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-2.5">
                <div className="text-[10px] text-zinc-500">Step</div>
                <div className="text-base font-bold text-amber-700 mt-0.5">
                  {safeStepIdx}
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
