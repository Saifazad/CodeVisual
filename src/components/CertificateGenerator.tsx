"use client";

import React, { useState } from "react";
import { Award, Check, Copy, Download, Flame, Zap } from "lucide-react";
import { TRACKS } from "@/data/curriculum";
import { getUserRank, useProgress } from "@/lib/progress";

export function CertificateGenerator() {
  const { progress } = useProgress();
  const [learnerName, setLearnerName] = useState("Saif");
  const [trackId, setTrackId] = useState(TRACKS[0].id);
  const [copiedPost, setCopiedPost] = useState(false);

  const activeTrack = TRACKS.find((t) => t.id === trackId) ?? TRACKS[0];
  const trackLessons = activeTrack.modules.flatMap((m) => m.lessons);
  const completedInTrack = trackLessons.filter((l) =>
    progress.completedLessons.includes(l.slug)
  ).length;
  const totalInTrack = trackLessons.length || activeTrack.lessonsCount;
  const pct =
    totalInTrack > 0 ? Math.round((completedInTrack / totalInTrack) * 100) : 0;
  const rank = getUserRank(progress.xp);

  function handleDownloadPng() {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 675;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background & subtle glow
    ctx.fillStyle = "#09090B";
    ctx.fillRect(0, 0, 1200, 675);

    const grad = ctx.createRadialGradient(980, 120, 20, 980, 120, 520);
    grad.addColorStop(0, "rgba(99, 102, 241, 0.28)");
    grad.addColorStop(1, "rgba(11, 15, 25, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 675);

    // Outer card frame
    ctx.strokeStyle = "#6366F1";
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, 1128, 603);

    ctx.strokeStyle = "#27272A";
    ctx.lineWidth = 2;
    ctx.strokeRect(52, 52, 1096, 571);

    // Brand header
    ctx.fillStyle = "#818CF8";
    ctx.font = "bold 24px monospace";
    ctx.fillText("CODEVISUAL  •  PROGRESS & ACHIEVEMENT CARD", 92, 118);

    // Title
    ctx.fillStyle = "#9CA3AF";
    ctx.font = "22px sans-serif";
    ctx.fillText("PROUDLY PRESENTED TO", 92, 195);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 56px sans-serif";
    ctx.fillText(learnerName.trim() || "CodeVisual Learner", 92, 265);

    ctx.fillStyle = "#D1D5DB";
    ctx.font = "24px sans-serif";
    ctx.fillText(`For completing ${pct}% of`, 92, 332);

    ctx.fillStyle = "#10B981";
    ctx.font = "bold 34px sans-serif";
    ctx.fillText(activeTrack.title, 92, 382);

    // Stats strip
    ctx.fillStyle = "#111114";
    ctx.fillRect(92, 440, 1016, 110);
    ctx.strokeStyle = "#27272A";
    ctx.strokeRect(92, 440, 1016, 110);

    ctx.font = "18px monospace";
    ctx.fillStyle = "#9CA3AF";
    ctx.fillText("LESSONS COMPLETED", 128, 480);
    ctx.fillText("TOTAL XP", 430, 480);
    ctx.fillText("STREAK", 680, 480);
    ctx.fillText("LEARNER RANK", 880, 480);

    ctx.font = "bold 30px monospace";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(`${completedInTrack} / ${totalInTrack}`, 128, 522);
    ctx.fillStyle = "#818CF8";
    ctx.fillText(`${progress.xp} XP`, 430, 522);
    ctx.fillStyle = "#F59E0B";
    ctx.fillText(`${progress.streakCount} Days`, 680, 522);
    ctx.fillStyle = "#10B981";
    ctx.fillText(rank, 880, 522);

    // Footer
    ctx.fillStyle = "#6B7280";
    ctx.font = "18px monospace";
    ctx.fillText(
      "Learn Python, JS, Java, C, C++, MySQL & DSA Visually  •  codevisual.dev",
      92,
      596
    );

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `codevisual-${activeTrack.id}.png`;
    link.href = url;
    link.click();
  }

  async function handleCopyLinkedIn() {
    const post = `Just hit ${completedInTrack}/${totalInTrack} lessons (${pct}%) on "${activeTrack.title}" at CodeVisual! 🚀\n\n⚡ ${progress.xp} XP • 🔥 ${progress.streakCount}-day streak • 🏆 Rank: ${rank}\n\nLearning coding & DSA visually in Hinglish & English makes memory models, pointers, and algorithms click fast.\n\n#Python #DSA #Coding #CodeVisual`;
    try {
      await navigator.clipboard.writeText(post);
      setCopiedPost(true);
      setTimeout(() => setCopiedPost(false), 2000);
    } catch {
      // Ignore clipboard failures.
    }
  }

  return (
    <section className="cv-card p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-emerald-700">
            <Award className="w-4 h-4" />
            SHAREABLE PROGRESS & CERTIFICATE CARD
          </div>
          <h2 className="text-lg font-bold text-zinc-950 tracking-tight">
            Download Your Visual Progress Card (PNG)
          </h2>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 font-medium">
            <Flame className="w-3.5 h-3.5" />
            {progress.streakCount}d streak
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-800 font-medium">
            <Zap className="w-3.5 h-3.5" />
            {progress.xp} XP
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="space-y-1.5 text-xs text-zinc-600 font-medium block">
          <span>Your Name (appears on card)</span>
          <input
            type="text"
            value={learnerName}
            onChange={(e) => setLearnerName(e.target.value)}
            placeholder="Enter your name..."
            className="w-full px-3.5 py-2 rounded-xl bg-white border border-zinc-300 text-sm text-zinc-950 focus:outline-none focus:border-zinc-950"
          />
        </label>

        <label className="space-y-1.5 text-xs text-zinc-600 font-medium block">
          <span>Select Track</span>
          <select
            value={trackId}
            onChange={(e) => setTrackId(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-white border border-zinc-300 text-sm text-zinc-950 focus:outline-none focus:border-zinc-950"
          >
            {TRACKS.filter((t) => !t.comingSoon).map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Live Preview Strip */}
      <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-[11px] font-mono text-zinc-500">
            PREVIEW • {rank.toUpperCase()}
          </div>
          <div className="text-lg font-bold text-zinc-950">
            {learnerName.trim() || "CodeVisual Learner"} — {activeTrack.title}
          </div>
          <div className="text-xs font-mono text-emerald-700 font-medium">
            {completedInTrack}/{totalInTrack} lessons ({pct}%) • {progress.xp}{" "}
            XP
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyLinkedIn}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-zinc-200 hover:border-zinc-400 text-xs font-semibold text-zinc-800 transition"
          >
            {copiedPost ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Copied LinkedIn Text
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy LinkedIn Post
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold transition shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            Download PNG Card
          </button>
        </div>
      </div>
    </section>
  );
}
