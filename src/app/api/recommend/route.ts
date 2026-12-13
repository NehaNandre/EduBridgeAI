import { NextRequest, NextResponse } from "next/server";
import { INITIAL_COURSES } from "@/lib/curriculum";
import { getPersonalizedRecommendations } from "@/lib/recommender";

function buildDefaultMasteryMap(): Record<string, number> {
  const map: Record<string, number> = {};
  for (const course of INITIAL_COURSES) {
    for (const topic of course.topics) {
      map[topic.id] = topic.mastery;
    }
  }
  return map;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const courseId = searchParams.get("courseId") || "all";
  const goal = searchParams.get("goal") || "all";
  const lowBandwidth = searchParams.get("lowBandwidth") === "true";

  const recommendations = getPersonalizedRecommendations({
    courseId,
    goal,
    lowBandwidth,
    topicMasteryMap: buildDefaultMasteryMap(),
  });

  return NextResponse.json({
    count: recommendations.length,
    lowBandwidth,
    recommendations,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      courseId?: string;
      goal?: string;
      lowBandwidth?: boolean;
      topicMasteryMap?: Record<string, number>;
    };

    const recommendations = getPersonalizedRecommendations({
      courseId: body.courseId ?? "all",
      goal: body.goal ?? "all",
      lowBandwidth: Boolean(body.lowBandwidth),
      topicMasteryMap: body.topicMasteryMap ?? buildDefaultMasteryMap(),
    });

    return NextResponse.json({
      count: recommendations.length,
      lowBandwidth: Boolean(body.lowBandwidth),
      recommendations,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to compute recommendations." },
      { status: 500 }
    );
  }
}
