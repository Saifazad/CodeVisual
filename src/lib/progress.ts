"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "codevisual_progress_v1";
const PROGRESS_EVENT = "codevisual-progress-updated";

export type ExplanationLang = "hinglish" | "en";

export interface UserProgress {
  completedLessons: string[];
  codeRunLessons: string[];
  quizPassedLessons: string[];
  quizAnswers: Record<string, string>;
  solvedProblems: number[];
  savedCode: Record<string, string>;
  preferredLang: ExplanationLang;
  streakCount: number;
  lastActiveDate: string | null;
  xp: number;
}

const EMPTY_PROGRESS: UserProgress = {
  completedLessons: [],
  codeRunLessons: [],
  quizPassedLessons: [],
  quizAnswers: {},
  solvedProblems: [],
  savedCode: {},
  preferredLang: "hinglish",
  streakCount: 0,
  lastActiveDate: null,
  xp: 0,
};

function getDateKey(date = new Date()): string {
  return date.toLocaleDateString("en-CA"); // YYYY-MM-DD
}

function withUpdatedStreak(current: UserProgress): {
  streakCount: number;
  lastActiveDate: string;
} {
  const today = getDateKey();
  if (current.lastActiveDate === today) {
    return {
      streakCount: Math.max(1, current.streakCount),
      lastActiveDate: today,
    };
  }
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = getDateKey(yesterdayDate);

  const nextStreak =
    current.lastActiveDate === yesterday ? current.streakCount + 1 : 1;
  return { streakCount: nextStreak, lastActiveDate: today };
}

/** Return learner rank title based on earned XP. */
export function getUserRank(xp: number): string {
  if (xp >= 600) return "Production Pro";
  if (xp >= 300) return "System Architect";
  if (xp >= 120) return "Code Debugger";
  return "Explorer";
}

/** Safely read persisted user progress from localStorage. */
export function readProgress(): UserProgress {
  if (typeof window === "undefined") return EMPTY_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons
        : [],
      codeRunLessons: Array.isArray(parsed.codeRunLessons)
        ? parsed.codeRunLessons
        : [],
      quizPassedLessons: Array.isArray(parsed.quizPassedLessons)
        ? parsed.quizPassedLessons
        : [],
      quizAnswers:
        parsed.quizAnswers && typeof parsed.quizAnswers === "object"
          ? parsed.quizAnswers
          : {},
      solvedProblems: Array.isArray(parsed.solvedProblems)
        ? parsed.solvedProblems
        : [],
      savedCode:
        parsed.savedCode && typeof parsed.savedCode === "object"
          ? parsed.savedCode
          : {},
      preferredLang:
        parsed.preferredLang === "hinglish" || parsed.preferredLang === "en"
          ? parsed.preferredLang
          : "hinglish",
      streakCount:
        typeof parsed.streakCount === "number" ? parsed.streakCount : 0,
      lastActiveDate:
        typeof parsed.lastActiveDate === "string" ? parsed.lastActiveDate : null,
      xp: typeof parsed.xp === "number" ? parsed.xp : 0,
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function writeProgress(next: UserProgress): UserProgress {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(PROGRESS_EVENT));
    } catch {
      // Ignore storage quota or private-mode restrictions.
    }
  }
  return next;
}

/** Record that a learner executed a lesson's code lab (+10 XP first time). */
export function markCodeExecuted(slug: string): UserProgress {
  const current = readProgress();
  const streak = withUpdatedStreak(current);
  if (current.codeRunLessons.includes(slug)) {
    return writeProgress({ ...current, ...streak });
  }
  return writeProgress({
    ...current,
    ...streak,
    codeRunLessons: [...current.codeRunLessons, slug],
    xp: current.xp + 10,
  });
}

/** Toggle a lesson's completion status and persist XP + streak. */
export function toggleLessonComplete(slug: string): UserProgress {
  const current = readProgress();
  const exists = current.completedLessons.includes(slug);
  const completedLessons = exists
    ? current.completedLessons.filter((s) => s !== slug)
    : [...current.completedLessons, slug];

  const streak = exists ? {} : withUpdatedStreak(current);
  const xp = exists ? Math.max(0, current.xp - 25) : current.xp + 25;
  return writeProgress({ ...current, ...streak, completedLessons, xp });
}

/** Save the selected quiz answer and award XP + streak if newly passed. */
export function recordQuizAnswer(
  slug: string,
  optionId: string,
  isCorrect: boolean
): UserProgress {
  const current = readProgress();
  const quizAnswers = { ...current.quizAnswers, [slug]: optionId };

  if (!isCorrect) {
    return writeProgress({ ...current, quizAnswers });
  }

  const alreadyPassed = current.quizPassedLessons.includes(slug);
  const alreadyCompleted = current.completedLessons.includes(slug);
  const quizPassedLessons = alreadyPassed
    ? current.quizPassedLessons
    : [...current.quizPassedLessons, slug];
  const completedLessons = alreadyCompleted
    ? current.completedLessons
    : [...current.completedLessons, slug];

  const earnedXp = (alreadyPassed ? 0 : 15) + (alreadyCompleted ? 0 : 25);
  const streak = withUpdatedStreak(current);

  return writeProgress({
    ...current,
    ...streak,
    quizAnswers,
    quizPassedLessons,
    completedLessons,
    xp: current.xp + earnedXp,
  });
}

/** Mark a coding practice problem as solved and award +50 XP + streak. */
export function markProblemSolved(problemId: number): UserProgress {
  const current = readProgress();
  const streak = withUpdatedStreak(current);
  if (current.solvedProblems.includes(problemId)) {
    return writeProgress({ ...current, ...streak });
  }
  return writeProgress({
    ...current,
    ...streak,
    solvedProblems: [...current.solvedProblems, problemId],
    xp: current.xp + 50,
  });
}

/** Persist editor code under a key (or delete if null). */
export function saveEditorCode(
  key: string,
  code: string | null
): UserProgress {
  const current = readProgress();
  const savedCode = { ...current.savedCode };
  if (code === null) {
    delete savedCode[key];
  } else {
    savedCode[key] = code;
  }
  return writeProgress({ ...current, savedCode });
}

/** Save user's preferred explanation language (Hinglish or English). */
export function setPreferredLang(lang: ExplanationLang): UserProgress {
  const current = readProgress();
  return writeProgress({ ...current, preferredLang: lang });
}

/** Clear all locally saved progress. */
export function resetProgress(): UserProgress {
  return writeProgress(EMPTY_PROGRESS);
}

/** React hook that stays synced with localStorage user progress after mount. */
export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(EMPTY_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const sync = () => {
      setProgress(readProgress());
      setHydrated(true);
    };

    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return { progress, hydrated };
}
