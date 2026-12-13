export type ResourceType = "Curated Note" | "Practice Set" | "Open Course";
export type BandwidthTier = "ultra-light" | "standard" | "media-heavy";

export interface StudyResource {
  id: string;
  title: string;
  courseId: string;
  topicId: string;
  type: ResourceType;
  provider: string;
  url: string;
  bandwidthTier: BandwidthTier;
  sizeLabel: string;
  sizeKb: number;
  offlineReady: boolean;
  bilingualFriendly: boolean;
  summary: string;
  examTags: string[];
}

export interface RankedResource extends StudyResource {
  matchScore: number;
  recommendationReason: string;
}

export const RESOURCE_CATALOG: StudyResource[] = [
  {
    id: "res-rec-notes",
    title: "Recursion & Call Stack — 1-Page Visual Trace Sheet",
    courseId: "dsa",
    topicId: "dsa-recursion",
    type: "Curated Note",
    provider: "EduBridgeAI Open Notes",
    url: "https://cp-algorithms.com/",
    bandwidthTier: "ultra-light",
    sizeLabel: "18 KB text",
    sizeKb: 18,
    offlineReady: true,
    bilingualFriendly: true,
    summary:
      "Plain-English trace diagrams for factorial, Fibonacci, and binary search recursion with base-case checklists.",
    examTags: ["Semester Exam", "Coding Placement"],
  },
  {
    id: "res-rec-practice",
    title: "10 Graded Recursion & Tree Practice Problems (With Hints)",
    courseId: "dsa",
    topicId: "dsa-trees",
    type: "Practice Set",
    provider: "Striver / GeeksforGeeks Open Practice",
    url: "https://www.geeksforgeeks.org/recursion-practice-problems-solutions/",
    bandwidthTier: "ultra-light",
    sizeLabel: "24 KB text",
    sizeKb: 24,
    offlineReady: true,
    bilingualFriendly: true,
    summary:
      "Starts with dry-run tracing questions before moving to tree depth and BFS/DFS interview problems.",
    examTags: ["Coding Placement", "Concept Foundation"],
  },
  {
    id: "res-nptel-dsa",
    title: "NPTEL Data Structures & Algorithms (IIT Madras Transcript + Lectures)",
    courseId: "dsa",
    topicId: "dsa-trees",
    type: "Open Course",
    provider: "NPTEL / SWAYAM",
    url: "https://nptel.ac.in/courses/106102064",
    bandwidthTier: "media-heavy",
    sizeLabel: "42 MB / lecture (PDF notes available)",
    sizeKb: 42000,
    offlineReady: false,
    bilingualFriendly: true,
    summary:
      "Full IIT lecture series with downloadable PDF transcripts for low-bandwidth exam revision.",
    examTags: ["Semester Exam", "GATE / Concept Foundation"],
  },
  {
    id: "res-dbms-norm",
    title: "1NF -> 2NF -> 3NF -> BCNF Stepwise Decomposition Cheatsheet",
    courseId: "dbms",
    topicId: "dbms-norm",
    type: "Curated Note",
    provider: "EduBridgeAI Open Notes",
    url: "https://www.geeksforgeeks.org/normal-forms-in-dbms/",
    bandwidthTier: "ultra-light",
    sizeLabel: "19 KB text",
    sizeKb: 19,
    offlineReady: true,
    bilingualFriendly: true,
    summary:
      "Includes 4 solved university-exam table decompositions and functional dependency shortcut rules.",
    examTags: ["Semester Exam", "Viva Prep"],
  },
  {
    id: "res-dbms-sql-lab",
    title: "Interactive SQL Joins & ACID Transaction Practice Workbook",
    courseId: "dbms",
    topicId: "dbms-acid",
    type: "Practice Set",
    provider: "SQLBolt Open Exercises",
    url: "https://sqlbolt.com/",
    bandwidthTier: "standard",
    sizeLabel: "140 KB interactive",
    sizeKb: 140,
    offlineReady: true,
    bilingualFriendly: false,
    summary:
      "Browser-based SQL join drills that run smoothly on 3G connections without heavy video streams.",
    examTags: ["Coding Placement", "Semester Exam"],
  },
  {
    id: "res-disc-mit",
    title: "MIT OCW Mathematics for Computer Science (Open Textbook PDF)",
    courseId: "discrete",
    topicId: "disc-graphs",
    type: "Open Course",
    provider: "MIT OpenCourseWare",
    url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    bandwidthTier: "standard",
    sizeLabel: "1.8 MB full PDF",
    sizeKb: 1800,
    offlineReady: true,
    bilingualFriendly: false,
    summary:
      "Download once over college Wi-Fi and study graphs, trees, and proofs completely offline.",
    examTags: ["Concept Foundation", "Semester Exam"],
  },
  {
    id: "res-disc-graph-notes",
    title: "Graph Theory & BFS/DFS Exam Pocket Guide",
    courseId: "discrete",
    topicId: "disc-graphs",
    type: "Curated Note",
    provider: "EduBridgeAI Open Notes",
    url: "https://brilliant.org/wiki/graph-theory/",
    bandwidthTier: "ultra-light",
    sizeLabel: "15 KB text",
    sizeKb: 15,
    offlineReady: true,
    bilingualFriendly: true,
    summary:
      "Clear comparison tables for adjacency matrix vs list, Euler circuits, and shortest-path examples.",
    examTags: ["Semester Exam", "Concept Foundation"],
  },
  {
    id: "res-comm-star",
    title: "Plain-English Technical Answer & Interview Explanation Pack",
    courseId: "comm",
    topicId: "comm-interview",
    type: "Practice Set",
    provider: "EduBridgeAI Bridge Track",
    url: "https://developers.google.com/tech-writing/one",
    bandwidthTier: "ultra-light",
    sizeLabel: "12 KB text",
    sizeKb: 12,
    offlineReady: true,
    bilingualFriendly: true,
    summary:
      "Templates for explaining algorithms and projects clearly in campus placements, especially for regional-medium learners.",
    examTags: ["Coding Placement", "Viva Prep"],
  },
  {
    id: "res-comm-nptel",
    title: "NPTEL Technical English for Engineers (Open Course)",
    courseId: "comm",
    topicId: "comm-writing",
    type: "Open Course",
    provider: "NPTEL / SWAYAM",
    url: "https://nptel.ac.in/courses/109106094",
    bandwidthTier: "media-heavy",
    sizeLabel: "28 MB / module",
    sizeKb: 28000,
    offlineReady: false,
    bilingualFriendly: true,
    summary:
      "Structured communication course covering academic summaries, technical clarity, and presentation confidence.",
    examTags: ["Concept Foundation", "Viva Prep"],
  },
];

export interface RecommendQuery {
  courseId?: string;
  goal?: string;
  lowBandwidth?: boolean;
  topicMasteryMap?: Record<string, number>;
}

export function getPersonalizedRecommendations(
  query: RecommendQuery
): RankedResource[] {
  const { courseId = "all", goal = "all", lowBandwidth = false, topicMasteryMap = {} } = query;

  const filtered = RESOURCE_CATALOG.filter((item) => {
    if (courseId !== "all" && item.courseId !== courseId) return false;
    if (
      goal !== "all" &&
      !item.examTags.some((tag) => tag.toLowerCase().includes(goal.toLowerCase()))
    ) {
      return false;
    }
    return true;
  });

  const ranked: RankedResource[] = filtered.map((item) => {
    const mastery = topicMasteryMap[item.topicId] ?? 60;
    const masteryGapBonus = Math.max(0, 100 - mastery); // Higher bonus when mastery is lower
    let score = 50 + Math.round(masteryGapBonus * 0.45);
    const reasons: string[] = [];

    if (mastery < 60) {
      reasons.push(`Boosts low mastery topic (${mastery}%)`);
    } else {
      reasons.push(`Reinforces core topic (${mastery}% mastery)`);
    }

    if (lowBandwidth) {
      if (item.bandwidthTier === "ultra-light") {
        score += 28;
        reasons.push(`Low-Bandwidth Priority (${item.sizeLabel})`);
      } else if (item.bandwidthTier === "standard") {
        score += 8;
        reasons.push(`Moderate payload (${item.sizeLabel})`);
      } else {
        score -= 25;
        reasons.push("Heavy media — defer until Wi-Fi");
      }
    } else if (item.offlineReady) {
      score += 6;
      reasons.push("Offline-ready");
    }

    if (item.bilingualFriendly) {
      score += 5;
    }

    return {
      ...item,
      matchScore: Math.min(99, Math.max(35, score)),
      recommendationReason: reasons.join(" • "),
    };
  });

  return ranked.sort((a, b) => b.matchScore - a.matchScore);
}
