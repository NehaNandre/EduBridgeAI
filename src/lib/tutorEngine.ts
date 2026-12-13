export type ClarityMode = "english-simple" | "bilingual-hindi";
export type TutorDepth = "concept" | "hints" | "exam-prep";

export interface TutorRequest {
  question: string;
  subject?: string;
  clarityMode?: ClarityMode;
  depth?: TutorDepth;
  lowBandwidth?: boolean;
}

export interface TutorResponsePayload {
  title: string;
  mode: "gemini-live" | "openai-live" | "offline-fallback";
  providerLabel: string;
  payloadBytes: number;
  conceptBreakdown: string;
  everydayAnalogy: string;
  stepByStepHints: string[];
  examExample: {
    prompt: string;
    solution: string;
    keyMarksTip: string;
  };
  bilingualGlossary: Array<{ term: string; meaning: string }>;
  followUpQuestion: string;
}

interface KnowledgeEntry {
  keywords: string[];
  title: string;
  conceptBreakdown: string;
  everydayAnalogy: string;
  stepByStepHints: string[];
  examExample: {
    prompt: string;
    solution: string;
    keyMarksTip: string;
  };
  bilingualGlossary: Array<{ term: string; meaning: string }>;
  followUpQuestion: string;
}

const OFFLINE_KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    keywords: ["recursion", "base case", "call stack", "factorial", "fibonacci", "recursive"],
    title: "Recursion & Call Stack",
    conceptBreakdown:
      "Recursion is a problem-solving technique where a function calls itself on a smaller version of the same problem until it reaches a stopping condition called the Base Case. Without a base case, the function repeats forever and causes a Stack Overflow error.",
    everydayAnalogy:
      "Imagine standing in a college library queue and asking the person ahead: 'What number am I?' They don't know, so they ask the person in front of them, until the very first person says 'I am #1' (Base Case). Then each person adds 1 on the way back.",
    stepByStepHints: [
      "Step 1 — Identify the smallest input whose answer you already know (Base Case, e.g., factorial(0) = 1).",
      "Step 2 — Express the answer for n using the answer for (n - 1) (Recursive Case: n * factorial(n - 1)).",
      "Step 3 — Trace the Call Stack downward until the base case returns, then multiply values on the way back up.",
    ],
    examExample: {
      prompt: "University Exam (5 Marks): Trace factorial(4) using recursion and state its time & space complexity.",
      solution:
        "factorial(4) -> 4 * factorial(3) -> 4 * (3 * factorial(2)) -> 4 * 3 * 2 * factorial(1) -> Base case returns 1 -> Result = 24. Time Complexity: O(n) because n calls occur. Space Complexity: O(n) due to n stack frames in memory.",
      keyMarksTip: "Always draw the 4-box Call Stack diagram and explicitly label 'Base Case' for full 5/5 marks.",
    },
    bilingualGlossary: [
      { term: "Base Case (आधार स्थिति)", meaning: "Condition that stops further self-calls." },
      { term: "Call Stack (कॉल स्टैक)", meaning: "Temporary memory holding paused function calls." },
      { term: "Stack Overflow", meaning: "Crash when too many nested calls fill memory." },
    ],
    followUpQuestion: "Try tracing sumOfDigits(245) — what should the base case return when n == 0?",
  },
  {
    keywords: ["normal", "1nf", "2nf", "3nf", "bcnf", "dbms", "functional dependency", "anomaly"],
    title: "Database Normalization (1NF to BCNF)",
    conceptBreakdown:
      "Normalization organizes database tables to remove duplicate data and prevent Insert, Update, and Delete anomalies. Each Normal Form (1NF -> 2NF -> 3NF -> BCNF) applies a stricter rule on how non-key columns depend on the Primary Key.",
    everydayAnalogy:
      "Suppose a college register repeats the Hostel Warden's phone number next to all 400 students in Hostel A. If the warden changes numbers, you must edit 400 rows (Update Anomaly). Splitting into a Students table and a Hostels table fixes this in one edit.",
    stepByStepHints: [
      "Step 1 (1NF) — Ensure every cell holds a single atomic value (no comma-separated phone numbers).",
      "Step 2 (2NF) — Remove Partial Dependency: every non-key attribute must depend on the WHOLE composite primary key, not part of it.",
      "Step 3 (3NF & BCNF) — Remove Transitive Dependency (A -> B -> C): non-key columns must depend ONLY on a super key.",
    ],
    examExample: {
      prompt: "University Exam (6 Marks): Given R(StudentID, CourseID, StudentName, CourseFee) with key (StudentID, CourseID), bring R to 2NF.",
      solution:
        "StudentName depends only on StudentID, and CourseFee depends only on CourseID (partial dependencies). Decompose into 3 tables: Students(StudentID, StudentName), Courses(CourseID, CourseFee), and Enrollments(StudentID, CourseID). Now every table is in 2NF/3NF.",
      keyMarksTip: "Write 'Partial Dependency' and underline the Primary Key in every decomposed table.",
    },
    bilingualGlossary: [
      { term: "Redundancy (दोहराव)", meaning: "Unnecessary repetition of the same data." },
      { term: "Partial Dependency (आंशिक निर्भरता)", meaning: "Attribute depends on only part of a composite key." },
      { term: "Decomposition (विभाजन)", meaning: "Splitting one wide table into smaller lossless tables." },
    ],
    followUpQuestion: "If a table has StudentID -> HostelName and HostelName -> WardenPhone, which Normal Form does it violate?",
  },
  {
    keywords: ["big o", "complexity", "time", "space", "o(n)", "o(log n)", "binary search", "asymptotic"],
    title: "Time & Space Complexity (Big-O) and Binary Search",
    conceptBreakdown:
      "Big-O notation describes the worst-case growth rate of an algorithm's operations as input size n grows very large. It ignores hardware speed and constant multipliers so we can fairly compare algorithms across any laptop or phone.",
    everydayAnalogy:
      "Finding a roll number in an unsorted attendance sheet takes O(n) time (check one by one). Finding a word in a sorted dictionary by opening the middle page each time takes O(log n) — even 1,000,000 entries take at most 20 steps!",
    stepByStepHints: [
      "Step 1 — Count loops: one loop over n elements is O(n); nested loops over n elements are O(n^2).",
      "Step 2 — Halving input each step (like Binary Search) gives O(log2 n).",
      "Step 3 — Drop lower-order terms and constants (3n^2 + 10n + 5 simplifies to O(n^2)).",
    ],
    examExample: {
      prompt: "Placement & Exam Question: Why is Binary Search O(log n) and when does it fail?",
      solution:
        "Each comparison eliminates half of the remaining search interval: n -> n/2 -> n/4 -> ... -> 1 after k steps where n/(2^k) = 1, so k = log2(n). It FAILS if the array is unsorted or if random indexing (like a singly linked list) is unavailable.",
      keyMarksTip: "Mention the prerequisite ('sorted array with O(1) index access') to stand out in interviews.",
    },
    bilingualGlossary: [
      { term: "Worst-Case (सबसे खराब स्थिति)", meaning: "Maximum steps needed for the hardest input." },
      { term: "Logarithmic O(log n)", meaning: "Problem size shrinks by half at every step." },
      { term: "Auxiliary Space (अतिरिक्त मेमोरी)", meaning: "Extra memory used beyond the input array." },
    ],
    followUpQuestion: "What is the time complexity of running Binary Search once for each of n students?",
  },
  {
    keywords: ["bfs", "dfs", "tree", "graph", "traversal", "queue", "stack", "shortest"],
    title: "Graph & Tree Traversals (BFS vs DFS)",
    conceptBreakdown:
      "Breadth-First Search (BFS) explores neighbors level-by-level using a Queue, making it ideal for finding the shortest path in unweighted graphs. Depth-First Search (DFS) explores as far down one branch as possible using a Stack (or Recursion) before backtracking.",
    everydayAnalogy:
      "BFS is like ripples spreading outward when a stone drops in a pond — everything 1 step away is visited before anything 2 steps away. DFS is like exploring a maze by taking every left turn until you hit a wall, then stepping back.",
    stepByStepHints: [
      "Step 1 — Keep a 'visited' boolean array so cycles in a graph never cause an infinite loop.",
      "Step 2 — For BFS: push start node into a Queue, pop front, visit unvisited neighbors, push them.",
      "Step 3 — For DFS: call dfs(neighbor) recursively (or use an explicit Stack) for each unvisited neighbor.",
    ],
    examExample: {
      prompt: "Compare BFS and DFS in a table (Data Structure, Complexity, Best Use Case).",
      solution:
        "BFS uses Queue (FIFO), Time O(V+E), Space O(V), finds shortest unweighted path. DFS uses Stack/Recursion (LIFO), Time O(V+E), Space O(H) for tree height H, ideal for cycle detection and topological sorting.",
      keyMarksTip: "Always state O(V + E) for adjacency list representation, not just O(n).",
    },
    bilingualGlossary: [
      { term: "Vertex / Node (शीर्ष)", meaning: "An entity or point in a graph/tree." },
      { term: "Edge (किनारा)", meaning: "A connection between two vertices." },
      { term: "Backtracking (पीछे हटना)", meaning: "Returning to a previous decision point after a dead end." },
    ],
    followUpQuestion: "Which traversal (BFS or DFS) guarantees the minimum number of bus stops between two college towns?",
  },
  {
    keywords: ["acid", "transaction", "sql", "join", "isolation", "durability", "atomicity"],
    title: "SQL Joins & ACID Transactions",
    conceptBreakdown:
      "A database Transaction is a single logical unit of work (like transferring ₹500 fees from a student's bank account to the college account). ACID guarantees (Atomicity, Consistency, Isolation, Durability) ensure partial failures never corrupt balances.",
    everydayAnalogy:
      "Think of a UPI payment: either money leaves your account AND reaches the college (Commit), or if power/network drops mid-way, your balance stays untouched (Rollback). Half-completed transfers are never allowed.",
    stepByStepHints: [
      "Step 1 (Atomicity) — 'All or Nothing': failed steps trigger a ROLLBACK.",
      "Step 2 (Consistency & Isolation) — Constraints stay valid and concurrent users don't read dirty half-finished edits.",
      "Step 3 (Durability) — Once COMMIT succeeds, Write-Ahead Logs preserve changes even after a power cut.",
    ],
    examExample: {
      prompt: "Write an INNER JOIN query to list student names alongside their enrolled course titles.",
      solution:
        "SELECT s.name, c.title FROM Students s INNER JOIN Enrollments e ON s.student_id = e.student_id INNER JOIN Courses c ON e.course_id = c.course_id;",
      keyMarksTip: "Explain why INNER JOIN drops unmatched rows while LEFT JOIN keeps all students even with zero enrollments.",
    },
    bilingualGlossary: [
      { term: "Atomicity (परमाणुता / संपूर्णता)", meaning: "Transaction succeeds completely or cancels completely." },
      { term: "Rollback (वापसी)", meaning: "Undoing partial changes when an error occurs." },
      { term: "Foreign Key (बाहरी कुंजी)", meaning: "Column linking a child row to a parent table's primary key." },
    ],
    followUpQuestion: "If two students book the last hostel room at the exact same second, which ACID property prevents double booking?",
  },
  {
    keywords: ["english", "interview", "writing", "resume", "communication", "exam answer", "viva"],
    title: "Technical English & Placement Communication",
    conceptBreakdown:
      "Clear technical English does NOT require fancy vocabulary. Examiners and interviewers reward structured, short sentences: Definition -> Purpose -> Concrete Example -> Complexity/Result.",
    everydayAnalogy:
      "Think of answering an exam or interview question like giving directions to a new classmate: first state the destination (main idea), then give 3 numbered landmarks (steps), rather than one long confusing paragraph.",
    stepByStepHints: [
      "Step 1 — Start with a 1-line plain definition ('A Hash Table maps keys to values in O(1) average time').",
      "Step 2 — Give a 2-line real-world or code example before discussing edge cases.",
      "Step 3 — In coding interviews, explain Brute Force in 20 seconds, then optimize clearly.",
    ],
    examExample: {
      prompt: "How to answer 'Tell me about your capstone project EduBridgeAI' in a campus interview?",
      solution:
        "Situation/Problem: Many rural & tier-3 college students face low-bandwidth networks and dense English textbooks. Action: I built EduBridgeAI with Next.js, a dual-mode AI tutor (Live LLM + deterministic offline fallback), and bandwidth-aware resource ranking. Result: Every core study workflow loads cleanly under 50 KB in Low-Bandwidth Mode.",
      keyMarksTip: "Keep each spoken sentence under 18 words and pause briefly after stating the technical stack.",
    },
    bilingualGlossary: [
      { term: "STAR Method", meaning: "Situation, Task, Action, Result — clear story structure." },
      { term: "Dry Run (हाथ से ट्रेस करना)", meaning: "Walking through code line-by-line on sample input." },
      { term: "Edge Case (सीमांत स्थिति)", meaning: "Unusual input like empty array, 0, or null." },
    ],
    followUpQuestion: "Rewrite this sentence in plain English: 'The utilization of recursive paradigms facilitates hierarchical traversal.'",
  },
];

function buildFallbackResponse(req: TutorRequest): TutorResponsePayload {
  const q = req.question.toLowerCase();
  const subjectText = (req.subject || "").toLowerCase();
  const combined = `${q} ${subjectText}`;

  let bestMatch: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of OFFLINE_KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (combined.includes(kw)) {
        score += kw.length > 4 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  const chosen: KnowledgeEntry = bestMatch ?? {
    keywords: [],
    title: `Guided Study Breakdown: ${req.question.slice(0, 56)}${req.question.length > 56 ? "..." : ""}`,
    conceptBreakdown:
      "Here is a structured study framework tailored for your topic. First, anchor the core definition in one plain English sentence, identify what inputs and outputs are involved, and connect it to one everyday campus example before memorizing formulas.",
    everydayAnalogy:
      "Treat every new engineering or math concept like a lab experiment: ask (1) What problem existed before this idea? (2) What rule does it follow? (3) Where could it break on edge cases?",
    stepByStepHints: [
      "Step 1 — Write a 1-sentence definition in your own words (avoid copying textbook jargon).",
      "Step 2 — Work through one tiny numerical or code example by hand on paper.",
      "Step 3 — Check 2 edge cases (empty input, zero, boundary limit, or failure case) for exam readiness.",
    ],
    examExample: {
      prompt: `Exam Prep Template for "${req.question.slice(0, 70)}"`,
      solution:
        "Structure a 5-mark answer as: (a) Definition [1 mark], (b) Labeled Diagram or Pseudocode [2 marks], (c) Step-by-step Worked Example [1.5 marks], (d) Real-world Application / Complexity [0.5 mark].",
      keyMarksTip: "Examiners scan headings and diagrams first — use clear bullet points instead of dense walls of text.",
    },
    bilingualGlossary: [
      { term: "Core Principle (मूल सिद्धांत)", meaning: "The fundamental rule behind the concept." },
      { term: "Worked Example (हल किया गया उदाहरण)", meaning: "Step-by-step demonstration using concrete numbers." },
    ],
    followUpQuestion: "Which specific sub-step feels unclear right now — the definition, the formula, or the exam example?",
  };

  const clarityMode = req.clarityMode ?? "bilingual-hindi";
  const glossary =
    clarityMode === "english-simple"
      ? chosen.bilingualGlossary.map((g) => ({
          term: g.term.replace(/\s*\([^)]*\)/g, ""),
          meaning: g.meaning,
        }))
      : chosen.bilingualGlossary;

  const payload: Omit<TutorResponsePayload, "payloadBytes"> = {
    title: chosen.title,
    mode: "offline-fallback",
    providerLabel: "Deterministic Offline/Demo Engine (No API Key Required)",
    conceptBreakdown: chosen.conceptBreakdown,
    everydayAnalogy: chosen.everydayAnalogy,
    stepByStepHints:
      req.depth === "concept"
        ? chosen.stepByStepHints.slice(0, 2)
        : chosen.stepByStepHints,
    examExample: chosen.examExample,
    bilingualGlossary: glossary,
    followUpQuestion: chosen.followUpQuestion,
  };

  const byteSize = Buffer.byteLength(JSON.stringify(payload), "utf8");
  return { ...payload, payloadBytes: byteSize };
}

async function tryGeminiLive(req: TutorRequest): Promise<TutorResponsePayload | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
  const systemInstruction = `You are EduBridgeAI, an inclusive AI Study Tutor helping urban and rural college students master technical concepts (SDG 4: Quality Education).
Explain clearly in plain, encouraging English. ${
    req.clarityMode === "bilingual-hindi"
      ? "Include brief Hindi conceptual glosses in parentheses for key technical terms."
      : "Keep terms in simple English-first phrasing."
  }
Respond ONLY with valid JSON matching this exact shape:
{
  "title": "short topic title",
  "conceptBreakdown": "2-3 crisp sentences",
  "everydayAnalogy": "1 relatable college/daily-life analogy",
  "stepByStepHints": ["Step 1 ...", "Step 2 ...", "Step 3 ..."],
  "examExample": {
    "prompt": "realistic university exam or placement question",
    "solution": "concise worked answer",
    "keyMarksTip": "1 practical scoring tip"
  },
  "bilingualGlossary": [{"term": "Term", "meaning": "simple meaning"}],
  "followUpQuestion": "1 short active-recall check question"
}`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `${systemInstruction}\n\nSubject: ${req.subject || "General College Studies"}\nDepth: ${req.depth || "exam-prep"}\nStudent Question: ${req.question}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.4,
          responseMimeType: "application/json",
        },
      }),
      signal: AbortSignal.timeout(12000),
    }
  );

  if (!response.ok) return null;
  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) return null;

  const parsed = JSON.parse(rawText) as Omit<
    TutorResponsePayload,
    "mode" | "providerLabel" | "payloadBytes"
  >;
  const payload: Omit<TutorResponsePayload, "payloadBytes"> = {
    ...parsed,
    mode: "gemini-live",
    providerLabel: `Google Gemini Live (${model})`,
  };
  return {
    ...payload,
    payloadBytes: Buffer.byteLength(JSON.stringify(payload), "utf8"),
  };
}

async function tryOpenAILive(req: TutorRequest): Promise<TutorResponsePayload | null> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return null;

  const model = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are EduBridgeAI, an inclusive AI Study Tutor for urban and rural college students. Return strict JSON with keys: title, conceptBreakdown, everydayAnalogy, stepByStepHints (string[]), examExample ({prompt, solution, keyMarksTip}), bilingualGlossary ([{term, meaning}]), followUpQuestion.",
        },
        {
          role: "user",
          content: `Subject: ${req.subject || "College STEM"}\nClarity: ${req.clarityMode || "bilingual-hindi"}\nDepth: ${req.depth || "exam-prep"}\nQuestion: ${req.question}`,
        },
      ],
    }),
    signal: AbortSignal.timeout(12000),
  });

  if (!response.ok) return null;
  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const rawText = data.choices?.[0]?.message?.content;
  if (!rawText) return null;

  const parsed = JSON.parse(rawText) as Omit<
    TutorResponsePayload,
    "mode" | "providerLabel" | "payloadBytes"
  >;
  const payload: Omit<TutorResponsePayload, "payloadBytes"> = {
    ...parsed,
    mode: "openai-live",
    providerLabel: `OpenAI Live (${model})`,
  };
  return {
    ...payload,
    payloadBytes: Buffer.byteLength(JSON.stringify(payload), "utf8"),
  };
}

export async function generateTutorAnswer(
  req: TutorRequest
): Promise<TutorResponsePayload> {
  const providerPref = (process.env.LLM_PROVIDER || "auto").toLowerCase();

  if (providerPref !== "offline") {
    try {
      if (providerPref === "gemini" || providerPref === "auto") {
        const geminiResult = await tryGeminiLive(req);
        if (geminiResult) return geminiResult;
      }
      if (providerPref === "openai" || providerPref === "auto") {
        const openaiResult = await tryOpenAILive(req);
        if (openaiResult) return openaiResult;
      }
    } catch {
      // Gracefully fall back to deterministic local engine
    }
  }

  return buildFallbackResponse(req);
}

export function getActiveTutorModeSummary() {
  const provider = (process.env.LLM_PROVIDER || "auto").toLowerCase();
  if (provider !== "offline" && process.env.GEMINI_API_KEY?.trim()) {
    return {
      mode: "gemini-live",
      label: `Live LLM Ready (${process.env.GEMINI_MODEL || "gemini-2.5-flash"})`,
      hasApiKey: true,
    };
  }
  if (provider !== "offline" && process.env.OPENAI_API_KEY?.trim()) {
    return {
      mode: "openai-live",
      label: `Live LLM Ready (${process.env.OPENAI_MODEL || "gpt-4o-mini"})`,
      hasApiKey: true,
    };
  }
  return {
    mode: "offline-fallback",
    label: "Offline/Demo Fallback Active (Zero-Key Mode)",
    hasApiKey: false,
  };
}
