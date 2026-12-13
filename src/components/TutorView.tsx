"use client";

import React, { useState } from "react";
import {
  Bot,
  CheckCircle,
  HelpCircle,
  Languages,
  Lightbulb,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import {
  ClarityMode,
  TutorDepth,
  TutorResponsePayload,
} from "@/lib/tutorEngine";

export interface ChatTurn {
  id: string;
  question: string;
  subject: string;
  response: TutorResponsePayload;
}

interface TutorViewProps {
  clarityMode: ClarityMode;
  onChangeClarity: (mode: ClarityMode) => void;
  lowBandwidth: boolean;
  initialPrompt?: { question: string; subject: string } | null;
  history: ChatTurn[];
  onAddTurn: (turn: ChatTurn) => void;
}

const QUICK_PROMPTS = [
  {
    label: "Recursion & Call Stack",
    subject: "Data Structures & Algorithms",
    question: "Explain Recursion and the Call Stack with a university exam example.",
  },
  {
    label: "DBMS Normalization (2NF/3NF)",
    subject: "Database Management Systems",
    question: "How do 1NF, 2NF, 3NF, and BCNF remove database anomalies?",
  },
  {
    label: "Big-O & Binary Search",
    subject: "Data Structures & Algorithms",
    question: "Why is Binary Search O(log n) and when does it fail?",
  },
  {
    label: "BFS vs DFS Traversal",
    subject: "Discrete Mathematics & Logic",
    question: "Compare BFS and DFS with a simple everyday analogy and exam table.",
  },
  {
    label: "Technical Interview Clarity",
    subject: "Technical English & Career Readiness",
    question: "How can I explain my EduBridgeAI project clearly in a placement interview?",
  },
];

export function TutorView({
  clarityMode,
  onChangeClarity,
  lowBandwidth,
  initialPrompt,
  history,
  onAddTurn,
}: TutorViewProps) {
  const [question, setQuestion] = useState(
    initialPrompt?.question ||
      "Explain Recursion and the Call Stack with a university exam example."
  );
  const [subject, setSubject] = useState(
    initialPrompt?.subject || "Data Structures & Algorithms"
  );
  const [depth, setDepth] = useState<TutorDepth>("exam-prep");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  React.useEffect(() => {
    if (initialPrompt) {
      setQuestion(initialPrompt.question);
      setSubject(initialPrompt.subject);
    }
  }, [initialPrompt]);

  async function submitQuestion(customQuestion?: string, customSubject?: string) {
    const q = (customQuestion ?? question).trim();
    const s = customSubject ?? subject;
    if (!q) return;

    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          subject: s,
          clarityMode,
          depth,
          lowBandwidth,
        }),
      });
      if (!res.ok) {
        throw new Error("Tutor service returned an error.");
      }
      const data = (await res.json()) as TutorResponsePayload;
      onAddTurn({
        id: `${Date.now()}`,
        question: q,
        subject: s,
        response: data,
      });
      if (!customQuestion) {
        setQuestion("");
      }
    } catch {
      setErrorMsg("Could not reach the tutor API. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Column: Controls & Quick Prompts */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-brand-600" />
            <h2 className="text-base font-bold text-slate-900">
              AI Study Tutor Settings
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Get plain-language concept breakdowns, step-by-step hints, and 5-mark
            exam examples — online via LLM or offline via deterministic fallback.
          </p>

          <div className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Course Subject
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                <option>Data Structures & Algorithms</option>
                <option>Database Management Systems</option>
                <option>Discrete Mathematics & Logic</option>
                <option>Technical English & Career Readiness</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Explanation Depth
              </label>
              <select
                value={depth}
                onChange={(e) => setDepth(e.target.value as TutorDepth)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                <option value="exam-prep">Full Exam Prep + Worked Example</option>
                <option value="hints">Step-by-Step Hints</option>
                <option value="concept">Quick Concept Intuition</option>
              </select>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Languages className="h-3.5 w-3.5 text-brand-600" />
                Language Clarity Mode
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onChangeClarity("bilingual-hindi")}
                  className={`rounded-lg border px-2.5 py-2 text-xs font-semibold ${
                    clarityMode === "bilingual-hindi"
                      ? "border-brand-600 bg-brand-50 text-brand-700"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  Bilingual (EN + HI)
                </button>
                <button
                  type="button"
                  onClick={() => onChangeClarity("english-simple")}
                  className={`rounded-lg border px-2.5 py-2 text-xs font-semibold ${
                    clarityMode === "english-simple"
                      ? "border-brand-600 bg-brand-50 text-brand-700"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  English-First Simple
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
            One-Click Exam & Placement Prompts
          </h3>
          <div className="mt-3 space-y-2">
            {QUICK_PROMPTS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setQuestion(item.question);
                  setSubject(item.subject);
                  void submitQuestion(item.question, item.subject);
                }}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-left text-xs font-semibold text-slate-800 hover:border-brand-300 hover:bg-brand-50"
              >
                {item.label}
                <span className="mt-0.5 block font-normal text-slate-500">
                  {item.subject}
                </span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Right Column: Prompt Composer & Structured Tutor Thread */}
      <section className="space-y-4 lg:col-span-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void submitQuestion();
          }}
          className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
        >
          <label
            htmlFor="tutor-question-input"
            className="block text-sm font-bold text-slate-900"
          >
            Ask Any Concept, Doubt, or Exam Question
          </label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              id="tutor-question-input"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g., Why is BCNF stricter than 3NF? Or trace factorial(4)..."
              className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {loading ? "Thinking..." : "Explain"}
            </button>
          </div>
          {errorMsg && (
            <p className="mt-2 text-xs font-medium text-red-600">{errorMsg}</p>
          )}
        </form>

        {/* Tutor Responses */}
        <div className="space-y-5">
          {history.map((turn) => (
            <article
              key={turn.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              {/* Student Question */}
              <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                  <User className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Student Query</span>
                    <span>•</span>
                    <span>{turn.subject}</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {turn.question}
                  </p>
                </div>
              </div>

              {/* AI Tutor Structured Answer */}
              <div className="mt-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {turn.response.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {turn.response.providerLabel}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-leaf-50 px-2.5 py-1 text-xs font-semibold text-leaf-700">
                    Payload: {(turn.response.payloadBytes / 1024).toFixed(1)} KB
                  </span>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wide text-slate-600">
                    1. Plain-Language Concept Breakdown
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                    {turn.response.conceptBreakdown}
                  </p>
                </div>

                <div className="rounded-xl border border-brand-100 bg-brand-50/50 p-4">
                  <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-800">
                    <Lightbulb className="h-3.5 w-3.5" />
                    2. Everyday Analogy
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                    {turn.response.everydayAnalogy}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wide text-slate-600">
                    3. Step-by-Step Hints
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {turn.response.stepByStepHints.map((hint, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800"
                      >
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" />
                        <span>{hint}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wide text-emerald-900">
                    4. Exam-Prep Worked Example
                  </h4>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {turn.response.examExample.prompt}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                    {turn.response.examExample.solution}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-emerald-800">
                    Scoring Tip: {turn.response.examExample.keyMarksTip}
                  </p>
                </div>

                {turn.response.bilingualGlossary.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wide text-slate-600">
                      5. Key Terms Glossary
                    </h4>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {turn.response.bilingualGlossary.map((g, i) => (
                        <div
                          key={i}
                          className="rounded-lg border border-slate-200 bg-slate-50 p-2.5"
                        >
                          <p className="text-xs font-bold text-slate-900">{g.term}</p>
                          <p className="mt-0.5 text-xs text-slate-600">{g.meaning}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
                  <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <div>
                    <span className="font-bold">Self-Check Question: </span>
                    {turn.response.followUpQuestion}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
