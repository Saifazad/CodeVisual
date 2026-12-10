"use client";

import React, { useRef, useState } from "react";
import {
  CheckCircle2,
  FlaskConical,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
  XCircle,
} from "lucide-react";
import type { PracticeTestCase } from "@/data/curriculum";
import { explainPythonError } from "@/lib/pythonErrorHelper";
import { markCodeExecuted, saveEditorCode, useProgress } from "@/lib/progress";
import { CodeEditorSurface } from "@/components/CodeEditorSurface";

interface LivePythonRunnerProps {
  initialCode: string;
  title?: string;
  storageKey?: string;
  testCases?: PracticeTestCase[];
  onAllTestsPassed?: () => void;
}

interface TestResultItem {
  label: string;
  passed: boolean;
  actual: string;
  expected: string;
}

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (opts: { batched: (msg: string) => void }) => void;
  setStderr: (opts: { batched: (msg: string) => void }) => void;
}

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<PyodideInstance>;
  }
}

const TEST_MARKER = "__CODEVISUAL_TEST_RESULTS__:";

export function LivePythonRunner({
  initialCode,
  title = "Live Python Playground",
  storageKey,
  testCases,
  onAllTestsPassed,
}: LivePythonRunnerProps) {
  const { progress } = useProgress();
  const [draftOverride, setDraftOverride] = useState<string | null>(null);
  const code =
    (storageKey ? progress.savedCode[storageKey] : draftOverride) ?? initialCode;
  const [output, setOutput] = useState<string>(
    "Click 'Run Python' to execute your code right inside the browser."
  );
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );
  const [testResults, setTestResults] = useState<TestResultItem[] | null>(null);
  const pyodideRef = useRef<PyodideInstance | null>(null);

  async function ensurePyodide(): Promise<PyodideInstance> {
    if (pyodideRef.current) return pyodideRef.current;

    if (!window.loadPyodide) {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src =
          "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js";
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () =>
          reject(new Error("Could not load in-browser Python runtime."));
        document.head.appendChild(script);
      });
    }

    if (!window.loadPyodide) {
      throw new Error("Python runtime unavailable.");
    }

    const instance = await window.loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/",
    });
    pyodideRef.current = instance;
    return instance;
  }

  async function executePython(runTests: boolean) {
    setStatus("loading");
    if (!runTests) {
      setTestResults(null);
    }
    const logs: string[] = [];

    try {
      const pyodide = await ensurePyodide();
      pyodide.setStdout({ batched: (msg) => logs.push(msg) });
      pyodide.setStderr({ batched: (msg) => logs.push(`Error: ${msg}`) });

      const escapedUserCode = JSON.stringify(code);
      if (runTests && testCases && testCases.length > 0) {
        const serializedCases = JSON.stringify(testCases);
        const harness = `
import json as _cv_json
_cv_ns = {}
exec(${escapedUserCode}, _cv_ns)
_cv_cases = _cv_json.loads(${JSON.stringify(serializedCases)})
_cv_results = []
for _tc in _cv_cases:
    try:
        _actual = eval(_tc["call"], _cv_ns)
        _expected = eval(_tc["expected"], _cv_ns)
        _cv_results.append({
            "label": _tc["label"],
            "passed": _actual == _expected,
            "actual": repr(_actual),
            "expected": repr(_expected),
        })
    except Exception as _err:
        _cv_results.append({
            "label": _tc["label"],
            "passed": False,
            "actual": f"Error: {_err}",
            "expected": _tc["expected"],
        })
print("${TEST_MARKER}" + _cv_json.dumps(_cv_results))
`;
        await pyodide.runPythonAsync(harness);

        const userLogs: string[] = [];
        let parsedResults: TestResultItem[] = [];
        for (const line of logs) {
          if (line.startsWith(TEST_MARKER)) {
            parsedResults = JSON.parse(
              line.slice(TEST_MARKER.length)
            ) as TestResultItem[];
          } else {
            userLogs.push(line);
          }
        }

        setTestResults(parsedResults);
        setOutput(
          userLogs.length > 0
            ? userLogs.join("\n")
            : "(Tests executed — inspect results below)"
        );
        const allPassed =
          parsedResults.length > 0 && parsedResults.every((r) => r.passed);
        setStatus(allPassed ? "done" : "error");
        if (allPassed) {
          onAllTestsPassed?.();
        }
      } else {
        await pyodide.runPythonAsync(`exec(${escapedUserCode}, {})`);
        setOutput(
          logs.length > 0
            ? logs.join("\n")
            : "(Program finished with no printed output)"
        );
        setStatus("done");
        if (storageKey?.startsWith("lesson:")) {
          markCodeExecuted(storageKey.slice("lesson:".length));
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setOutput(logs.length > 0 ? `${logs.join("\n")}\n${msg}` : msg);
      setStatus("error");
      if (storageKey?.startsWith("lesson:")) {
        markCodeExecuted(storageKey.slice("lesson:".length));
      }
      if (runTests) {
        setTestResults(null);
      }
    }
  }

  const passedCount = testResults?.filter((r) => r.passed).length ?? 0;
  const totalCount = testResults?.length ?? 0;
  const errorHint = status === "error" ? explainPythonError(output) : null;

  return (
    <CodeEditorSurface
      title={title}
      languageBadge="Python 3"
      code={code}
      onChange={(next) => {
        setDraftOverride(next);
        if (storageKey) saveEditorCode(storageKey, next);
      }}
      ariaLabel="Python code editor"
      headerActions={
        <>
          <button
            type="button"
            onClick={() => {
              setDraftOverride(null);
              if (storageKey) saveEditorCode(storageKey, null);
              setOutput("Reset to starter snippet.");
              setStatus("idle");
              setTestResults(null);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/70 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>

          <button
            type="button"
            onClick={() => executePython(false)}
            disabled={status === "loading"}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-60 transition shadow-xs"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                Run Python
              </>
            )}
          </button>

          {testCases && testCases.length > 0 && (
            <button
              type="button"
              onClick={() => executePython(true)}
              disabled={status === "loading"}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-zinc-100 text-zinc-950 border border-zinc-300 disabled:opacity-60 transition shadow-2xs"
            >
              <FlaskConical className="w-3.5 h-3.5 text-zinc-700" />
              Run Tests ({testCases.length})
            </button>
          )}
        </>
      }
    >
      <div className="p-4 bg-zinc-50/90 space-y-4">
        <div>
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

        {errorHint && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
              <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
              Smart Error Helper ({errorHint.errorType})
            </div>
            <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed">
              {progress.preferredLang === "hinglish"
                ? errorHint.hinglish
                : errorHint.en}
            </p>
            <p className="text-[11px] font-mono text-amber-900 font-medium">
              Fix: {errorHint.quickFix}
            </p>
          </div>
        )}

        {testResults && (
          <div className="pt-3 border-t border-zinc-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Test Cases
              </span>
              <span
                className={`text-xs font-mono font-semibold ${
                  passedCount === totalCount
                    ? "text-emerald-700"
                    : "text-amber-700"
                }`}
              >
                {passedCount}/{totalCount} Passed
              </span>
            </div>

            <div className="space-y-2">
              {testResults.map((res, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl px-3.5 py-2.5 border text-xs font-mono flex flex-wrap items-center justify-between gap-2 ${
                    res.passed
                      ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                      : "bg-rose-50 border-rose-200 text-rose-900"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {res.passed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    )}
                    <span>{res.label}</span>
                  </div>
                  <div className="text-[11px] text-zinc-600">
                    got <span className="text-zinc-950 font-semibold">{res.actual}</span> •
                    expected{" "}
                    <span className="text-emerald-700 font-semibold">{res.expected}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </CodeEditorSurface>
  );
}
