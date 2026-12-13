import { NextRequest, NextResponse } from "next/server";
import {
  INITIAL_COURSES,
  INITIAL_STUDENT_PROFILE,
  computeOverallStats,
} from "@/lib/curriculum";

// Lightweight server-side state for demo sessions (clients also persist to localStorage)
let sessionCourses = structuredClone(INITIAL_COURSES);
let sessionProfile = structuredClone(INITIAL_STUDENT_PROFILE);

export async function GET() {
  return NextResponse.json({
    profile: sessionProfile,
    courses: sessionCourses,
    stats: computeOverallStats(sessionCourses),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      topicId?: string;
      completed?: boolean;
      masteryDelta?: number;
      preferredClarity?: "english-simple" | "bilingual-hindi";
    };

    if (body.preferredClarity) {
      sessionProfile = {
        ...sessionProfile,
        preferredClarity: body.preferredClarity,
      };
    }

    if (body.topicId) {
      sessionCourses = sessionCourses.map((course) => ({
        ...course,
        topics: course.topics.map((topic) => {
          if (topic.id !== body.topicId) return topic;
          const nextCompleted =
            typeof body.completed === "boolean" ? body.completed : !topic.completed;
          const nextMastery = Math.min(
            100,
            Math.max(
              15,
              body.masteryDelta
                ? topic.mastery + body.masteryDelta
                : nextCompleted
                ? Math.max(topic.mastery, 85)
                : Math.min(topic.mastery, 55)
            )
          );
          return {
            ...topic,
            completed: nextCompleted,
            mastery: nextMastery,
          };
        }),
      }));

      sessionProfile = {
        ...sessionProfile,
        weeklyMinutes: Math.min(
          sessionProfile.weeklyGoalMinutes + 120,
          sessionProfile.weeklyMinutes + 15
        ),
      };
    }

    return NextResponse.json({
      profile: sessionProfile,
      courses: sessionCourses,
      stats: computeOverallStats(sessionCourses),
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to update learning progress." },
      { status: 500 }
    );
  }
}
