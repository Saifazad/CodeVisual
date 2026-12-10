"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowDown,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  ExternalLink,
  Languages,
  Lightbulb,
  MessageCircle,
  Play,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import type { CodeLanguage, LessonExplanation } from "@/data/types";
import {
  saveEditorCode,
  setPreferredLang,
  useProgress,
  type ExplanationLang,
} from "@/lib/progress";

interface LessonExplanationSectionProps {
  explain: {
    en: LessonExplanation;
    hinglish: LessonExplanation;
  };
  lessonSlug?: string;
  codeLanguage?: CodeLanguage;
  previewOnly?: boolean;
}

function isRunnableSnippet(text: string): boolean {
  const t = text.trim();
  if (!t || t.includes("...") || t.length > 260) return false;
  return !/^(Calling|Running|Assuming|Using|Putting|Forgetting|Missing|Writing|Expecting|Holding|Passing|Keep|Enforce|Wrap)\b/.test(
    t
  );
}

type SectionTab = "all" | "concept" | "production" | "practice";

const LANG_OPTIONS: Array<{ id: ExplanationLang; label: string }> = [
  { id: "hinglish", label: "Hinglish" },
  { id: "en", label: "English" },
];

function ExplanationCard({
  badge,
  badgeClass,
  isHinglish,
  data,
  activeTab,
  lessonSlug,
  codeLanguage,
  previewOnly,
}: {
  badge: string;
  badgeClass: string;
  isHinglish: boolean;
  data: LessonExplanation;
  activeTab: SectionTab;
  lessonSlug?: string;
  codeLanguage: CodeLanguage;
  previewOnly?: boolean;
}) {
  const router = useRouter();
  const [loadedHint, setLoadedHint] = useState<string | null>(null);
  const [snippetCopied, setSnippetCopied] = useState(false);

  async function copyProductionSnippet(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setSnippetCopied(true);
      window.setTimeout(() => setSnippetCopied(false), 1600);
    } catch {
      // Ignore clipboard denials.
    }
  }

  const showConcept = activeTab === "all" || activeTab === "concept";
  const showProduction = activeTab === "all" || activeTab === "production";
  const showPractice = activeTab === "all" || activeTab === "practice";

  function jumpToPlayground(newCode?: string, tag?: string) {
    if (newCode && lessonSlug) {
      saveEditorCode(`lesson:${lessonSlug}`, newCode);
      setLoadedHint(tag ?? "loaded");
      window.setTimeout(() => setLoadedHint(null), 2000);
    }
    const el = document.getElementById("lesson-playground");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function openInCompiler(snippet: string) {
    saveEditorCode(`compiler:${codeLanguage}`, snippet);
    router.push(`/compiler/${codeLanguage}`);
  }

  return (
    <div className="rounded-2xl cv-card p-5 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 text-[11px] font-mono uppercase px-2.5 py-1 rounded-full border ${badgeClass}`}
        >
          <MessageCircle className="w-3 h-3" />
          {badge}
        </span>

        {loadedHint && (
          <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-semibold">
            {isHinglish ? "Code Lab mein load ho gaya ↓" : "Loaded in Code Lab ↓"}
          </span>
        )}
      </div>

      {/* 0. Definition & Why It Was Created */}
      {showConcept && (data.definition || data.whyCreated) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {data.definition && (
            <div className="rounded-xl bg-zinc-50 border border-zinc-200 border-l-2 border-l-zinc-900 p-4 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-900">
                <BookOpen className="w-3.5 h-3.5" />
                {isHinglish ? "Definition (Yeh Kya Hai?)" : "Formal Definition"}
              </div>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                {data.definition}
              </p>
            </div>
          )}

          {data.whyCreated && (
            <div className="rounded-xl bg-amber-50/70 border border-amber-200 border-l-2 border-l-amber-500 p-4 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-amber-800">
                <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                {isHinglish
                  ? "Yeh Kyun Bana & Kyun Use Karte Hain?"
                  : "Why Was It Created & Why Use It?"}
              </div>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                {data.whyCreated}
              </p>
            </div>
          )}
        </div>
      )}

      {/* 1. Quick Takeaway */}
      {showConcept && (
        <>
          <div className="rounded-xl bg-zinc-100/80 border border-zinc-200 p-4 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-zinc-800">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              {isHinglish ? "Seedha Matlab (TL;DR)" : "Quick Takeaway"}
            </div>
            <p className="text-sm sm:text-[15px] text-zinc-950 leading-relaxed font-medium">
              {data.summary}
            </p>
          </div>

          {/* 2. Human Mentor Walkthrough */}
          <div className="space-y-3.5 text-sm sm:text-[15px] text-zinc-700 leading-7 max-w-3xl">
            {data.humanGuide.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* 3. Line-by-Line Syntax Breakdown */}
          {data.lineByLine && data.lineByLine.length > 0 && (
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-800">
                <Code2 className="w-3.5 h-3.5" />
                {isHinglish ? "Line-by-Line Samajho" : "Line-by-Line Breakdown"}
              </div>
              <div className="rounded-xl bg-zinc-50 border border-zinc-200 divide-y divide-zinc-200 overflow-hidden">
                <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-2 bg-zinc-100 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  <span className="col-span-5">Code / Syntax</span>
                  <span className="col-span-7">
                    {isHinglish ? "Asli Kaam (Meaning)" : "What It Does"}
                  </span>
                </div>
                {data.lineByLine.map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-4 py-3 items-start hover:bg-white transition"
                  >
                    <code className="md:col-span-5 font-mono text-xs text-zinc-950 bg-zinc-200/70 px-2 py-1 rounded break-words">
                      {item.code}
                    </code>
                    <span className="md:col-span-7 text-xs sm:text-sm text-zinc-700 leading-relaxed">
                      {item.meaning}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* 4. Real Production Use-Case */}
      {showProduction && data.productionUseCase && (
        <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
              <Briefcase className="w-4 h-4 text-emerald-600" />
              {isHinglish
                ? "Real Production Use (Company Mein Kahan Use Hota Hai?)"
                : "Real-World Production Use-Case"}
            </div>
            <span className="text-[11px] font-mono text-emerald-700 font-medium">
              {data.productionUseCase.title}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
            {data.productionUseCase.scenario}
          </p>

          {data.productionUseCase.snippet && (
            <div className="space-y-2.5">
              <div className="rounded-xl bg-white border border-emerald-200 overflow-hidden shadow-2xs">
                <div className="px-3.5 py-2 border-b border-zinc-200 flex items-center justify-between gap-2 bg-zinc-50">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="ml-1.5 text-[10px] font-mono text-zinc-600 font-medium">
                      production.{codeLanguage === "sql" ? "sql" : codeLanguage === "javascript" ? "js" : codeLanguage === "java" ? "java" : codeLanguage === "cpp" ? "cpp" : codeLanguage === "c" ? "c" : "py"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyProductionSnippet(data.productionUseCase?.snippet ?? "")}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white hover:bg-zinc-100 border border-zinc-200 text-[10px] font-mono text-zinc-700 transition"
                  >
                    {snippetCopied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3.5 font-mono text-[11px] sm:text-xs text-zinc-900 bg-white overflow-x-auto leading-relaxed">
                  {data.productionUseCase.snippet}
                </pre>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {lessonSlug && (
                  <button
                    type="button"
                    onClick={() =>
                      jumpToPlayground(data.productionUseCase?.snippet, "prod")
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition"
                  >
                    <Play className="w-3 h-3" />
                    {isHinglish ? "Playground Mein Try Karo" : "Load in Playground"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    openInCompiler(data.productionUseCase?.snippet ?? "")
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-300 transition"
                >
                  <ExternalLink className="w-3 h-3 text-zinc-600" />
                  {isHinglish ? "Compiler Mein Kholo" : "Open in Compiler"}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. Common Mistakes / Production Traps */}
      {showProduction && data.commonMistakes && data.commonMistakes.length > 0 && (
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-rose-700">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
            {isHinglish
              ? "Common Mistakes (Yeh Galti Mat Karna)"
              : "Common Mistakes to Avoid"}
          </div>
          <div className="space-y-3">
            {data.commonMistakes.map((err, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-white border border-zinc-200/90 overflow-hidden shadow-2xs"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-200 font-mono text-xs">
                  <div className="bg-rose-50/50">
                    <div className="px-3 py-1.5 border-b border-rose-200/70 bg-rose-100/60 text-[10px] font-semibold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                      <XCircle className="w-3 h-3 text-rose-600" />
                      {isHinglish ? "Galat Pattern" : "Avoid This Pattern"}
                    </div>
                    <div className="px-3.5 py-2.5 text-rose-900 break-words leading-relaxed">
                      <span className="text-rose-400 select-none mr-1.5">-</span>
                      {err.wrong}
                    </div>
                  </div>
                  <div className="bg-emerald-50/50">
                    <div className="px-3 py-1.5 border-b border-emerald-200/70 bg-emerald-100/60 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      {isHinglish ? "Production Safe" : "Recommended Fix"}
                    </div>
                    <div className="px-3.5 py-2.5 text-emerald-900 break-words leading-relaxed">
                      <span className="text-emerald-500 select-none mr-1.5">+</span>
                      {err.right}
                    </div>
                  </div>
                </div>
                <div className="px-3.5 py-2.5 bg-zinc-50/90 border-t border-zinc-200/80 space-y-2">
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {err.why}
                  </p>
                  {lessonSlug &&
                    !previewOnly &&
                    (isRunnableSnippet(err.wrong) || isRunnableSnippet(err.right)) && (
                      <div className="flex flex-wrap items-center gap-2">
                        {isRunnableSnippet(err.wrong) && (
                          <button
                            type="button"
                            onClick={() => jumpToPlayground(err.wrong, "broken")}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-rose-600 hover:bg-rose-700 text-white transition"
                          >
                            <Play className="w-3 h-3" />
                            {isHinglish
                              ? "Galti Wala Code Try Karo → Fix Karo"
                              : "Try Broken Code → Fix It"}
                          </button>
                        )}
                        {isRunnableSnippet(err.right) && (
                          <button
                            type="button"
                            onClick={() => jumpToPlayground(err.right, "fix")}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-300 transition"
                          >
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            {isHinglish ? "Sahi Code Load Karo" : "Load Fix"}
                          </button>
                        )}
                      </div>
                    )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. Mini Hands-On Challenge */}
      {showPractice && data.miniTask && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900">
              <Target className="w-4 h-4 text-amber-600" />
              {isHinglish ? "Ab Khud Try Karo (Mini Challenge)" : "Try It Yourself"}
            </div>
            <button
              type="button"
              onClick={() => jumpToPlayground()}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-zinc-950 hover:bg-zinc-800 text-white transition"
            >
              <ArrowDown className="w-3 h-3" />
              {isHinglish ? "Code Lab Par Jao" : "Jump to Code Lab"}
            </button>
          </div>
          <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
            {data.miniTask}
          </p>
        </div>
      )}

      {/* Key Takeaways */}
      {(activeTab === "all" || activeTab === "practice" || activeTab === "concept") && (
        <div className="pt-4 border-t border-zinc-200 space-y-2.5">
          <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-500">
            {isHinglish ? "Yaad Rakhne Wali Baatein" : "Remember These Points"}
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-zinc-700">
            {data.keyTakeaways.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const SECTION_TABS: Array<{ id: SectionTab; en: string; hinglish: string }> = [
  { id: "all", en: "Full Guide", hinglish: "Poora Guide" },
  { id: "concept", en: "Concept & Lines", hinglish: "Concept + Lines" },
  { id: "production", en: "Production & Mistakes", hinglish: "Production + Galtiyan" },
  { id: "practice", en: "Challenge", hinglish: "Mini Task" },
];

export function LessonExplanationSection({
  explain,
  lessonSlug,
  codeLanguage = "python",
  previewOnly = false,
}: LessonExplanationSectionProps) {
  const { progress } = useProgress();
  const lang = progress.preferredLang;
  const [activeTab, setActiveTab] = useState<SectionTab>("all");

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-zinc-700 font-semibold">
          <Languages className="w-4 h-4 text-zinc-900" />
          <span>01 • Concept &amp; Production Walkthrough</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-xl bg-zinc-100 border border-zinc-200 p-1">
            {SECTION_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${
                  activeTab === tab.id
                    ? "bg-white text-zinc-950 shadow-xs border border-zinc-200"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {lang === "hinglish" ? tab.hinglish : tab.en}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-1 rounded-xl bg-zinc-100/80 border border-zinc-200/90 p-1">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPreferredLang(opt.id)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                  lang === opt.id
                    ? "bg-white text-zinc-950 border border-zinc-200 shadow-2xs font-semibold"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {lang === "hinglish" ? (
        <ExplanationCard
          badge="Hinglish (Asaan Bhasha)"
          badgeClass="bg-amber-50 text-amber-800 border-amber-200"
          isHinglish
          data={explain.hinglish}
          activeTab={activeTab}
          lessonSlug={lessonSlug}
          codeLanguage={codeLanguage}
          previewOnly={previewOnly}
        />
      ) : (
        <ExplanationCard
          badge="English (Mentor Guide)"
          badgeClass="bg-emerald-50 text-emerald-800 border-emerald-200"
          isHinglish={false}
          data={explain.en}
          activeTab={activeTab}
          lessonSlug={lessonSlug}
          codeLanguage={codeLanguage}
          previewOnly={previewOnly}
        />
      )}
    </section>
  );
}
