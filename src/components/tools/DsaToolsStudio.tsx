"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  BarChart3,
  GitBranch,
  Layers,
  Link2,
  Terminal,
} from "lucide-react";
import { ArraySortingVisualizer } from "@/components/tools/ArraySortingVisualizer";
import { LinkedListVisualizer } from "@/components/tools/LinkedListVisualizer";
import { TreeGraphVisualizer } from "@/components/tools/TreeGraphVisualizer";
import { RecursionStackVisualizer } from "@/components/RecursionStackVisualizer";
import { MultiLangCompiler } from "@/components/tools/MultiLangCompiler";

type ToolTabId =
  | "array-sorting"
  | "linked-list"
  | "tree-graph"
  | "recursion-stack"
  | "compiler";

const TABS: Array<{
  id: ToolTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "array-sorting", label: "Array & Sorting", icon: BarChart3 },
  { id: "linked-list", label: "Linked List", icon: Link2 },
  { id: "tree-graph", label: "Binary Tree / Graph", icon: GitBranch },
  { id: "recursion-stack", label: "Recursion Stack", icon: Layers },
  { id: "compiler", label: "Online Compiler", icon: Terminal },
];

export function DsaToolsStudio() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") as ToolTabId | null;
  const activeTab: ToolTabId = TABS.some((t) => t.id === tabParam)
    ? (tabParam as ToolTabId)
    : "array-sorting";

  return (
    <div className="space-y-6">
      {/* Top Bar: Tool Switcher Tabs */}
      <nav
        aria-label="DSA Tool Switcher"
        className="cv-card p-1.5 flex flex-wrap items-center gap-1.5"
      >
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() =>
                router.replace(`/tools?tab=${id}`, { scroll: false })
              }
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                isActive
                  ? "bg-zinc-100 border border-zinc-300 text-zinc-950 font-semibold shadow-2xs"
                  : "border border-transparent text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          );
        })}
      </nav>

      {/* Active Tool Workspace */}
      {activeTab === "array-sorting" && <ArraySortingVisualizer />}
      {activeTab === "linked-list" && <LinkedListVisualizer />}
      {activeTab === "tree-graph" && <TreeGraphVisualizer />}
      {activeTab === "recursion-stack" && <RecursionStackVisualizer />}
      {activeTab === "compiler" && <MultiLangCompiler />}
    </div>
  );
}
