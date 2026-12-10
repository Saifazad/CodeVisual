"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Editor, { type OnMount } from "@monaco-editor/react";
import {
  Check,
  Clock,
  Copy,
  Download,
  Eraser,
  History,
  Lightbulb,
  Loader2,
  Maximize2,
  Minimize2,
  Palette,
  Play,
  RotateCcw,
  Share2,
  Sparkles,
  Terminal,
  Wand2,
} from "lucide-react";
import {
  COMPILER_LANGUAGES,
  getCompilerSpec,
  type CompilerLangId,
} from "@/lib/compilerTemplates";
import { explainPythonError } from "@/lib/pythonErrorHelper";
import { saveEditorCode, useProgress } from "@/lib/progress";

type EditorThemeId = "codevisual-light" | "codevisual-dark" | "emerald-obsidian";

interface RunHistoryItem {
  id: number;
  lang: CompilerLangId;
  label: string;
  time: string;
  durationMs: number;
  ok: boolean;
  output: string;
}

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (opts: { batched: (msg: string) => void }) => void;
  setStderr: (opts: { batched: (msg: string) => void }) => void;
}

function formatJsArg(val: unknown): string {
  if (typeof val === "string") return val;
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
}

function encodeSharePayload(lang: CompilerLangId, code: string): string {
  const json = JSON.stringify({ lang, code });
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeSharePayload(
  token: string | null
): { lang: CompilerLangId; code: string } | null {
  if (!token) return null;
  try {
    const padded = token.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as {
      lang?: string;
      code?: string;
    };
    if (
      parsed.lang &&
      typeof parsed.code === "string" &&
      COMPILER_LANGUAGES.some((l) => l.id === parsed.lang)
    ) {
      return { lang: parsed.lang as CompilerLangId, code: parsed.code };
    }
    return null;
  } catch {
    return null;
  }
}

interface OnlineCompilerIDEProps {
  initialLang?: CompilerLangId;
  routeBase?: "/compiler" | "/tools";
}

export function OnlineCompilerIDE({
  initialLang = "python",
  routeBase = "/compiler",
}: OnlineCompilerIDEProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { progress } = useProgress();

  const shared = useMemo(
    () => decodeSharePayload(searchParams.get("share")),
    [searchParams]
  );

  const [lang, setLang] = useState<CompilerLangId>(shared?.lang ?? initialLang);
  const [drafts, setDrafts] = useState<Partial<Record<CompilerLangId, string>>>(
    () => (shared ? { [shared.lang]: shared.code } : {})
  );
  const [stdinMap, setStdinMap] = useState<
    Partial<Record<CompilerLangId, string>>
  >({});
  const [output, setOutput] = useState<string>(
    "Press 'Run' (or ⌘+Enter / Ctrl+Enter) to execute your code."
  );
  const [htmlPreview, setHtmlPreview] = useState<string | null>(null);
  const [runtimeInfo, setRuntimeInfo] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );
  const [fontSize, setFontSize] = useState<number>(14);
  const [themeId, setThemeId] = useState<EditorThemeId>("codevisual-light");
  const [zenMode, setZenMode] = useState<boolean>(false);
  const [sharedCopied, setSharedCopied] = useState<boolean>(false);
  const [codeCopied, setCodeCopied] = useState<boolean>(false);
  const [outCopied, setOutCopied] = useState<boolean>(false);
  const [rightTab, setRightTab] = useState<"terminal" | "history">("terminal");
  const [history, setHistory] = useState<RunHistoryItem[]>([]);
  const [cursorPos, setCursorPos] = useState<{ line: number; col: number }>({
    line: 1,
    col: 1,
  });
  const [splitPct, setSplitPct] = useState<number>(60);

  const pyodideRef = useRef<PyodideInstance | null>(null);
  const runHandlerRef = useRef<() => void>(() => {});
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);
  const monacoRef = useRef<Parameters<OnMount>[1] | null>(null);
  const splitContainerRef = useRef<HTMLDivElement | null>(null);

  const spec = getCompilerSpec(lang);
  const storageKey = `compiler:${lang}`;
  const code =
    drafts[lang] ?? progress.savedCode[storageKey] ?? spec.template;
  const stdinText = stdinMap[lang] ?? spec.defaultStdin;
  const lineCount = code.split("\n").length;

  function pushHistory(
    targetLang: CompilerLangId,
    label: string,
    durationMs: number,
    ok: boolean,
    outText: string
  ) {
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    setHistory((prev) => [
      {
        id: Date.now(),
        lang: targetLang,
        label,
        time,
        durationMs,
        ok,
        output: outText,
      },
      ...prev.slice(0, 7),
    ]);
  }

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

    if (!window.loadPyodide) throw new Error("Python runtime unavailable.");
    const instance = await window.loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/",
    });
    pyodideRef.current = instance;
    return instance;
  }

  async function handleRun() {
    setStatus("loading");
    setRuntimeInfo(null);
    setRightTab("terminal");

    if (lang === "html") {
      setHtmlPreview(code);
      setRuntimeInfo("Live Sandboxed HTML Preview");
      setStatus("done");
      pushHistory(lang, spec.label, 1, true, "Rendered HTML/CSS/JS preview.");
      return;
    }

    if (lang === "javascript" && !stdinText.trim()) {
      const started = performance.now();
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
        const ms = Math.round(performance.now() - started);
        const text =
          logs.length > 0
            ? logs.join("\n")
            : "(Program finished with no output)";
        setOutput(text);
        setRuntimeInfo(`In-Browser JS • ${ms}ms`);
        setStatus("done");
        pushHistory(lang, spec.label, ms, true, text);
      } catch (err) {
        const ms = Math.round(performance.now() - started);
        const msg = err instanceof Error ? err.message : String(err);
        setOutput(msg);
        setStatus("error");
        pushHistory(lang, spec.label, ms, false, msg);
      }
      return;
    }

    if (lang === "python" && !stdinText.trim()) {
      const started = performance.now();
      const logs: string[] = [];
      try {
        const pyodide = await ensurePyodide();
        pyodide.setStdout({ batched: (msg) => logs.push(msg) });
        pyodide.setStderr({ batched: (msg) => logs.push(`Error: ${msg}`) });
        await pyodide.runPythonAsync(`exec(${JSON.stringify(code)}, {})`);
        const ms = Math.round(performance.now() - started);
        const text =
          logs.length > 0
            ? logs.join("\n")
            : "(Program finished with no printed output)";
        setOutput(text);
        setRuntimeInfo(`Pyodide In-Browser • ${ms}ms`);
        setStatus("done");
        pushHistory(lang, spec.label, ms, true, text);
      } catch (err) {
        const ms = Math.round(performance.now() - started);
        const msg = err instanceof Error ? err.message : String(err);
        const combined = logs.length > 0 ? `${logs.join("\n")}\n${msg}` : msg;
        setOutput(combined);
        setStatus("error");
        pushHistory(lang, spec.label, ms, false, combined);
      }
      return;
    }

    try {
      const res = await fetch("/api/compile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: lang, code, stdin: stdinText }),
      });

      const data = (await res.json()) as {
        stdout?: string;
        stderr?: string;
        compileOutput?: string;
        exitCode?: number;
        runtime?: string;
        durationMs?: number;
        error?: string;
      };

      if (!res.ok) {
        const msg = data.error ?? `Compiler error (HTTP ${res.status})`;
        setOutput(msg);
        setStatus("error");
        pushHistory(lang, spec.label, 0, false, msg);
        return;
      }

      if (data.compileOutput) {
        const msg = `Compilation Error:\n${data.compileOutput}`;
        setOutput(msg);
        setRuntimeInfo(
          `${data.runtime ?? spec.label} • ${data.durationMs ?? 0}ms`
        );
        setStatus("error");
        pushHistory(lang, spec.label, data.durationMs ?? 0, false, msg);
        return;
      }

      const combined = [data.stdout, data.stderr].filter(Boolean).join("\n");
      const outText = combined || "(Program finished with no output)";
      const ok = (data.exitCode ?? 0) === 0 && !data.stderr;
      setOutput(outText);
      setRuntimeInfo(
        `${data.runtime ?? spec.label} • ${data.durationMs ?? 0}ms • exit ${data.exitCode ?? 0}`
      );
      setStatus(ok ? "done" : "error");
      pushHistory(lang, spec.label, data.durationMs ?? 0, ok, outText);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to reach compiler API.";
      setOutput(msg);
      setStatus("error");
      pushHistory(lang, spec.label, 0, false, msg);
    }
  }

  useEffect(() => {
    runHandlerRef.current = () => {
      void handleRun();
    };
  });

  const handleEditorMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;

    monaco.editor.defineTheme("codevisual-light", {
      base: "vs",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#FFFFFF",
        "editorLineNumber.foreground": "#A1A1AA",
        "editorLineNumber.activeForeground": "#09090B",
        "editor.lineHighlightBackground": "#F4F4F5",
      },
    });
    monaco.editor.defineTheme("codevisual-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#09090B",
        "editorLineNumber.foreground": "#4B5563",
        "editorLineNumber.activeForeground": "#A5B4FC",
        "editor.lineHighlightBackground": "#11111490",
      },
    });
    monaco.editor.defineTheme("emerald-obsidian", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#060D0C",
        "editorLineNumber.foreground": "#374151",
        "editorLineNumber.activeForeground": "#6EE7B7",
        "editor.lineHighlightBackground": "#064E3B40",
      },
    });

    monaco.editor.setTheme(themeId);

    editor.onDidChangeCursorPosition((e) => {
      setCursorPos({
        line: e.position.lineNumber,
        col: e.position.column,
      });
    });

    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      runHandlerRef.current();
    });
  };

  function handleCycleTheme() {
    const order: EditorThemeId[] = [
      "codevisual-light",
      "codevisual-dark",
      "emerald-obsidian",
    ];
    const next = order[(order.indexOf(themeId) + 1) % order.length];
    setThemeId(next);
    monacoRef.current?.editor.setTheme(next);
  }

  function handleFormatCode() {
    editorRef.current?.getAction("editor.action.formatDocument")?.run();
  }

  function handleSelectLang(nextLang: CompilerLangId) {
    setLang(nextLang);
    setStatus("idle");
    setRuntimeInfo(null);
    setHtmlPreview(null);
    setRightTab("terminal");
    const nextSpec = getCompilerSpec(nextLang);
    setOutput(`Ready to run ${nextSpec.label} (${nextSpec.fileName}).`);
    if (routeBase === "/compiler") {
      router.replace(`/compiler/${nextLang}`, { scroll: false });
    }
  }

  function handleStartDrag(e: React.PointerEvent<HTMLDivElement>) {
    e.preventDefault();
    const container = splitContainerRef.current;
    if (!container) return;

    const onMove = (ev: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const raw = ((ev.clientX - rect.left) / rect.width) * 100;
      setSplitPct(Math.min(76, Math.max(38, Math.round(raw))));
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  }

  function handleDownload() {
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = spec.fileName;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleCopyText(
    text: string,
    setter: React.Dispatch<React.SetStateAction<boolean>>
  ) {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      setTimeout(() => setter(false), 1600);
    } catch {
      // Ignore clipboard failures.
    }
  }

  async function handleShareLink() {
    const token = encodeSharePayload(lang, code);
    const url = `${window.location.origin}/compiler/${lang}?share=${token}`;
    await handleCopyText(url, setSharedCopied);
  }

  const errorHint =
    lang === "python" && status === "error" ? explainPythonError(output) : null;

  return (
    <div
      className={
        zenMode
          ? "fixed inset-0 z-50 bg-[#FAFAFA] p-3 sm:p-4 flex flex-col gap-2.5 overflow-hidden"
          : "space-y-2.5"
      }
    >
      {/* Unified Sleek IDE Command Bar */}
      <div className="cv-card px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {/* Mobile Language Dropdown (Left Rail handles desktop) */}
          <select
            value={lang}
            onChange={(e) => handleSelectLang(e.target.value as CompilerLangId)}
            aria-label="Select programming language"
            className="lg:hidden px-3 py-1.5 rounded-xl bg-white border border-zinc-300 text-xs font-semibold text-zinc-950 focus:outline-none focus:border-zinc-950"
          >
            {COMPILER_LANGUAGES.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label} ({l.fileName})
              </option>
            ))}
          </select>

          <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-xl bg-zinc-50 border border-zinc-200">
            <span
              className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${spec.badgeClass}`}
            >
              {spec.monogram}
            </span>
            <span className="font-mono text-xs text-zinc-950 font-semibold">
              {spec.fileName}
            </span>
            <span className="text-zinc-400">•</span>
            <span className="text-[11px] font-mono text-emerald-700 font-medium">
              {spec.runtimeLabel}
            </span>
          </div>

          {/* Quick Snippets */}
          {spec.snippets.length > 0 && (
            <div className="hidden md:flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-zinc-500 mx-1" />
              {spec.snippets.map((snip) => (
                <button
                  key={snip.name}
                  type="button"
                  onClick={() => {
                    setDrafts((prev) => ({ ...prev, [lang]: snip.code }));
                    saveEditorCode(storageKey, snip.code);
                    if (typeof snip.stdin === "string") {
                      setStdinMap((prev) => ({
                        ...prev,
                        [lang]: snip.stdin,
                      }));
                    }
                    setStatus("idle");
                  }}
                  className="px-2.5 py-1 rounded-lg bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 hover:border-zinc-400 text-[11px] text-zinc-700 hover:text-zinc-950 transition"
                >
                  {snip.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Toolbar Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="hidden sm:flex items-center gap-0.5 rounded-xl bg-zinc-100 border border-zinc-200 p-0.5">
            {[13, 14, 16].map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontSize(sz)}
                className={`px-2 py-1 rounded-lg text-[10px] font-mono transition ${
                  fontSize === sz
                    ? "bg-zinc-950 text-white font-semibold"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {sz}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCycleTheme}
            title="Switch editor theme"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200 text-xs text-zinc-700 hover:text-zinc-950 transition"
          >
            <Palette className="w-3.5 h-3.5 text-zinc-600" />
            <span className="hidden xl:inline">Theme</span>
          </button>

          <button
            type="button"
            onClick={handleFormatCode}
            title="Format document"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200 text-xs text-zinc-700 hover:text-zinc-950 transition"
          >
            <Wand2 className="w-3.5 h-3.5 text-amber-600" />
            <span className="hidden xl:inline">Format</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopyText(code, setCodeCopied)}
            title="Copy source code"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200 text-xs text-zinc-700 hover:text-zinc-950 transition"
          >
            {codeCopied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={handleShareLink}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200 text-xs text-zinc-700 hover:text-zinc-950 transition"
          >
            {sharedCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="hidden sm:inline">Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-zinc-600" />
                <span className="hidden sm:inline">Share</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            aria-label="Download source file"
            className="p-2 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-700 hover:text-zinc-950 transition"
          >
            <Download className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setDrafts((prev) => {
                const next = { ...prev };
                delete next[lang];
                return next;
              });
              saveEditorCode(storageKey, null);
              setOutput(`Reset ${spec.fileName} to starter template.`);
              setHtmlPreview(null);
              setRuntimeInfo(null);
              setStatus("idle");
            }}
            aria-label="Reset code"
            className="p-2 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-700 hover:text-zinc-950 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setZenMode((z) => !z)}
            aria-label="Toggle fullscreen IDE"
            className="p-2 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-700 hover:text-zinc-950 transition"
          >
            {zenMode ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={handleRun}
            disabled={status === "loading"}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-60 transition shadow-sm"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                Run
                <kbd className="hidden md:inline-block ml-1 text-[10px] font-mono opacity-85">
                  ⌘↵
                </kbd>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main 3-Pane IDE Body */}
      <div
        className={`flex flex-col lg:flex-row gap-2.5 ${
          zenMode ? "flex-1 min-h-0" : "min-h-[540px]"
        }`}
      >
        {/* Left Language Rail */}
        <aside className="hidden lg:flex w-44 shrink-0 flex-col gap-1 cv-card p-2 overflow-y-auto">
          <div className="px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-semibold">
            Languages ({COMPILER_LANGUAGES.length})
          </div>
          {COMPILER_LANGUAGES.map((item) => {
            const active = item.id === lang;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectLang(item.id)}
                className={`flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-medium transition text-left ${
                  active
                    ? "bg-zinc-100 border border-zinc-200 text-zinc-950 font-semibold shadow-2xs"
                    : "border border-transparent text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50"
                }`}
              >
                <span
                  className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border shrink-0 ${item.badgeClass}`}
                >
                  {item.monogram}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Resizable Editor + Terminal Container */}
        <div
          ref={splitContainerRef}
          className="flex-1 flex flex-col lg:flex-row gap-2.5 lg:gap-0 min-w-0"
        >
          {/* Monaco Editor Pane */}
          <div
            style={{ flexBasis: `${splitPct}%` }}
            className="cv-card overflow-hidden flex flex-col min-h-[380px] lg:flex-grow-0 lg:flex-shrink-0"
          >
            <div className="px-4 py-2 border-b border-zinc-200 bg-zinc-50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono text-xs text-zinc-800 font-medium px-2 py-0.5 rounded-md bg-white border border-zinc-200">
                  {spec.fileName}
                </span>
              </div>
              <span className="text-[10px] font-mono text-zinc-500">
                {themeId}
              </span>
            </div>

            <div className={`flex-1 min-h-[340px] ${themeId === "codevisual-light" ? "bg-white" : "bg-zinc-950"}`}>
              <Editor
                height="100%"
                language={spec.monacoLang}
                value={code}
                onChange={(val) => {
                  const next = val ?? "";
                  setDrafts((prev) => ({ ...prev, [lang]: next }));
                  saveEditorCode(storageKey, next);
                }}
                onMount={handleEditorMount}
                loading={
                  <div className="p-6 text-xs font-mono text-gray-500">
                    Loading Monaco code editor...
                  </div>
                }
                options={{
                  fontSize,
                  lineHeight: 22,
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  wordWrap: "on",
                  renderLineHighlight: "all",
                  bracketPairColorization: { enabled: true },
                  tabSize: 4,
                  padding: { top: 14, bottom: 14 },
                  smoothScrolling: true,
                  cursorBlinking: "smooth",
                }}
              />
            </div>
          </div>

          {/* Drag Handle (Desktop) */}
          <div
            onPointerDown={handleStartDrag}
            title="Drag to resize editor & terminal"
            className="hidden lg:flex w-2.5 items-center justify-center cursor-col-resize group select-none"
          >
            <div className="w-1 h-12 rounded-full bg-zinc-300 group-hover:bg-zinc-500 transition" />
          </div>

          {/* Right Output / History / Live Preview Pane */}
          <div className="flex-1 cv-card overflow-hidden flex flex-col min-h-[360px] min-w-0">
            <div className="px-3.5 py-2 border-b border-zinc-200 bg-zinc-50 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setRightTab("terminal")}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                    rightTab === "terminal"
                      ? "bg-white border border-zinc-200 text-zinc-950 shadow-2xs"
                      : "text-zinc-500 hover:text-zinc-950"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      status === "loading"
                        ? "bg-amber-500 animate-pulse"
                        : status === "error"
                        ? "bg-rose-500"
                        : status === "done"
                        ? "bg-emerald-500"
                        : "bg-zinc-400"
                    }`}
                  />
                  <Terminal className="w-3.5 h-3.5 text-emerald-600" />
                  {lang === "html" ? "Preview" : "Terminal"}
                </button>

                {lang !== "html" && (
                  <button
                    type="button"
                    onClick={() => setRightTab("history")}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      rightTab === "history"
                        ? "bg-white border border-zinc-200 text-zinc-950 shadow-2xs"
                        : "text-zinc-500 hover:text-zinc-950"
                    }`}
                  >
                    <History className="w-3.5 h-3.5 text-zinc-600" />
                    History ({history.length})
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1">
                {lang !== "html" && rightTab === "terminal" && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleCopyText(output, setOutCopied)}
                      title="Copy output"
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-950 hover:bg-zinc-200/70 transition"
                    >
                      {outCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOutput("Terminal cleared.");
                        setRuntimeInfo(null);
                        setStatus("idle");
                      }}
                      title="Clear terminal"
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-950 hover:bg-zinc-200/70 transition"
                    >
                      <Eraser className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {lang === "html" ? (
              <div className="flex-1 bg-white min-h-[320px]">
                <iframe
                  title="HTML Live Preview"
                  sandbox="allow-scripts"
                  srcDoc={htmlPreview ?? code}
                  className="w-full h-full min-h-[320px] border-0 bg-white"
                />
              </div>
            ) : rightTab === "history" ? (
              <div className="flex-1 overflow-auto p-3 space-y-2 bg-zinc-50/70">
                {history.length === 0 ? (
                  <div className="text-xs text-zinc-500 text-center py-10">
                    Run code to see your execution history here.
                  </div>
                ) : (
                  history.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setOutput(item.output);
                        setStatus(item.ok ? "done" : "error");
                        setRuntimeInfo(
                          `${item.label} • ${item.durationMs}ms (${item.time})`
                        );
                        setRightTab("terminal");
                      }}
                      className="w-full text-left rounded-xl p-3 bg-white hover:bg-zinc-50 border border-zinc-200 space-y-1 transition shadow-2xs"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span
                          className={
                            item.ok ? "text-emerald-700 font-semibold" : "text-rose-700 font-semibold"
                          }
                        >
                          {item.ok ? "✓ PASS" : "✕ ERROR"} • {item.label}
                        </span>
                        <span className="inline-flex items-center gap-1 text-zinc-500">
                          <Clock className="w-3 h-3" />
                          {item.durationMs}ms • {item.time}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-zinc-600 truncate">
                        {item.output}
                      </p>
                    </button>
                  ))
                )}
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-between divide-y divide-zinc-200 bg-white">
                <div className="p-4 flex-1 overflow-auto space-y-3">
                  {runtimeInfo && (
                    <div className="text-[11px] font-mono text-zinc-500 pb-2 border-b border-zinc-100 flex items-center justify-between">
                      <span>$ run {spec.fileName}</span>
                      <span className="text-emerald-700 font-semibold">{runtimeInfo}</span>
                    </div>
                  )}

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

                  {errorHint && (
                    <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-1">
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                        Smart Error Helper ({errorHint.errorType})
                      </div>
                      <p className="text-xs text-zinc-800 leading-relaxed">
                        {progress.preferredLang === "hinglish"
                          ? errorHint.hinglish
                          : errorHint.en}
                      </p>
                      <p className="text-[11px] font-mono text-amber-900 font-medium">
                        Fix: {errorHint.quickFix}
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-3.5 space-y-1.5 bg-zinc-50/80">
                  <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-zinc-500">
                    Custom Input (stdin)
                  </label>
                  <textarea
                    value={stdinText}
                    onChange={(e) =>
                      setStdinMap((prev) => ({
                        ...prev,
                        [lang]: e.target.value,
                      }))
                    }
                    rows={3}
                    spellCheck={false}
                    placeholder="Optional stdin lines for input(), Scanner, scanf, cin..."
                    className="w-full p-2.5 rounded-xl bg-white border border-zinc-200 font-mono text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-950 resize-y"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* VS Code Bottom Status Bar */}
      <div className="rounded-xl bg-white border border-zinc-200 px-3.5 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-600 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="text-zinc-950 font-semibold">{spec.label}</span>
          <span>
            Ln {cursorPos.line}, Col {cursorPos.col}
          </span>
          <span className="hidden sm:inline">{lineCount} lines</span>
          <span className="hidden md:inline">Spaces: 4</span>
          <span className="hidden md:inline">UTF-8</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-zinc-500 hidden sm:inline">
            Shortcut: ⌘/Ctrl + Enter to Run
          </span>
          <span className="text-emerald-700 font-medium">
            {runtimeInfo ?? spec.runtimeLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
