"use client";

import React, { useState } from "react";
import { Check, Copy, Loader2, Play, RotateCcw } from "lucide-react";
import type { CodeLanguage } from "@/data/types";
import { LivePythonRunner } from "@/components/LivePythonRunner";
import { CodeEditorSurface } from "@/components/CodeEditorSurface";
import { markCodeExecuted, saveEditorCode, useProgress } from "@/lib/progress";

interface CodePlaygroundProps {
  language?: CodeLanguage;
  previewOnly?: boolean;
  initialCode: string;
  expectedOutput?: string;
  storageKey?: string;
}

const LANG_LABEL: Record<CodeLanguage, string> = {
  python: "Python 3",
  javascript: "JavaScript",
  java: "Java",
  c: "C",
  cpp: "C++",
  sql: "MySQL",
};

function formatJsArg(val: unknown): string {
  if (typeof val === "string") return val;
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
}

export function CodePlayground({
  language = "python",
  previewOnly = false,
  initialCode,
  expectedOutput,
  storageKey,
}: CodePlaygroundProps) {
  const { progress } = useProgress();
  const [draftOverride, setDraftOverride] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isLiveJs = language === "javascript" && !previewOnly;
  const isLivePython = language === "python" && !previewOnly;
  const isCompilable =
    !previewOnly &&
    (language === "java" ||
      language === "c" ||
      language === "cpp" ||
      language === "sql");

  const [output, setOutput] = useState<string>(
    isLiveJs
      ? "Click 'Run JavaScript' to execute your code right inside the browser."
      : isCompilable
      ? language === "sql"
        ? "Click 'Run MySQL' to execute SQL queries live (SQLite 3 sandbox)."
        : `Click 'Run ${LANG_LABEL[language]}' to compile and execute this snippet.`
      : "Click 'Show Sample Output' to view the expected result of this example."
  );
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );

  if (isLivePython) {
    return (
      <LivePythonRunner
        initialCode={initialCode}
        storageKey={storageKey}
        title="Live Python Playground"
      />
    );
  }

  const code =
    (storageKey ? progress.savedCode[storageKey] : draftOverride) ?? initialCode;

  async function handleRun() {
    if (isLiveJs) {
      const logs: string[] = [];
      const customConsole = {
        log: (...args: unknown[]) => logs.push(args.map(formatJsArg).join(" ")),
        error: (...args: unknown[]) =>
          logs.push(`Error: ${args.map(formatJsArg).join(" ")}`),
        warn: (...args: unknown[]) =>
          logs.push(`Warn: ${args.map(formatJsArg).join(" ")}`),
      };
      try {
        const fn = new Function("console", code);
        fn(customConsole);
        setOutput(
          logs.length > 0
            ? logs.join("\n")
            : "(Program finished with no console output)"
        );
        setStatus("done");
      } catch (err) {
        setOutput(err instanceof Error ? err.message : String(err));
        setStatus("error");
      }
      if (storageKey?.startsWith("lesson:")) {
        markCodeExecuted(storageKey.slice("lesson:".length));
      }
      return;
    }

    if (isCompilable) {
      setStatus("loading");
      try {
        const res = await fetch("/api/compile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ language, code }),
        });
        const data = (await res.json()) as {
          stdout?: string;
          stderr?: string;
          compileOutput?: string;
          exitCode?: number;
          error?: string;
        };

        if (res.status === 503 && expectedOutput) {
          setOutput(
            `${expectedOutput}\n\n(Remote compiler not configured — showing sample output.)`
          );
          setStatus("done");
          return;
        }

        if (!res.ok) {
          setOutput(data.error ?? `Compiler error (HTTP ${res.status})`);
          setStatus("error");
          return;
        }

        if (data.compileOutput) {
          setOutput(`Compilation Error:\n${data.compileOutput}`);
          setStatus("error");
          return;
        }

        const combined = [data.stdout, data.stderr].filter(Boolean).join("\n");
        setOutput(combined || "(Program finished with no output)");
        setStatus((data.exitCode ?? 0) === 0 && !data.stderr ? "done" : "error");
        if (storageKey?.startsWith("lesson:")) {
          markCodeExecuted(storageKey.slice("lesson:".length));
        }
      } catch (err) {
        setOutput(
          err instanceof Error ? err.message : "Failed to reach compiler API."
        );
        setStatus("error");
      }
      return;
    }

    setOutput(
      expectedOutput
        ? `${expectedOutput}\n\n(Sample preview output for ${LANG_LABEL[language]}.)`
        : `(Sample snippet for ${LANG_LABEL[language]}.)`
    );
    setStatus("done");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard permission denials.
    }
  }

  return (
    <CodeEditorSurface
      title={
        isLiveJs
          ? `${LANG_LABEL[language]} Live Playground`
          : isCompilable
          ? `${LANG_LABEL[language]} Compiler Sandbox`
          : `${LANG_LABEL[language]} Code Lab`
      }
      languageBadge={LANG_LABEL[language]}
      code={code}
      onChange={(next) => {
        setDraftOverride(next);
        if (storageKey) saveEditorCode(storageKey, next);
      }}
      ariaLabel={`${LANG_LABEL[language]} code editor`}
      headerActions={
        <>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/70 transition"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setDraftOverride(null);
              if (storageKey) saveEditorCode(storageKey, null);
              setOutput("Reset to starter snippet.");
              setStatus("idle");
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/70 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>

          <button
            type="button"
            onClick={handleRun}
            disabled={status === "loading"}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-60 transition shadow-xs"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Compiling...
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                {isLiveJs || isCompilable
                  ? `Run ${LANG_LABEL[language]}`
                  : "Show Sample Output"}
              </>
            )}
          </button>
        </>
      }
    >
      <div className="p-4 bg-zinc-50/90">
        <div className="flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              status === "error"
                ? "bg-rose-500"
                : status === "done"
                ? "bg-emerald-500"
                : status === "loading"
                ? "bg-amber-500 animate-pulse"
                : "bg-zinc-400"
            }`}
          />
          Output Console
        </div>
        <pre
          className={`font-mono text-xs sm:text-sm whitespace-pre-wrap leading-relaxed ${
            status === "error"
              ? "text-rose-700"
              : status === "done"
              ? "text-emerald-700 font-medium"
              : "text-zinc-600"
          }`}
        >
          {output}
        </pre>
      </div>
    </CodeEditorSurface>
  );
}
