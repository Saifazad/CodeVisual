export interface TrackBrand {
  shortName: string;
  monogram: string;
  badgeClass: string;
  glowClass: string;
  topAccentClass: string;
}

const DEFAULT_BRAND: TrackBrand = {
  shortName: "Code",
  monogram: "CV",
  badgeClass: "bg-zinc-100 text-zinc-800 border-zinc-200",
  glowClass: "from-zinc-100/60 via-transparent to-transparent",
  topAccentClass: "from-zinc-900 via-zinc-400 to-transparent",
};

export const TRACK_BRANDS: Record<string, TrackBrand> = {
  "python-mastery": {
    shortName: "Python",
    monogram: "PY",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    glowClass: "from-emerald-50/70 via-transparent to-transparent",
    topAccentClass: "from-emerald-500 via-emerald-300 to-transparent",
  },
  "javascript-modern": {
    shortName: "JavaScript",
    monogram: "JS",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    glowClass: "from-amber-50/70 via-transparent to-transparent",
    topAccentClass: "from-amber-500 via-amber-300 to-transparent",
  },
  "java-mastery": {
    shortName: "Java",
    monogram: "JV",
    badgeClass: "bg-orange-50 text-orange-800 border-orange-200",
    glowClass: "from-orange-50/70 via-transparent to-transparent",
    topAccentClass: "from-orange-500 via-orange-300 to-transparent",
  },
  "c-programming": {
    shortName: "C",
    monogram: "C",
    badgeClass: "bg-zinc-100 text-zinc-800 border-zinc-300",
    glowClass: "from-zinc-100/70 via-transparent to-transparent",
    topAccentClass: "from-zinc-700 via-zinc-400 to-transparent",
  },
  "cpp-stl": {
    shortName: "C++",
    monogram: "C++",
    badgeClass: "bg-zinc-900 text-white border-zinc-900",
    glowClass: "from-zinc-100/70 via-transparent to-transparent",
    topAccentClass: "from-zinc-900 via-zinc-400 to-transparent",
  },
  "sql-databases": {
    shortName: "MySQL",
    monogram: "SQL",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    glowClass: "from-emerald-50/70 via-transparent to-transparent",
    topAccentClass: "from-emerald-500 via-emerald-300 to-transparent",
  },
  "dsa-visualized": {
    shortName: "DSA",
    monogram: "DSA",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    glowClass: "from-emerald-50/70 via-transparent to-transparent",
    topAccentClass: "from-emerald-500 via-zinc-400 to-transparent",
  },
  "system-design": {
    shortName: "System Design",
    monogram: "SYS",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
    glowClass: "from-rose-50/70 via-transparent to-transparent",
    topAccentClass: "from-rose-500 via-rose-300 to-transparent",
  },
};

export function getTrackBrand(trackId: string): TrackBrand {
  return TRACK_BRANDS[trackId] ?? DEFAULT_BRAND;
}
