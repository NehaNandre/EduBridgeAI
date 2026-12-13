import { NextRequest, NextResponse } from "next/server";
import {
  ClarityMode,
  TutorDepth,
  generateTutorAnswer,
  getActiveTutorModeSummary,
} from "@/lib/tutorEngine";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "EduBridgeAI Study Tutor API",
    ...getActiveTutorModeSummary(),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      question?: string;
      subject?: string;
      clarityMode?: ClarityMode;
      depth?: TutorDepth;
      lowBandwidth?: boolean;
    };

    const question = body.question?.trim();
    if (!question) {
      return NextResponse.json(
        { error: "Please enter a question or topic to study." },
        { status: 400 }
      );
    }

    const result = await generateTutorAnswer({
      question,
      subject: body.subject,
      clarityMode: body.clarityMode ?? "bilingual-hindi",
      depth: body.depth ?? "exam-prep",
      lowBandwidth: Boolean(body.lowBandwidth),
    });

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Unable to process tutor request right now." },
      { status: 500 }
    );
  }
}
