export interface TopicItem {
  id: string;
  title: string;
  bilingualTerm: string;
  mastery: number; // 0-100
  completed: boolean;
  estimatedTextKb: number;
  estimatedVideoMb: number;
  summary: string;
}

export interface CourseTrack {
  id: string;
  code: string;
  title: string;
  semester: string;
  instructorNote: string;
  topics: TopicItem[];
}

export interface StudentProfile {
  name: string;
  collegeType: "Rural / Tier-3 College" | "Urban / Metro College";
  streakDays: number;
  weeklyMinutes: number;
  weeklyGoalMinutes: number;
  savedDataMb: number;
  preferredClarity: "english-simple" | "bilingual-hindi";
}

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  name: "Neha Nandre",
  collegeType: "Rural / Tier-3 College",
  streakDays: 9,
  weeklyMinutes: 215,
  weeklyGoalMinutes: 300,
  savedDataMb: 68.4,
  preferredClarity: "bilingual-hindi",
};

export const INITIAL_COURSES: CourseTrack[] = [
  {
    id: "dsa",
    code: "CS201",
    title: "Data Structures & Algorithms",
    semester: "Sem III • Core Engineering",
    instructorNote: "High-weightage for university exams and campus placements.",
    topics: [
      {
        id: "dsa-complexity",
        title: "Time & Space Complexity (Big-O)",
        bilingualTerm: "समय और स्थान जटिलता (Time & Space Complexity)",
        mastery: 85,
        completed: true,
        estimatedTextKb: 14,
        estimatedVideoMb: 24,
        summary: "Measure how algorithm runtime and memory grow as input size n increases.",
      },
      {
        id: "dsa-recursion",
        title: "Recursion & Call Stack",
        bilingualTerm: "पुनरावृत्ति (Recursion — खुद को कॉल करने वाला फ़ंक्शन)",
        mastery: 52,
        completed: false,
        estimatedTextKb: 18,
        estimatedVideoMb: 32,
        summary: "Break a large problem into a base case and a smaller self-similar subproblem.",
      },
      {
        id: "dsa-trees",
        title: "Binary Trees & BFS / DFS",
        bilingualTerm: "बाइनरी ट्री और ट्रैवर्सल (Tree Traversal)",
        mastery: 38,
        completed: false,
        estimatedTextKb: 22,
        estimatedVideoMb: 40,
        summary: "Explore hierarchical data level-by-level (BFS) or branch-by-branch (DFS).",
      },
    ],
  },
  {
    id: "dbms",
    code: "CS302",
    title: "Database Management Systems",
    semester: "Sem IV • Core Engineering",
    instructorNote: "Essential for backend projects and viva-voce examinations.",
    topics: [
      {
        id: "dbms-sql",
        title: "SQL Joins & Subqueries",
        bilingualTerm: "एसक्यूएल जॉइन (Tables को जोड़ना)",
        mastery: 78,
        completed: true,
        estimatedTextKb: 16,
        estimatedVideoMb: 22,
        summary: "Combine rows across normalized relational tables using keys.",
      },
      {
        id: "dbms-norm",
        title: "Normalization (1NF, 2NF, 3NF, BCNF)",
        bilingualTerm: "नॉर्मलाइज़ेशन (डेटा दोहराव कम करना)",
        mastery: 44,
        completed: false,
        estimatedTextKb: 20,
        estimatedVideoMb: 35,
        summary: "Eliminate update anomalies and redundant data using functional dependencies.",
      },
      {
        id: "dbms-acid",
        title: "Transactions & ACID Properties",
        bilingualTerm: "एसिड गुण (सुरक्षित डेटा लेनदेन)",
        mastery: 65,
        completed: false,
        estimatedTextKb: 15,
        estimatedVideoMb: 28,
        summary: "Ensure database reliability through Atomicity, Consistency, Isolation, Durability.",
      },
    ],
  },
  {
    id: "discrete",
    code: "MA204",
    title: "Discrete Mathematics & Logic",
    semester: "Sem III • Foundation",
    instructorNote: "Builds proof clarity for theoretical CS and GATE prep.",
    topics: [
      {
        id: "disc-logic",
        title: "Propositional Logic & Truth Tables",
        bilingualTerm: "तर्कशास्त्र (Propositional Logic)",
        mastery: 90,
        completed: true,
        estimatedTextKb: 12,
        estimatedVideoMb: 19,
        summary: "Evaluate compound statements using AND, OR, IMPLIES, and equivalence laws.",
      },
      {
        id: "disc-graphs",
        title: "Graph Theory & Shortest Paths",
        bilingualTerm: "ग्राफ़ सिद्धांत (Nodes और Edges का नेटवर्क)",
        mastery: 48,
        completed: false,
        estimatedTextKb: 19,
        estimatedVideoMb: 31,
        summary: "Model networks with vertices and edges; compute Euler paths and Dijkstra routes.",
      },
    ],
  },
  {
    id: "comm",
    code: "HS105",
    title: "Technical English & Career Readiness",
    semester: "All Semesters • Bridge Track",
    instructorNote: "Supports regional-medium graduates transitioning to English-first interviews.",
    topics: [
      {
        id: "comm-writing",
        title: "Structured Exam Answers & Technical Summaries",
        bilingualTerm: "स्पष्ट तकनीकी लेखन (Clear Technical Writing)",
        mastery: 72,
        completed: true,
        estimatedTextKb: 11,
        estimatedVideoMb: 15,
        summary: "Write crisp 5-mark and 10-mark exam answers with diagrams and key definitions.",
      },
      {
        id: "comm-interview",
        title: "Explaining Code Clearly in Interviews",
        bilingualTerm: "इंटरव्यू में कोड समझाना (STAR & Dry-Run)",
        mastery: 55,
        completed: false,
        estimatedTextKb: 13,
        estimatedVideoMb: 20,
        summary: "Walk interviewers through brute-force first, then optimized complexity step-by-step.",
      },
    ],
  },
];

export function computeOverallStats(courses: CourseTrack[]) {
  const allTopics = courses.flatMap((c) => c.topics);
  const totalTopics = allTopics.length;
  const completedTopics = allTopics.filter((t) => t.completed).length;
  const averageMastery = Math.round(
    allTopics.reduce((sum, t) => sum + t.mastery, 0) / Math.max(totalTopics, 1)
  );
  const weakTopics = [...allTopics]
    .filter((t) => t.mastery < 65)
    .sort((a, b) => a.mastery - b.mastery);

  return {
    totalTopics,
    completedTopics,
    averageMastery,
    weakTopics,
  };
}
