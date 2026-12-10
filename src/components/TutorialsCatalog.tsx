"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, BookOpen, CheckCircle2, Clock, Search } from "lucide-react";
import { TRACKS } from "@/data/curriculum";
import { useProgress } from "@/lib/progress";
import { getTrackBrand } from "@/lib/trackTheme";

export function TutorialsCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const trackParam = searchParams.get("track");

  const activeTracks = useMemo(
    () => TRACKS.filter((t) => t.modules.length > 0),
    []
  );

  const selectedTrack = activeTracks.some((t) => t.id === trackParam)
    ? (trackParam as string)
    : "all";

  const [difficulty, setDifficulty] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const { progress } = useProgress();

  const totalTutorialsCount = useMemo(
    () =>
      activeTracks.reduce(
        (sum, t) =>
          sum + t.modules.reduce((mSum, m) => mSum + m.lessons.length, 0),
        0
      ),
    [activeTracks]
  );

  const visibleLessons = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activeTracks
      .filter((t) => selectedTrack === "all" || t.id === selectedTrack)
      .flatMap((t) =>
        t.modules.flatMap((m) =>
          m.lessons
            .filter((l) => {
              const diffOk = difficulty === "all" || l.difficulty === difficulty;
              const qOk =
                !q ||
                l.title.toLowerCase().includes(q) ||
                l.summary.toLowerCase().includes(q) ||
                t.title.toLowerCase().includes(q);
              return diffOk && qOk;
            })
            .map((l) => ({
              track: t,
              brand: getTrackBrand(t.id),
              moduleTitle: m.title,
              lesson: l,
            }))
        )
      );
  }, [activeTracks, selectedTrack, difficulty, search]);

  function selectTrack(trackId: string) {
    if (trackId === "all") {
      router.replace("/tutorials", { scroll: false });
    } else {
      router.replace(`/tutorials?track=${trackId}`, { scroll: false });
    }
  }

  return (
    <div className="space-y-6">
      {/* Compact Scalable Language Strip (supports 8 to 50+ languages) */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => selectTrack("all")}
          className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-3.5 py-2 border text-xs font-semibold transition ${
            selectedTrack === "all"
              ? "bg-zinc-950 text-white border-zinc-950 shadow-sm"
              : "cv-card text-zinc-700 hover:border-zinc-400"
          }`}
        >
          <span>All Languages</span>
          <span
            className={`text-[10px] font-mono ${
              selectedTrack === "all" ? "text-zinc-300" : "text-zinc-500"
            }`}
          >
            {totalTutorialsCount}
          </span>
        </button>

        {activeTracks.map((t) => {
          const trackLessons = t.modules.flatMap((m) => m.lessons);
          const doneCount = trackLessons.filter((l) =>
            progress.completedLessons.includes(l.slug)
          ).length;
          const isSelected = selectedTrack === t.id;
          const brand = getTrackBrand(t.id);
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => selectTrack(t.id)}
              className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-3 py-2 border transition ${
                isSelected
                  ? "bg-zinc-950 border-zinc-950 text-white shadow-sm"
                  : "cv-card text-zinc-700 hover:border-zinc-400"
              }`}
            >
              <span
                className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${brand.badgeClass}`}
              >
                {brand.monogram}
              </span>
              <span className="text-xs font-semibold whitespace-nowrap">
                {brand.shortName}
              </span>
              <span
                className={`text-[10px] font-mono ${
                  isSelected ? "text-zinc-300" : "text-zinc-500"
                }`}
              >
                {doneCount}/{trackLessons.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Difficulty & Search Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {["all", "Beginner", "Intermediate", "Advanced"].map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setDifficulty(lvl)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition ${
                difficulty === lvl
                  ? "bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold"
                  : "bg-white border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:border-zinc-400"
              }`}
            >
              {lvl === "all" ? "All Levels" : lvl}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Java, C, C++, JS, MySQL, Python..."
            aria-label="Filter tutorials"
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-500"
          />
        </div>
      </div>

      {/* Tutorials Grid */}
      {visibleLessons.length === 0 ? (
        <div className="rounded-2xl cv-card p-8 text-center text-sm text-zinc-500">
          No tutorials match your filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleLessons.map(({ brand, moduleTitle, lesson }) => {
            const isDone = progress.completedLessons.includes(lesson.slug);
            return (
              <Link
                key={lesson.slug}
                href={`/learn/${lesson.slug}`}
                className="group relative overflow-hidden rounded-2xl cv-card cv-card-hover p-5 flex flex-col justify-between gap-4"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${brand.topAccentClass}`}
                />
                <div className="relative space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded-md border ${brand.badgeClass}`}
                      >
                        {brand.shortName}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-600">
                        Hinglish + EN
                      </span>
                    </div>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-700 font-semibold shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Done
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-zinc-500 shrink-0">
                        {lesson.difficulty}
                      </span>
                    )}
                  </div>

                  <h2 className="text-base font-semibold text-zinc-950 group-hover:text-zinc-700 transition">
                    {lesson.title}
                  </h2>

                  <p className="text-xs text-zinc-600 leading-relaxed line-clamp-2">
                    {lesson.summary}
                  </p>
                </div>

                <div className="relative space-y-2">
                  <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-zinc-500 font-mono">
                      <BookOpen className="w-3.5 h-3.5 text-zinc-500" />
                      {lesson.type} • <Clock className="w-3 h-3" />{" "}
                      {lesson.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 text-zinc-950 font-semibold">
                      Open
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                    </span>
                  </div>

                  <div className="text-[10px] font-mono text-zinc-400 truncate">
                    {moduleTitle}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
