"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  BookOpen,
  Code2,
  SlidersHorizontal,
  Map,
  X,
  ArrowRight,
  Menu,
  CheckCircle2,
  Flame,
  Terminal,
} from "lucide-react";
import { getAllSearchItems, TRACKS } from "@/data/curriculum";
import { useProgress } from "@/lib/progress";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { progress, hydrated } = useProgress();

  const totalLessons = useMemo(
    () =>
      TRACKS.reduce(
        (acc, t) =>
          acc + t.modules.reduce((mAcc, m) => mAcc + m.lessons.length, 0),
        0
      ),
    []
  );

  const searchItems = useMemo(() => getAllSearchItems(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchItems.slice(0, 6);
    return searchItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query, searchItems]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navLinks = [
    { href: "/tracks", label: "Tracks", icon: Map },
    {
      href: "/tutorials",
      label: "Tutorials",
      icon: BookOpen,
      badge: totalLessons,
    },
    { href: "/practice", label: "Practice", icon: Code2 },
    { href: "/tools", label: "Visualizers", icon: SlidersHorizontal },
    { href: "/compiler", label: "Compiler", icon: Terminal },
  ];

  const isLinkActive = (href: string) => {
    if (href === "/tutorials") {
      return pathname === "/tutorials" || pathname.startsWith("/learn");
    }
    if (href === "/compiler") {
      return pathname.startsWith("/compiler");
    }
    return pathname === href;
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-zinc-950/[0.07] bg-white/80 backdrop-blur-xl shadow-[0_1px_0_rgba(9,9,11,0.02)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-7">
            <Link href="/" className="flex items-center gap-2.5 group">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl cv-btn-primary font-mono text-xs font-bold">
                CV
              </span>
              <span className="font-semibold text-base tracking-tight text-zinc-950">
                CodeVisual
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map(({ href, label, icon: Icon, badge }) => {
                const active = isLinkActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm transition ${
                      active
                        ? "bg-zinc-100 text-zinc-950 border border-zinc-200/90 font-semibold shadow-2xs"
                        : "text-zinc-600 font-medium hover:text-zinc-950 hover:bg-zinc-50 border border-transparent"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${
                        active ? "text-zinc-950" : "text-zinc-500"
                      }`}
                    />
                    {label}
                    {typeof badge === "number" && (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full border ${
                          active
                            ? "bg-white border-zinc-200 text-zinc-800"
                            : "bg-zinc-100 border-zinc-200/80 text-zinc-600"
                        }`}
                      >
                        {badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-zinc-100/75 hover:bg-white border border-zinc-200/80 hover:border-zinc-300 text-sm text-zinc-500 transition w-40 sm:w-56 justify-between hover:shadow-xs"
            >
              <span className="flex items-center gap-2 truncate">
                <Search className="w-3.5 h-3.5 text-zinc-400" />
                <span className="truncate text-xs sm:text-sm">Search...</span>
              </span>
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono bg-white border border-zinc-200 border-b-2 rounded text-zinc-600">
                ⌘K
              </kbd>
            </button>

            {hydrated && (
              <Link
                href="/tracks"
                className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-zinc-200 text-xs font-mono hover:border-zinc-400 transition shadow-xs"
                title="Local streak & completed lessons"
              >
                <span className="inline-flex items-center gap-1 text-amber-600 font-semibold">
                  <Flame className="w-3.5 h-3.5 text-amber-500" />
                  {progress.streakCount}d
                </span>
                <span className="text-zinc-300">•</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {progress.completedLessons.length}/{totalLessons}
                </span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-xl bg-zinc-100 border border-zinc-200 text-zinc-700 hover:text-zinc-950"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-zinc-200 bg-white px-4 py-3 space-y-1">
            {navLinks.map(({ href, label, icon: Icon, badge }) => {
              const active = isLinkActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                    active
                      ? "bg-zinc-950 text-white"
                      : "text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    {label}
                  </span>
                  {typeof badge === "number" && (
                    <span className="text-[11px] font-mono opacity-75">
                      {badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-zinc-950/35 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl cv-card-featured overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200 bg-white">
              <Search className="w-4 h-4 text-zinc-500 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Python, JS, Java, C, C++, MySQL..."
                className="flex-1 bg-transparent text-sm text-zinc-950 placeholder-zinc-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-zinc-400 hover:text-zinc-800 p-1 rounded-lg hover:bg-zinc-100 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-zinc-100 bg-white">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-zinc-500">
                  No matching lessons, tracks, or tools found.
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.href + item.title}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery("");
                      router.push(item.href);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-zinc-50 flex items-center justify-between gap-3 transition group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-700 border border-zinc-200 font-semibold">
                          {item.category}
                        </span>
                        <span className="text-sm font-medium text-zinc-950 group-hover:text-zinc-700 transition">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 mt-1">{item.subtitle}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 group-hover:translate-x-0.5 transition shrink-0" />
                  </button>
                ))
              )}
            </div>

            <div className="px-4 py-2 border-t border-zinc-200 bg-zinc-50 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>{totalLessons}+ Bilingual Lessons &amp; Tools</span>
              <span>ESC to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
