"use client";

import React from "react";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Flame,
  Gauge,
  Sparkles,
  WifiOff,
  ArrowRight,
  Clock,
} from "lucide-react";
import { CourseTrack, StudentProfile, TopicItem } from "@/lib/curriculum";

interface DashboardViewProps {
  profile: StudentProfile;
  courses: CourseTrack[];
  stats: {
    totalTopics: number;
    completedTopics: number;
    averageMastery: number;
    weakTopics: TopicItem[];
  };
  lowBandwidth: boolean;
  onToggleTopic: (topicId: string) => void;
  onAskTutor: (topicTitle: string, courseTitle: string) => void;
  onOpenRecommender: (courseId: string) => void;
  onToggleCollegeType: () => void;
}

export function DashboardView({
  profile,
  courses,
  stats,
  lowBandwidth,
  onToggleTopic,
  onAskTutor,
  onOpenRecommender,
  onToggleCollegeType,
}: DashboardViewProps) {
  const goalPct = Math.min(
    100,
    Math.round((profile.weeklyMinutes / profile.weeklyGoalMinutes) * 100)
  );

  return (
    <div className="space-y-6">
      {/* Welcome & Weekly Goal Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="rounded-full bg-brand-50 px-2.5 py-1 text-brand-700">
                SDG 4 • Quality Education
              </span>
              <button
                type="button"
                onClick={onToggleCollegeType}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700 hover:bg-slate-100"
                title="Switch student context profile"
              >
                Context: {profile.collegeType} (Switch)
              </button>
            </div>
            <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Welcome back, {profile.name}
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              Your adaptive study workspace bridges textbook theory, exam prep, and
              placement readiness — designed to run smoothly even on 2G/3G networks.
            </p>
          </div>

          <div className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 lg:w-80">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brand-600" />
                Weekly Study Goal
              </span>
              <span>
                {profile.weeklyMinutes} / {profile.weeklyGoalMinutes} mins ({goalPct}%)
              </span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-brand-600"
                style={{ width: `${goalPct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Complete any topic or AI Tutor drill to log +15 study minutes.
            </p>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Study Streak
            </span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {profile.streakDays} Days
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Consistent 25+ min daily revision
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Average Mastery
            </span>
            <Gauge className="h-4 w-4 text-brand-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {stats.averageMastery}%
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Across {courses.length} core college courses
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Topics Completed
            </span>
            <BookOpen className="h-4 w-4 text-leaf-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {stats.completedTopics} / {stats.totalTopics}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {stats.weakTopics.length} priority gap topics flagged
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Mobile Data Saved
            </span>
            <WifiOff className="h-4 w-4 text-leaf-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {profile.savedDataMb.toFixed(1)} MB
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {lowBandwidth
              ? "Low-Bandwidth text mode ON (<35 KB/view)"
              : "Using text-first summary sheets"}
          </p>
        </div>
      </section>

      {/* Priority Learning Gap Recommendations */}
      {stats.weakTopics.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wide text-amber-900">
                Recommended Focus Areas (Mastery &lt; 65%)
              </h2>
              <p className="text-xs text-amber-800">
                Jump straight into a step-by-step AI breakdown or lightweight notes for
                your lowest-mastery syllabus topics.
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            {stats.weakTopics.slice(0, 3).map((topic) => {
              const parentCourse = courses.find((c) =>
                c.topics.some((t) => t.id === topic.id)
              );
              return (
                <div
                  key={topic.id}
                  className="flex flex-col justify-between rounded-xl border border-amber-200 bg-white p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-amber-700">
                        {parentCourse?.code} • {topic.mastery}% mastery
                      </span>
                      <span className="rounded bg-leaf-50 px-2 py-0.5 text-[11px] font-medium text-leaf-700">
                        {topic.estimatedTextKb} KB text
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-slate-900">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">{topic.summary}</p>
                  </div>
                  <div className="mt-3 flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onAskTutor(topic.title, parentCourse?.title || "College Studies")
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Ask AI Tutor
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenRecommender(parentCourse?.id || "all")
                      }
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      Notes
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Course Tracks & Interactive Syllabus Progress */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Course & Topic Mastery Tracker
          </h2>
          <span className="text-xs text-slate-500">
            Click any topic checkbox to update mastery
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {courses.map((course) => {
            const courseMastery = Math.round(
              course.topics.reduce((acc, t) => acc + t.mastery, 0) /
                course.topics.length
            );
            return (
              <div
                key={course.id}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                      {course.code} • {course.semester}
                    </span>
                    <h3 className="mt-0.5 text-base font-bold text-slate-900">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {course.instructorNote}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-bold text-slate-900">
                      {courseMastery}%
                    </span>
                  </div>
                </div>

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-leaf-600"
                    style={{ width: `${courseMastery}%` }}
                  />
                </div>

                <ul className="mt-4 divide-y divide-slate-100">
                  {course.topics.map((topic) => (
                    <li
                      key={topic.id}
                      className="flex flex-col gap-2 py-3 first:pt-1 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <button
                        type="button"
                        onClick={() => onToggleTopic(topic.id)}
                        className="flex items-start gap-2.5 text-left"
                      >
                        {topic.completed ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                        )}
                        <div>
                          <p
                            className={`text-sm font-semibold ${
                              topic.completed ? "text-slate-700" : "text-slate-900"
                            }`}
                          >
                            {topic.title}
                          </p>
                          <p className="text-xs text-slate-500">
                            {profile.preferredClarity === "bilingual-hindi"
                              ? topic.bilingualTerm
                              : topic.summary}
                          </p>
                        </div>
                      </button>

                      <div className="flex items-center gap-2 pl-6 sm:pl-0">
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                          {lowBandwidth
                            ? `${topic.estimatedTextKb} KB`
                            : `${topic.mastery}%`}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAskTutor(topic.title, course.title)}
                          className="rounded-md border border-brand-200 bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 hover:bg-brand-100"
                        >
                          Practice
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
