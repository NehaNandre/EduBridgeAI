"use client";

import React from "react";
import {
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  Filter,
  HardDriveDownload,
  WifiOff,
} from "lucide-react";
import { CourseTrack } from "@/lib/curriculum";
import { RankedResource } from "@/lib/recommender";

interface RecommenderViewProps {
  courses: CourseTrack[];
  selectedCourse: string;
  onChangeCourse: (courseId: string) => void;
  selectedGoal: string;
  onChangeGoal: (goal: string) => void;
  lowBandwidth: boolean;
  onToggleLowBandwidth: () => void;
  recommendations: RankedResource[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

export function RecommenderView({
  courses,
  selectedCourse,
  onChangeCourse,
  selectedGoal,
  onChangeGoal,
  lowBandwidth,
  onToggleLowBandwidth,
  recommendations,
  savedIds,
  onToggleSave,
}: RecommenderViewProps) {
  return (
    <div className="space-y-5">
      {/* Filter & Bandwidth Optimization Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-brand-600" />
              <h2 className="text-lg font-bold text-slate-900">
                Personalized Resource Recommender
              </h2>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              Ranks curated notes, practice sets, and open-course links using your
              current topic mastery gaps and network bandwidth setting.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Subject Filter
              </label>
              <select
                value={selectedCourse}
                onChange={(e) => onChangeCourse(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900"
              >
                <option value="all">All Subjects</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} — {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Learning Goal
              </label>
              <select
                value={selectedGoal}
                onChange={(e) => onChangeGoal(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900"
              >
                <option value="all">All Study Goals</option>
                <option value="Semester Exam">Semester Exam</option>
                <option value="Coding Placement">Coding Placement</option>
                <option value="Concept Foundation">Concept Foundation</option>
                <option value="Viva Prep">Viva Prep</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Network Mode
              </label>
              <button
                type="button"
                onClick={onToggleLowBandwidth}
                className={`mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold ${
                  lowBandwidth
                    ? "border-leaf-600 bg-leaf-50 text-leaf-700"
                    : "border-slate-300 bg-slate-50 text-slate-700"
                }`}
              >
                <WifiOff className="h-3.5 w-3.5" />
                {lowBandwidth ? "Low-Bandwidth: ON" : "Standard Network"}
              </button>
            </div>
          </div>
        </div>

        {lowBandwidth && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-leaf-200 bg-leaf-50 px-4 py-2.5 text-xs text-leaf-800">
            <span>
              <strong>Low-Bandwidth Ranking Active:</strong> Ultra-light text notes
              (&lt; 25 KB) and offline practice sheets are boosted to the top; heavy
              video courses are deprioritized until Wi-Fi is available.
            </span>
            <span className="font-bold">
              Saved Bookmarks: {savedIds.length}
            </span>
          </div>
        )}
      </section>

      {/* Ranked Resource Cards */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {recommendations.map((res) => {
          const isSaved = savedIds.includes(res.id);
          const isHeavyDefer =
            lowBandwidth && res.bandwidthTier === "media-heavy";

          return (
            <article
              key={res.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 ${
                isHeavyDefer
                  ? "border-slate-200 bg-slate-50/70 opacity-85"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                      {res.type}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        res.bandwidthTier === "ultra-light"
                          ? "bg-leaf-50 text-leaf-700"
                          : res.bandwidthTier === "standard"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {res.sizeLabel}
                    </span>
                  </div>
                  <span className="rounded-lg bg-slate-900 px-2 py-0.5 text-xs font-bold text-white">
                    {res.matchScore}% Match
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {res.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Source: {res.provider} • {res.examTags.join(" / ")}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {res.summary}
                </p>
              </div>

              <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
                <p className="text-xs font-medium text-brand-700">
                  Why recommended: {res.recommendationReason}
                </p>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleSave(res.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      isSaved
                        ? "border-leaf-600 bg-leaf-50 text-leaf-700"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <BookmarkCheck className="h-3.5 w-3.5" />
                        Saved Offline
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-3.5 w-3.5" />
                        Save for Offline
                      </>
                    )}
                  </button>

                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    {res.offlineReady && (
                      <HardDriveDownload className="h-3.5 w-3.5" />
                    )}
                    Open Resource
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
