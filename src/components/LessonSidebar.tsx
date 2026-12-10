"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ChevronDown } from "lucide-react";
import type { ModuleItem } from "@/data/curriculum";
import { useProgress } from "@/lib/progress";

interface LessonSidebarProps {
  trackTitle: string;
  modules: ModuleItem[];
  currentSlug: string;
}

export function LessonSidebar({
  trackTitle,
  modules,
  currentSlug,
}: LessonSidebarProps) {
  const { progress } = useProgress();
  const activeModId =
    modules.find((m) => m.lessons.some((l) => l.slug === currentSlug))?.id ??
    modules[0]?.id;

  const [openModules, setOpenModules] = useState<Record<string, boolean>>(() =>
    activeModId ? { [activeModId]: true } : {}
  );

  function toggleModule(modId: string) {
    setOpenModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  }

  return (
    <aside className="lg:col-span-3 space-y-4">
      <div className="rounded-2xl cv-card p-4 space-y-4 sticky top-24 max-h-[calc(100vh-7.5rem)] overflow-y-auto">
        <Link
          href="/tracks"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-600 hover:text-zinc-950 font-medium transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to {trackTitle}
        </Link>

        <div className="space-y-2.5">
          {modules.map((mod) => {
            const isOpen = !!openModules[mod.id];
            const doneCount = mod.lessons.filter((l) =>
              progress.completedLessons.includes(l.slug)
            ).length;

            return (
              <div
                key={mod.id}
                className="rounded-xl bg-zinc-50 border border-zinc-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left hover:bg-zinc-100/80 transition"
                >
                  <span className="text-[11px] font-semibold text-zinc-900 leading-snug">
                    {mod.title}
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] font-mono text-zinc-500">
                      {doneCount}/{mod.lessons.length}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-zinc-500 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-2 pb-2 space-y-1 border-t border-zinc-200 pt-1.5 bg-white">
                    {mod.lessons.map((item) => {
                      const isCurrent = item.slug === currentSlug;
                      const isDone = progress.completedLessons.includes(
                        item.slug
                      );
                      return (
                        <Link
                          key={item.slug}
                          href={`/learn/${item.slug}`}
                          className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs transition border ${
                            isCurrent
                              ? "bg-emerald-50 border-emerald-200 text-emerald-900 font-semibold shadow-2xs"
                              : "border-transparent text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/80"
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            {isDone && (
                              <CheckCircle2
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  isCurrent ? "text-emerald-600" : "text-emerald-600"
                                }`}
                              />
                            )}
                            <span className="truncate">{item.title}</span>
                          </span>
                          <span
                            className={`text-[10px] font-mono shrink-0 ${
                              isCurrent ? "text-zinc-400" : "text-zinc-400"
                            }`}
                          >
                            {item.readTime}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
