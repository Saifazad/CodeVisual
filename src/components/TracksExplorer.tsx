"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  CircleDot,
  Clock,
  Lock,
  RotateCcw,
  Search,
} from "lucide-react";
import { TRACKS, type TrackItem } from "@/data/curriculum";
import { CertificateGenerator } from "@/components/CertificateGenerator";
import { resetProgress, useProgress } from "@/lib/progress";
import { getTrackBrand } from "@/lib/trackTheme";

function computeTrackPercent(track: TrackItem, completedSlugs: string[]) {
  const allLessons = track.modules.flatMap((m) => m.lessons);
  if (allLessons.length === 0) return 0;
  const doneCount = allLessons.filter((l) =>
    completedSlugs.includes(l.slug)
  ).length;
  return Math.round((doneCount / allLessons.length) * 100);
}

export function TracksExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const trackParam = searchParams.get("track");
  const selectedTrackId =
    TRACKS.find((t) => t.id === trackParam)?.id ?? TRACKS[0].id;

  const [trackQuery, setTrackQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("All");
  const { progress } = useProgress();

  const filteredTracks = useMemo(() => {
    const q = trackQuery.trim().toLowerCase();
    return TRACKS.filter((t) => {
      const levelOk = levelFilter === "All" || t.level === levelFilter;
      const qOk =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        getTrackBrand(t.id).shortName.toLowerCase().includes(q);
      return levelOk && qOk;
    });
  }, [trackQuery, levelFilter]);

  const activeTrack = useMemo(
    () => TRACKS.find((t) => t.id === selectedTrackId) ?? TRACKS[0],
    [selectedTrackId]
  );

  const activeBrand = getTrackBrand(activeTrack.id);
  const activePercent = computeTrackPercent(
    activeTrack,
    progress.completedLessons
  );
  const activeFirstLesson =
    activeTrack.modules[0]?.lessons[0]?.slug ?? "python-lists-slicing";

  const totalCompletedCount = progress.completedLessons.length;
  const totalSolvedCount = progress.solvedProblems.length;

  return (
    <div className="space-y-8">
      {/* Compact Scalable Track Selector (handles 8 to 50+ tracks cleanly) */}
      <div className="rounded-2xl cv-card p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {["All", "Beginner", "Placement", "Career"].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition ${
                  levelFilter === lvl
                    ? "bg-zinc-950 text-white font-semibold border-zinc-950"
                    : "bg-zinc-100 border-zinc-200 text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={trackQuery}
              onChange={(e) => setTrackQuery(e.target.value)}
              placeholder={`Search ${TRACKS.length} tracks (Python, Java, C++...)`}
              aria-label="Filter tracks"
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-500"
            />
          </div>
        </div>

        {/* Horizontal Scrollable Compact Track Chips */}
        <div className="flex items-stretch gap-2.5 overflow-x-auto pb-1.5">
          {filteredTracks.length === 0 ? (
            <div className="text-xs text-zinc-500 py-2 px-1">
              No tracks match &quot;{trackQuery}&quot;.
            </div>
          ) : (
            filteredTracks.map((track) => {
              const pct = computeTrackPercent(track, progress.completedLessons);
              const isSelected = track.id === activeTrack.id;
              const brand = getTrackBrand(track.id);
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() =>
                    router.replace(`/tracks?track=${track.id}`, {
                      scroll: false,
                    })
                  }
                  className={`shrink-0 w-48 text-left rounded-xl px-3 py-2.5 border transition ${
                    isSelected
                      ? "bg-zinc-950 border-zinc-950 text-white shadow-sm"
                      : "bg-zinc-50 border-zinc-200 text-zinc-800 hover:border-zinc-400 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border shrink-0 ${brand.badgeClass}`}
                      >
                        {brand.monogram}
                      </span>
                      <span className="text-xs font-semibold truncate">
                        {brand.shortName}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-mono shrink-0 ${
                        isSelected ? "text-zinc-300" : "text-zinc-500"
                      }`}
                    >
                      {track.comingSoon ? "Soon" : `${pct}%`}
                    </span>
                  </div>

                  <div
                    className={`mt-2 h-1 w-full rounded-full overflow-hidden ${
                      isSelected ? "bg-zinc-800" : "bg-zinc-200"
                    }`}
                  >
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full bg-emerald-500 rounded-full transition-all"
                    />
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Selected Track Skill Tree (immediately visible above the fold!) */}
      <div id={activeTrack.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-5">
          {/* Active Track Banner */}
          <div className="rounded-2xl cv-card p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${activeBrand.badgeClass}`}
                >
                  {activeBrand.monogram}
                </span>
                <span className="text-[11px] font-mono text-zinc-500">
                  {activeTrack.level} • {activeTrack.totalHours} •{" "}
                  {activeTrack.lessonsCount} lessons
                </span>
              </div>
              <h2 className="text-xl font-bold text-zinc-950">
                {activeTrack.title}
              </h2>
              <p className="text-xs text-zinc-600">{activeTrack.subtitle}</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-emerald-700 font-semibold">
                {activePercent}% Done
              </span>
              {!activeTrack.comingSoon && (
                <Link
                  href={`/learn/${activeFirstLesson}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold transition"
                >
                  Start Track
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          {activeTrack.modules.length === 0 ? (
            <div className="rounded-2xl cv-card p-8 text-center space-y-2">
              <Lock className="w-6 h-6 text-amber-600 mx-auto" />
              <h3 className="text-base font-semibold text-zinc-950">
                Track Coming Soon
              </h3>
              <p className="text-xs text-zinc-600 max-w-md mx-auto">
                Interactive diagrams for Load Balancers, Caching, and Rate
                Limiters are on the roadmap.
              </p>
            </div>
          ) : (
            <div className="space-y-5 relative before:absolute before:left-5 before:top-4 before:bottom-4 before:w-px before:bg-zinc-200">
              {activeTrack.modules.map((mod) => {
                const modAllDone =
                  mod.lessons.length > 0 &&
                  mod.lessons.every((l) =>
                    progress.completedLessons.includes(l.slug)
                  );
                const modSomeDone = mod.lessons.some((l) =>
                  progress.completedLessons.includes(l.slug)
                );

                return (
                  <div key={mod.id} className="relative pl-12">
                    <div className="absolute left-2.5 top-5 w-5 h-5 rounded-full bg-white border border-zinc-300 flex items-center justify-center shadow-xs">
                      {modAllDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : modSomeDone || mod.status === "in_progress" ? (
                        <CircleDot className="w-4 h-4 text-zinc-800" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-zinc-400" />
                      )}
                    </div>

                    <div
                      className={`rounded-2xl cv-card p-5 space-y-4 ${
                        modSomeDone && !modAllDone ? "border-zinc-400" : ""
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-semibold text-zinc-950">
                            {mod.title}
                          </h3>
                          <span className="text-[11px] font-mono uppercase text-zinc-500">
                            {modAllDone
                              ? "completed"
                              : modSomeDone
                              ? "in progress"
                              : "ready"}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-600 mt-1">
                          {mod.description}
                        </p>
                      </div>

                      <div className="space-y-2">
                        {mod.lessons.map((lesson) => {
                          const done = progress.completedLessons.includes(
                            lesson.slug
                          );
                          return (
                            <Link
                              key={lesson.slug}
                              href={`/learn/${lesson.slug}`}
                              className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 hover:border-zinc-400 hover:bg-white transition group"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                {done ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                ) : (
                                  <CircleDot className="w-4 h-4 text-zinc-400 shrink-0" />
                                )}
                                <span className="text-sm text-zinc-800 group-hover:text-zinc-950 font-medium truncate">
                                  {lesson.title}
                                </span>
                              </div>
                              <div className="flex items-center gap-2.5 shrink-0">
                                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white text-zinc-700 border border-zinc-200">
                                  {lesson.type}
                                </span>
                                <span className="hidden sm:inline-flex items-center gap-1 text-xs text-zinc-500 font-mono">
                                  <Clock className="w-3 h-3" />
                                  {lesson.readTime}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-950" />
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sticky Track Summary */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="sticky top-24 rounded-2xl cv-card p-5 space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500">
              Track Outcome
            </div>
            <h3 className="text-lg font-semibold text-zinc-950">
              What You&apos;ll Master
            </h3>
            <ul className="space-y-2.5 text-xs text-zinc-700">
              {activeTrack.outcomes.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-zinc-200 space-y-2">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>Saved in Browser</span>
                <span className="font-mono text-emerald-700 font-semibold">
                  {totalCompletedCount} lessons • {totalSolvedCount} problems
                </span>
              </div>
              {(totalCompletedCount > 0 || totalSolvedCount > 0) && (
                <button
                  type="button"
                  onClick={() => resetProgress()}
                  className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500 hover:text-rose-600 transition"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset Local Progress
                </button>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Shareable PNG Progress & Certificate Card */}
      <CertificateGenerator />
    </div>
  );
}
