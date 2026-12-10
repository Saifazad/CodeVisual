import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  Layers,
  PlayCircle,
  SlidersHorizontal,
  Terminal,
  Zap,
} from "lucide-react";
import { HeroMiniVisualizer } from "@/components/HeroMiniVisualizer";
import { DailyChallengeBanner } from "@/components/DailyChallengeBanner";
import { TRACKS } from "@/data/curriculum";
import { getTrackBrand } from "@/lib/trackTheme";

const COMPILER_CHIPS = [
  "Python 3",
  "JavaScript",
  "TypeScript",
  "Java",
  "C",
  "C++",
  "SQL",
  "Go",
  "Rust",
  "PHP",
  "Ruby",
  "HTML/CSS",
];

const QUICK_TRACK_PILLS = [
  { label: "Python (37)", href: "/learn/python-intro-io-operators", tone: "indigo" },
  { label: "JavaScript", href: "/learn/js-variables-closures", tone: "amber" },
  { label: "Java", href: "/learn/java-jvm-types-oop", tone: "orange" },
  { label: "C", href: "/learn/c-pointers-memory-addresses", tone: "sky" },
  { label: "C++", href: "/learn/cpp-references-vectors", tone: "violet" },
  { label: "MySQL", href: "/learn/sql-joins-visualized", tone: "emerald" },
  { label: "DSA", href: "/learn/sliding-window-pattern", tone: "teal" },
];

export default function HomePage() {
  const totalLessons = TRACKS.reduce(
    (sum, t) => sum + t.modules.reduce((m, mod) => m + mod.lessons.length, 0),
    0
  );

  const pythonTrack = TRACKS.find((t) => t.id === "python-mastery") ?? TRACKS[0];
  const dsaTrack = TRACKS.find((t) => t.id === "dsa-visualized") ?? TRACKS[5];
  const remainingTracks = TRACKS.filter(
    (t) => t.id !== pythonTrack.id && t.id !== dsaTrack.id
  );

  const pythonFirstSlug =
    pythonTrack.modules[0]?.lessons[0]?.slug ?? "python-intro-io-operators";
  const dsaFirstSlug =
    dsaTrack.modules[0]?.lessons[0]?.slug ?? "sliding-window-pattern";

  return (
    <div className="space-y-12 pb-16">
      {/* Executive Studio Light Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-950/[0.07] bg-white/95 bg-[radial-gradient(ellipse_65%_55%_at_76%_40%,_rgba(16,185,129,0.065),_transparent_68%),_radial-gradient(ellipse_50%_50%_at_12%_10%,_rgba(245,158,11,0.045),_transparent_60%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-11 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-zinc-200/90 text-zinc-700 text-xs font-medium shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Production-First CS Platform • Hinglish + English
            </div>

            <h1 className="text-4xl sm:text-[52px] font-bold tracking-[-0.035em] text-zinc-950 leading-[1.06]">
              Learn Coding Visually.{" "}
              <span className="bg-gradient-to-r from-zinc-700 via-zinc-500 to-zinc-400 bg-clip-text text-transparent">
                Build Like Production.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-xl">
              Har topic mein{" "}
              <span className="text-zinc-950 font-semibold">
                Definition, Why It Exists, Line-by-Line &amp; Real Industry Use-Cases
              </span>{" "}
              — animated diagrams, 12-language online compiler, aur live Hinglish/English mentors ke saath.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/tutorials"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl cv-btn-primary text-sm font-semibold"
              >
                <PlayCircle className="w-4 h-4" />
                Browse {totalLessons} Tutorials
              </Link>
              <Link
                href="/compiler"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200 hover:border-zinc-300 text-zinc-900 text-sm font-semibold transition shadow-xs"
              >
                <Terminal className="w-4 h-4 text-emerald-600" />
                Open 12-Lang IDE
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-100/80 hover:bg-zinc-200/70 text-zinc-800 text-sm font-medium transition"
              >
                DSA Visualizer
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Quick-Jump Track Pills */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] font-mono text-zinc-500 mr-1">
                Quick start:
              </span>
              {QUICK_TRACK_PILLS.map((pill) => (
                <Link
                  key={pill.label}
                  href={pill.href}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white hover:bg-zinc-950 text-zinc-700 hover:text-white border border-zinc-200/90 hover:border-zinc-950 transition shadow-2xs"
                >
                  {pill.label}
                </Link>
              ))}
            </div>

            <div className="grid grid-cols-3 divide-x divide-zinc-200/80 pt-5 border-t border-zinc-200/80 max-w-md">
              <div className="pr-4">
                <div className="text-lg font-bold text-zinc-950 font-mono tracking-tight">
                  {totalLessons}+
                </div>
                <div className="text-xs text-zinc-500">Production Lessons</div>
              </div>
              <div className="px-4">
                <div className="text-lg font-bold text-emerald-600 font-mono tracking-tight">
                  12 Langs
                </div>
                <div className="text-xs text-zinc-500">Monaco Online IDE</div>
              </div>
              <div className="pl-4">
                <div className="text-lg font-bold text-zinc-950 font-mono tracking-tight">
                  100% Free
                </div>
                <div className="text-xs text-zinc-500">Zero Ads &amp; Popups</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroMiniVisualizer />
          </div>
        </div>
      </section>

      {/* Daily Challenge & Streak Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-4">
        <DailyChallengeBanner />
      </section>

      {/* Asymmetric Bento Tracks Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1">
              <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
              Curriculum Roadmap
            </div>
            <h2 className="text-2xl font-bold text-zinc-950 tracking-tight">
              Structured Language &amp; CS Tracks
            </h2>
            <p className="text-sm text-zinc-600 mt-0.5">
              Ordered modules from core syntax to real production systems &amp; interviews.
            </p>
          </div>
          <Link
            href="/tracks"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-800 transition shadow-xs"
          >
            View all tracks
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Featured Spotlight Row (Python Mastery + DSA Visualized) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <Link
            href={`/learn/${pythonFirstSlug}`}
            className="lg:col-span-7 group relative overflow-hidden rounded-2xl cv-card-featured cv-card-hover p-6 flex flex-col justify-between gap-5"
          >
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-zinc-950 via-emerald-500 to-transparent" />
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-lg bg-zinc-950 text-white">
                    PY • FLAGSHIP
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                    {pythonTrack.modules.length} Modules • {pythonTrack.lessonsCount} Lessons
                  </span>
                </div>
                <span className="text-xs font-mono text-zinc-500">
                  {pythonTrack.totalHours}
                </span>
              </div>

              <h3 className="text-xl font-bold text-zinc-950 group-hover:text-zinc-700 transition">
                {pythonTrack.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-2xl">
                {pythonTrack.subtitle}
              </p>

              <div className="rounded-xl bg-zinc-50/90 border border-zinc-200/80 p-3 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  <span>6-Stage Mastery Path</span>
                  <span className="text-emerald-700 font-semibold">Zero → Production</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-center font-mono text-[10px]">
                  {[
                    "01 Basics",
                    "02 Functions",
                    "03 OOP",
                    "04 SQL/NoSQL",
                    "05 Data/ML",
                    "06 FastAPI",
                  ].map((stage, i) => (
                    <span
                      key={stage}
                      className={`px-1.5 py-1 rounded-lg border truncate ${
                        i === 5
                          ? "bg-emerald-50 border-emerald-200 text-emerald-800 font-semibold"
                          : "bg-white border-zinc-200/90 text-zinc-700"
                      }`}
                    >
                      {stage}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3.5 border-t border-zinc-200 flex items-center justify-between text-xs">
              <span className="text-zinc-500 font-mono">
                Definition + Why + Production + Live Code
              </span>
              <span className="inline-flex items-center gap-1.5 text-zinc-950 font-semibold group-hover:translate-x-0.5 transition">
                Start Python
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          <Link
            href={`/learn/${dsaFirstSlug}`}
            className="lg:col-span-5 group relative overflow-hidden rounded-2xl cv-card cv-card-hover p-6 flex flex-col justify-between gap-4"
          >
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-500 via-zinc-400 to-transparent" />
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                  DSA • VISUALIZED
                </span>
                <span className="text-xs font-mono text-zinc-500">
                  {dsaTrack.lessonsCount} Lessons • {dsaTrack.totalHours}
                </span>
              </div>

              <h3 className="text-xl font-bold text-zinc-950 group-hover:text-emerald-700 transition">
                {dsaTrack.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                {dsaTrack.subtitle}
              </p>

              {/* Mini Visual Trace Preview */}
              <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3 flex items-end justify-between gap-2 h-20">
                {[
                  { h: "42%", cls: "bg-zinc-200 border-zinc-300" },
                  { h: "78%", cls: "bg-amber-400 border-amber-500" },
                  { h: "30%", cls: "bg-zinc-200 border-zinc-300" },
                  { h: "92%", cls: "bg-emerald-500 border-emerald-600" },
                  { h: "58%", cls: "bg-zinc-200 border-zinc-300" },
                  { h: "68%", cls: "bg-amber-300 border-amber-400" },
                ].map((bar, idx) => (
                  <div
                    key={idx}
                    style={{ height: bar.h }}
                    className={`flex-1 rounded-t-md border ${bar.cls}`}
                  />
                ))}
              </div>
            </div>

            <div className="pt-3.5 border-t border-zinc-200 flex items-center justify-between text-xs">
              <span className="text-zinc-500 font-mono">
                Sliding Window • Binary Search • BFS/DFS
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold group-hover:translate-x-0.5 transition">
                Open Track
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        </div>

        {/* Language & Systems Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {remainingTracks.map((track) => {
            const firstLessonSlug =
              track.modules[0]?.lessons[0]?.slug ?? "python-lists-slicing";
            const href = track.comingSoon
              ? "/tracks"
              : `/learn/${firstLessonSlug}`;
            const brand = getTrackBrand(track.id);

            return (
              <Link
                key={track.id}
                href={href}
                className="group relative overflow-hidden rounded-2xl cv-card cv-card-hover p-5 flex flex-col justify-between gap-4"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${brand.topAccentClass}`}
                />
                <div className="relative space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-lg border ${brand.badgeClass}`}
                    >
                      {brand.monogram}
                    </span>
                    {track.comingSoon ? (
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                        Upcoming
                      </span>
                    ) : (
                      <span className="text-xs font-mono text-zinc-500">
                        {track.lessonsCount} lessons
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-semibold text-zinc-950 group-hover:text-zinc-700 transition">
                    {track.title}
                  </h3>
                  <p className="text-xs text-zinc-600 leading-relaxed line-clamp-2">
                    {track.subtitle}
                  </p>
                </div>

                <div className="relative pt-3 border-t border-zinc-100 flex items-center justify-between text-xs">
                  <span className="text-zinc-500 font-mono">
                    {track.level} • {track.totalHours}
                  </span>
                  <span className="inline-flex items-center gap-1 text-zinc-950 font-semibold group-hover:translate-x-0.5 transition">
                    {track.comingSoon ? "Preview" : "Start"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Flagship Product Showcase: Online IDE + Visualizer Arena */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Link
          href="/compiler"
          className="lg:col-span-7 group rounded-2xl cv-card cv-card-hover p-5 sm:p-6 flex flex-col justify-between gap-5 overflow-hidden relative"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-emerald-700 font-semibold">
                <Terminal className="w-3.5 h-3.5" />
                Monaco Multi-Language Sandbox
              </div>
              <h2 className="text-xl font-bold text-zinc-950 group-hover:text-zinc-700 transition">
                Online Compiler (12 Languages)
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 max-w-xl">
                Write, format, pass custom `stdin`, and run Python, C, C++, Java, SQL, Go, Rust, JS/TS &amp; HTML live.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-950">
              Launch IDE <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
            </span>
          </div>

          <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 text-[11px] font-mono text-zinc-600 font-medium">
                  main.py • query.sql • Main.java
                </span>
              </div>
              <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-semibold">
                ⌘+Enter Run
              </span>
            </div>
            <div className="rounded-lg bg-white border border-zinc-200 px-3 py-2 font-mono text-[11px] text-zinc-700 flex flex-wrap items-center justify-between gap-2">
              <span className="truncate">
                <span className="text-purple-700 font-semibold">def</span>{" "}
                <span className="text-emerald-700 font-semibold">two_sum</span>(nums, target):{" "}
                <span className="text-zinc-400">...</span>
              </span>
              <span className="text-[10px] text-emerald-700 font-semibold shrink-0">
                ✓ Output: [0, 1] • 14ms
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {COMPILER_CHIPS.map((c) => (
                <span
                  key={c}
                  className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-zinc-200 text-zinc-700"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </Link>

        <div className="lg:col-span-5 grid grid-cols-1 gap-4">
          <Link
            href="/tools"
            className="rounded-2xl cv-card cv-card-hover p-5 flex items-start gap-4 group"
          >
            <div className="p-3 rounded-xl bg-zinc-100 border border-zinc-200 text-zinc-900 shrink-0">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div className="space-y-1 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-zinc-950 group-hover:text-zinc-700 transition">
                  Interactive DSA Visualizers
                </h3>
                <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 transition" />
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Quick Sort, Merge Sort, Binary Search, Linked Lists, Trees &amp; Recursion Call Stack with line-by-line Python traces.
              </p>
            </div>
          </Link>

          <Link
            href="/practice"
            className="rounded-2xl cv-card cv-card-hover p-5 flex items-start gap-4 group"
          >
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 shrink-0">
              <Code2 className="w-5 h-5" />
            </div>
            <div className="space-y-1 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-zinc-950 group-hover:text-amber-700 transition">
                  Interview Pattern Practice Arena
                </h3>
                <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 transition" />
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Curated Hash Map, Sliding Window, Two Pointers &amp; DP challenges with automated unit test verification &amp; +50 XP.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Why CodeVisual Bento Footer Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl cv-card p-6 sm:p-7 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <Layers className="w-5 h-5 text-zinc-900" />
            <h3 className="text-sm font-semibold text-zinc-950">
              Definition → Why → Production
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Har concept sirf syntax nahi, balki uska real backend use-case, common mistakes aur live interactive diagram saath padhata hai.
            </p>
          </div>
          <div className="space-y-1.5">
            <Zap className="w-5 h-5 text-emerald-600" />
            <h3 className="text-sm font-semibold text-zinc-950">
              Zero Clutter, `⌘K` Fast
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              No distracting ad banners or popups. Jump across any of 63+ lessons, language tracks, or compiler sandboxes instantly.
            </p>
          </div>
          <div className="space-y-1.5">
            <Cpu className="w-5 h-5 text-amber-600" />
            <h3 className="text-sm font-semibold text-zinc-950">
              Built for Mastery &amp; Retention
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Concept Guide → Run Code Lab (+10 XP) → Quick Quiz (+15 XP) → Streak &amp; Completion Certificate.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
