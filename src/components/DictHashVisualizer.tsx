"use client";

import React, { useMemo, useState } from "react";
import { Hash, Plus, Search } from "lucide-react";

interface DictEntry {
  key: string;
  value: string;
  bucket: number;
}

const BUCKET_COUNT = 8;

function simpleHash(key: string): number {
  let h = 0;
  for (let i = 0; i < key.length; i++) {
    h = (h * 31 + key.charCodeAt(i)) >>> 0;
  }
  return h % BUCKET_COUNT;
}

const INITIAL_ENTRIES: DictEntry[] = [
  { key: "alice", value: "95", bucket: simpleHash("alice") },
  { key: "bob", value: "88", bucket: simpleHash("bob") },
  { key: "charlie", value: "91", bucket: simpleHash("charlie") },
];

export function DictHashVisualizer() {
  const [entries, setEntries] = useState<DictEntry[]>(INITIAL_ENTRIES);
  const [keyInput, setKeyInput] = useState("meera");
  const [valInput, setValInput] = useState("97");
  const [lookupKey, setLookupKey] = useState("alice");

  const activeBucket = useMemo(() => {
    const trimmed = lookupKey.trim();
    return trimmed ? simpleHash(trimmed) : null;
  }, [lookupKey]);

  const foundEntry = useMemo(
    () => entries.find((e) => e.key === lookupKey.trim()) ?? null,
    [entries, lookupKey]
  );

  function handleInsert(e: React.FormEvent) {
    e.preventDefault();
    const k = keyInput.trim();
    const v = valInput.trim() || "0";
    if (!k) return;

    const bucket = simpleHash(k);
    setEntries((prev) => {
      const idx = prev.findIndex((item) => item.key === k);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { key: k, value: v, bucket };
        return next;
      }
      return [...prev, { key: k, value: v, bucket }];
    });
    setLookupKey(k);
  }

  return (
    <section className="cv-card p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Hash className="w-4 h-4 text-zinc-700" />
          <h2 className="text-sm font-semibold text-zinc-950">
            Interactive Hash Table Bucket Simulator (8 Slots)
          </h2>
        </div>
        <span className="text-xs font-mono font-semibold text-emerald-700">
          O(1) Average Lookup
        </span>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <form
          onSubmit={handleInsert}
          className="rounded-xl bg-zinc-50 border border-zinc-200 p-3.5 flex flex-wrap items-center gap-2"
        >
          <input
            type="text"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="key"
            aria-label="Dictionary key"
            className="w-28 px-2.5 py-1.5 rounded-lg bg-white border border-zinc-300 font-mono text-xs text-zinc-950 focus:outline-none focus:border-zinc-950"
          />
          <input
            type="text"
            value={valInput}
            onChange={(e) => setValInput(e.target.value)}
            placeholder="value"
            aria-label="Dictionary value"
            className="w-20 px-2.5 py-1.5 rounded-lg bg-white border border-zinc-300 font-mono text-xs text-zinc-950 focus:outline-none focus:border-zinc-950"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold transition"
          >
            <Plus className="w-3.5 h-3.5" />
            Set `d[key] = val`
          </button>
        </form>

        <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-amber-600" />
            <input
              type="text"
              value={lookupKey}
              onChange={(e) => setLookupKey(e.target.value)}
              placeholder="Lookup key..."
              aria-label="Lookup key"
              className="w-32 px-2.5 py-1.5 rounded-lg bg-white border border-zinc-300 font-mono text-xs text-amber-900 font-medium focus:outline-none focus:border-amber-600"
            />
          </div>
          <div className="font-mono text-xs font-medium">
            {activeBucket !== null ? (
              foundEntry ? (
                <span className="text-emerald-700">
                  slot {activeBucket} → {foundEntry.value}
                </span>
              ) : (
                <span className="text-amber-700">
                  hashes to slot {activeBucket} (empty)
                </span>
              )
            ) : (
              <span className="text-zinc-500">type a key</span>
            )}
          </div>
        </div>
      </div>

      {/* 8 Hash Buckets */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: BUCKET_COUNT }, (_, bucketIdx) => {
          const items = entries.filter((e) => e.bucket === bucketIdx);
          const isHighlighted = activeBucket === bucketIdx;
          return (
            <div
              key={bucketIdx}
              className={`rounded-xl p-3 border font-mono text-xs space-y-2 transition ${
                isHighlighted
                  ? "bg-amber-50 border-amber-400"
                  : "bg-zinc-50 border-zinc-200"
              }`}
            >
              <div className="flex items-center justify-between text-[10px] text-zinc-500">
                <span>Bucket [{bucketIdx}]</span>
                {items.length > 1 && (
                  <span className="text-amber-700 font-semibold">Collision</span>
                )}
              </div>
              {items.length === 0 ? (
                <div className="text-zinc-400 py-2">empty</div>
              ) : (
                <div className="space-y-1">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className={`px-2 py-1 rounded border text-[11px] flex items-center justify-between ${
                        item.key === lookupKey.trim()
                          ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold"
                          : "bg-white border-zinc-200 text-zinc-900"
                      }`}
                    >
                      <span>&quot;{item.key}&quot;</span>
                      <span className="text-zinc-600">{item.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
