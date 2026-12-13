# EduBridgeAI — Inclusive AI Study Companion (SDG 4)

> **Lenovo LEAP NextGen Scholar Capstone Project**  
> **Student:** Neha Nandre  
> **Selected SDG:** SDG 4 — Quality Education (Bridging Learning Gaps for Urban & Rural College Students)  
> **Live Repository URL:** [https://github.com/NehaNandre/EduBridgeAI](https://github.com/NehaNandre/EduBridgeAI)

---

## 1. Overview

**EduBridgeAI** is a lightweight, low-bandwidth-friendly AI Study Companion built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. It is designed specifically to bridge conceptual, linguistic, and connectivity divides between urban and rural/tier-3 college students.

Even without an external LLM API key—or when campus/village mobile data drops—EduBridgeAI runs seamlessly via a **deterministic offline/demo fallback engine** so every student, mentor, and evaluator can test every feature reliably.

---

## 2. Core Features

1. **Adaptive Study Dashboard**
   - Tracks course and topic mastery across core undergraduate subjects (DSA, DBMS, Discrete Math, Technical English), study streaks, weekly study goals, and mobile data saved.
   - Automatically flags priority weak topics (`< 65%` mastery) with 1-click links into the AI Tutor or curated notes.
2. **Dual-Mode AI Study Tutor (`/api/tutor`)**
   - Supports **Live LLM mode** (`GEMINI_API_KEY` or `OPENAI_API_KEY`) and **Deterministic Offline/Demo Fallback mode** (zero-key default).
   - Delivers structured pedagogical answers: *Plain-Language Concept Breakdown*, *Everyday Analogy*, *Step-by-Step Hints*, *Exam-Prep Worked Example + Scoring Tip*, *Bilingual Glossary (EN + HI)*, and an *Active Recall Self-Check*.
3. **Personalized Resource Recommender (`/api/recommend`)**
   - Ranks curated notes, practice problem sets, and open-course links (NPTEL, MIT OCW, SQLBolt, GeeksforGeeks) by student mastery gaps and study goal.
4. **Low-Bandwidth Mode**
   - Global header toggle (`Low-Bandwidth: ON/OFF`) that disables CSS animations/shadows, switches to text-first views (`< 35 KB/view`), displays payload size badges, and boosts `< 25 KB` offline-ready study sheets above heavy video courses.

---

## 3. Architecture

```text
+-----------------------------------------------------------------------+
| Next.js App Router Frontend (src/app/page.tsx + src/components/*)     |
|  - DashboardView  - TutorView  - RecommenderView  - Low-Bandwidth UI  |
+---------------------------+---------------------------+---------------+
                            |                           |
                            v                           v
+-------------------------------------+   +-----------------------------+
| /api/tutor (src/app/api/tutor)      |   | /api/recommend & /api/progress
|  - Checks LLM_PROVIDER & API keys   |   |  - Mastery-gap scoring      |
|  - Live Gemini / OpenAI REST call   |   |  - Low-bandwidth tier boost |
|  - Deterministic Offline Fallback   |   |  - LocalStorage persistence   |
+-------------------------------------+   +-----------------------------+
```

---

## 4. Repository Structure

```text
EduBridgeAI/
├── docs/
│   ├── screenshots/                # Verified proof-of-work UI screenshots
│   ├── submission/                 # HTML source & generator for PDF report
│   └── capture_screenshots.mjs     # Automated Playwright verification script
├── public/
│   └── edubridge-logo.svg          # Vector app emblem
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── progress/route.ts   # Course/topic mastery API
│   │   │   ├── recommend/route.ts  # Personalized resource ranking API
│   │   │   └── tutor/route.ts      # Dual-mode AI Tutor API
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx                # Main interactive shell & state sync
│   ├── components/
│   │   ├── DashboardView.tsx
│   │   ├── RecommenderView.tsx
│   │   └── TutorView.tsx
│   └── lib/
│       ├── curriculum.ts           # College tracks, bilingual terms & stats
│       ├── recommender.ts          # Bandwidth-aware ranking engine
│       └── tutorEngine.ts          # Live LLM + offline deterministic engine
├── .env.example
├── .gitignore
├── LICENSE
├── next.config.ts
├── package.json
├── README.md
└── SDG_EduBridgeAI_NehaNandre.pdf  # Final Lenovo LEAP capstone submission PDF
```

---

## 5. Setup & Local Usage

### Prerequisites
- **Node.js** 18+ (verified on Node v24.15.0)
- **npm** 9+

### Installation & Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/NehaNandre/EduBridgeAI.git
cd EduBridgeAI

# 2. Install dependencies
npm install

# 3. (Optional) Configure Live LLM API keys
cp .env.example .env.local
# Edit .env.local to add GEMINI_API_KEY or OPENAI_API_KEY.
# Leave keys blank to run in Offline/Demo Fallback Mode automatically.

# 4. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Verification

```bash
npm run typecheck
npm run build
npm run start
```

---

## 6. Deployment (Vercel / Render / Node)

1. Push this repository to GitHub.
2. Import the repository into **Vercel** (zero-config Next.js deployment).
3. Optionally add `GEMINI_API_KEY` or `OPENAI_API_KEY` in Project Environment Variables (or leave unset for zero-key demo mode).
4. Deploy and verify `/`, `/api/tutor`, and `/api/recommend`.

---

## 7. License

Released under the [MIT License](./LICENSE) — Copyright (c) 2026 Neha Nandre.
