"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BookMarked,
  GraduationCap,
  LayoutDashboard,
  MessageSquareText,
  Wifi,
  WifiOff,
} from "lucide-react";
import {
  CourseTrack,
  INITIAL_COURSES,
  INITIAL_STUDENT_PROFILE,
  StudentProfile,
  computeOverallStats,
} from "@/lib/curriculum";
import { RankedResource, getPersonalizedRecommendations } from "@/lib/recommender";
import { ClarityMode } from "@/lib/tutorEngine";
import { DashboardView } from "@/components/DashboardView";
import { ChatTurn, TutorView } from "@/components/TutorView";
import { RecommenderView } from "@/components/RecommenderView";

type ActiveTab = "dashboard" | "tutor" | "recommender";

const INITIAL_TUTOR_TURN: ChatTurn = {
  id: "welcome-turn",
  question: "Why is Binary Search O(log n) and when does it fail?",
  subject: "Data Structures & Algorithms",
  response: {
    title: "Time & Space Complexity (Big-O) and Binary Search",
    mode: "offline-fallback",
    providerLabel: "Deterministic Offline/Demo Engine (No API Key Required)",
    payloadBytes: 1380,
    conceptBreakdown:
      "Big-O notation describes the worst-case growth rate of an algorithm's operations as input size n grows very large. Binary Search divides a sorted search space in half at each comparison, reaching the target in at most log2(n) steps.",
    everydayAnalogy:
      "Finding a roll number in an unsorted attendance sheet takes O(n) time (check one by one). Finding a word in a sorted dictionary by opening the middle page each time takes O(log n) — even 1,000,000 entries take at most 20 steps!",
    stepByStepHints: [
      "Step 1 — Check prerequisite: the array MUST be sorted in monotonic order.",
      "Step 2 — Compare target with middle element mid = low + (high - low) / 2.",
      "Step 3 — Discard half of the array each iteration until low > high.",
    ],
    examExample: {
      prompt: "Placement & Exam Question: Why is Binary Search O(log n) and when does it fail?",
      solution:
        "Each comparison eliminates half of the remaining search interval: n -> n/2 -> n/4 -> ... -> 1 after k steps where n/(2^k) = 1, so k = log2(n). It FAILS if the array is unsorted or if random indexing (like a singly linked list) is unavailable.",
      keyMarksTip:
        "Mention the prerequisite ('sorted array with O(1) index access') to stand out in interviews.",
    },
    bilingualGlossary: [
      { term: "Worst-Case (सबसे खराब स्थिति)", meaning: "Maximum steps needed for the hardest input." },
      { term: "Logarithmic O(log n)", meaning: "Problem size shrinks by half at every step." },
      { term: "Auxiliary Space (अतिरिक्त मेमोरी)", meaning: "Extra memory used beyond the input array." },
    ],
    followUpQuestion:
      "What is the time complexity of running Binary Search once for each of n students?",
  },
};

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("dashboard");
  const [lowBandwidth, setLowBandwidth] = useState<boolean>(false);
  const [profile, setProfile] = useState<StudentProfile>(INITIAL_STUDENT_PROFILE);
  const [courses, setCourses] = useState<CourseTrack[]>(INITIAL_COURSES);
  const [tutorStatusLabel, setTutorStatusLabel] = useState<string>(
    "Offline/Demo Fallback Active"
  );
  const [tutorHistory, setTutorHistory] = useState<ChatTurn[]>([INITIAL_TUTOR_TURN]);
  const [queuedPrompt, setQueuedPrompt] = useState<{
    question: string;
    subject: string;
  } | null>(null);

  const [selectedCourse, setSelectedCourse] = useState<string>("all");
  const [selectedGoal, setSelectedGoal] = useState<string>("all");
  const [savedIds, setSavedIds] = useState<string[]>([
    "res-rec-notes",
    "res-dbms-norm",
  ]);
  const [recommendations, setRecommendations] = useState<RankedResource[]>([]);

  // Hydrate client state and check live vs offline tutor status
  useEffect(() => {
    try {
      const savedLowBw = localStorage.getItem("edubridge_low_bandwidth");
      if (savedLowBw === "true") setLowBandwidth(true);

      const savedCourses = localStorage.getItem("edubridge_courses");
      if (savedCourses) {
        setCourses(JSON.parse(savedCourses) as CourseTrack[]);
      }

      const savedBookmarks = localStorage.getItem("edubridge_saved_resources");
      if (savedBookmarks) {
        setSavedIds(JSON.parse(savedBookmarks) as string[]);
      }
    } catch {
      // Ignore storage parsing errors
    }

    fetch("/api/tutor")
      .then((r) => r.json())
      .then((data: { label?: string }) => {
        if (data.label) setTutorStatusLabel(data.label);
      })
      .catch(() => {
        setTutorStatusLabel("Offline/Demo Fallback Active");
      });
  }, []);

  const stats = useMemo(() => computeOverallStats(courses), [courses]);

  const topicMasteryMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of courses) {
      for (const t of c.topics) {
        map[t.id] = t.mastery;
      }
    }
    return map;
  }, [courses]);

  // Compute personalized recommendations via backend API (with deterministic local fallback)
  useEffect(() => {
    const localFallback = getPersonalizedRecommendations({
      courseId: selectedCourse,
      goal: selectedGoal,
      lowBandwidth,
      topicMasteryMap,
    });
    setRecommendations(localFallback);

    fetch("/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        courseId: selectedCourse,
        goal: selectedGoal,
        lowBandwidth,
        topicMasteryMap,
      }),
    })
      .then((r) => r.json())
      .then((data: { recommendations?: RankedResource[] }) => {
        if (Array.isArray(data.recommendations)) {
          setRecommendations(data.recommendations);
        }
      })
      .catch(() => {
        // Already populated with localFallback
      });
  }, [selectedCourse, selectedGoal, lowBandwidth, topicMasteryMap]);

  function toggleLowBandwidth() {
    setLowBandwidth((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("edubridge_low_bandwidth", String(next));
      } catch {
        // ignore
      }
      if (next) {
        setProfile((p) => ({
          ...p,
          savedDataMb: Number((p.savedDataMb + 12.6).toFixed(1)),
        }));
      }
      return next;
    });
  }

  function handleToggleTopic(topicId: string) {
    setCourses((prev) => {
      const updated = prev.map((course) => ({
        ...course,
        topics: course.topics.map((topic) => {
          if (topic.id !== topicId) return topic;
          const nextCompleted = !topic.completed;
          return {
            ...topic,
            completed: nextCompleted,
            mastery: nextCompleted
              ? Math.max(topic.mastery, 85)
              : Math.min(topic.mastery, 50),
          };
        }),
      }));
      try {
        localStorage.setItem("edubridge_courses", JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });

    setProfile((p) => ({
      ...p,
      weeklyMinutes: Math.min(p.weeklyGoalMinutes + 120, p.weeklyMinutes + 15),
    }));

    fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topicId }),
    }).catch(() => {
      // Client state remains responsive offline
    });
  }

  function handleToggleSave(id: string) {
    setSavedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem("edubridge_saved_resources", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function handleAskTutorFromDashboard(topicTitle: string, courseTitle: string) {
    setQueuedPrompt({
      question: `Explain ${topicTitle} step-by-step with a college exam example.`,
      subject: courseTitle,
    });
    setActiveTab("tutor");
  }

  function handleOpenRecommender(courseId: string) {
    setSelectedCourse(courseId);
    setActiveTab("recommender");
  }

  function handleChangeClarity(mode: ClarityMode) {
    setProfile((p) => ({ ...p, preferredClarity: mode }));
  }

  return (
    <div className={`min-h-screen bg-slate-50 ${lowBandwidth ? "low-bandwidth" : ""}`}>
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-extrabold tracking-tight text-slate-900">
                    EduBridgeAI
                  </span>
                  <span className="rounded bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-700">
                    SDG 4
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Inclusive AI Study Companion • Lenovo LEAP Capstone
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav
            aria-label="Primary sections"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1"
          >
            <button
              type="button"
              onClick={() => setActiveTab("dashboard")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold sm:text-sm ${
                activeTab === "dashboard"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("tutor")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold sm:text-sm ${
                activeTab === "tutor"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <MessageSquareText className="h-4 w-4" />
              AI Study Tutor
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("recommender")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold sm:text-sm ${
                activeTab === "recommender"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <BookMarked className="h-4 w-4" />
              Resources
            </button>
          </nav>

          {/* Status & Low-Bandwidth Mode Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
              title="Active AI response mode"
            >
              {tutorStatusLabel}
            </span>

            <button
              type="button"
              onClick={toggleLowBandwidth}
              aria-pressed={lowBandwidth}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${
                lowBandwidth
                  ? "border-leaf-600 bg-leaf-50 text-leaf-700"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {lowBandwidth ? (
                <>
                  <WifiOff className="h-3.5 w-3.5" />
                  Low-Bandwidth: ON
                </>
              ) : (
                <>
                  <Wifi className="h-3.5 w-3.5" />
                  Low-Bandwidth: OFF
                </>
              )}
            </button>
          </div>
        </div>

        {lowBandwidth && (
          <div className="border-t border-leaf-200 bg-leaf-50 px-4 py-1.5 text-center text-xs font-medium text-leaf-800">
            Low-Bandwidth Mode Active — Text-first rendering (&lt; 35 KB/view),
            animations disabled, and offline-ready notes prioritized.
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {activeTab === "dashboard" && (
          <DashboardView
            profile={profile}
            courses={courses}
            stats={stats}
            lowBandwidth={lowBandwidth}
            onToggleTopic={handleToggleTopic}
            onAskTutor={handleAskTutorFromDashboard}
            onOpenRecommender={handleOpenRecommender}
            onToggleCollegeType={() =>
              setProfile((p) => ({
                ...p,
                collegeType:
                  p.collegeType === "Rural / Tier-3 College"
                    ? "Urban / Metro College"
                    : "Rural / Tier-3 College",
              }))
            }
          />
        )}

        {activeTab === "tutor" && (
          <TutorView
            clarityMode={profile.preferredClarity}
            onChangeClarity={handleChangeClarity}
            lowBandwidth={lowBandwidth}
            initialPrompt={queuedPrompt}
            history={tutorHistory}
            onAddTurn={(turn) => {
              setTutorHistory((prev) => [turn, ...prev]);
              setProfile((p) => ({
                ...p,
                weeklyMinutes: Math.min(
                  p.weeklyGoalMinutes + 120,
                  p.weeklyMinutes + 10
                ),
              }));
            }}
          />
        )}

        {activeTab === "recommender" && (
          <RecommenderView
            courses={courses}
            selectedCourse={selectedCourse}
            onChangeCourse={setSelectedCourse}
            selectedGoal={selectedGoal}
            onChangeGoal={setSelectedGoal}
            lowBandwidth={lowBandwidth}
            onToggleLowBandwidth={toggleLowBandwidth}
            recommendations={recommendations}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <span>
            EduBridgeAI • Built by <strong>Neha Nandre</strong> for Lenovo LEAP
            (SDG 4: Quality Education)
          </span>
          <span>
            Dual-Mode Architecture: Live LLM API + Deterministic Offline Fallback
          </span>
        </div>
      </footer>
    </div>
  );
}
