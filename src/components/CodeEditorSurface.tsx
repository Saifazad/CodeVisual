"use client";

import React from "react";

interface CodeEditorSurfaceProps {
  title: string;
  languageBadge: string;
  code: string;
  onChange: (next: string) => void;
  ariaLabel: string;
  headerActions: React.ReactNode;
  children?: React.ReactNode;
}

/** Shared IDE-style code editor shell with macOS dots, line gutter, and Tab indentation. */
export function CodeEditorSurface({
  title,
  languageBadge,
  code,
  onChange,
  ariaLabel,
  headerActions,
  children,
}: CodeEditorSurfaceProps) {
  const lineCount = Math.max(8, code.split("\n").length);

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key !== "Tab") return;
    e.preventDefault();
    const target = e.currentTarget;
    const start = target.selectionStart;
    const end = target.selectionEnd;
    const next = code.slice(0, start) + "    " + code.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      target.selectionStart = start + 4;
      target.selectionEnd = start + 4;
    });
  }

  return (
    <section className="rounded-2xl cv-card overflow-hidden">
      <div className="px-4 sm:px-5 py-3 border-b border-zinc-200 bg-zinc-50 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs sm:text-sm font-semibold text-zinc-950 truncate">
            {title}
          </span>
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold shrink-0">
            {languageBadge}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">{headerActions}</div>
      </div>

      {/* Light Studio Editor Body with Line Gutter */}
      <div className="flex bg-white border-b border-zinc-200">
        <div
          aria-hidden="true"
          className="py-4 px-3 text-right font-mono text-xs leading-relaxed text-zinc-400 select-none border-r border-zinc-200/80 bg-zinc-50/80 shrink-0"
        >
          {Array.from({ length: lineCount }, (_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          rows={Math.min(18, Math.max(8, lineCount))}
          aria-label={ariaLabel}
          className="w-full p-4 bg-white text-zinc-950 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none resize-y"
        />
      </div>

      {children}
    </section>
  );
}
