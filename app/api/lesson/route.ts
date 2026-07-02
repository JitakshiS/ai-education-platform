import Anthropic from "@anthropic-ai/sdk";
import { findLesson, LEVEL_LABELS } from "@/lib/curriculum";
import { DEMO_LESSON } from "@/lib/demo-content";

export const maxDuration = 60;

const LESSON_SCHEMA = {
  type: "object",
  properties: {
    title: { type: "string" },
    hook: {
      type: "string",
      description:
        "Two or three sentences that make the learner feel seen. Name a real frustration or moment from their working life. No hype.",
    },
    sections: {
      type: "array",
      items: {
        type: "object",
        properties: {
          heading: { type: "string" },
          body: {
            type: "string",
            description:
              "Three to five sentences of teaching. Concrete, conversational, zero filler.",
          },
          example: {
            type: "string",
            description:
              "A specific worked example from the learner's industry and role. Show real prompt text or real output where relevant.",
          },
        },
        required: ["heading", "body", "example"],
        additionalProperties: false,
      },
    },
    quiz: {
      type: "array",
      items: {
        type: "object",
        properties: {
          question: { type: "string" },
          options: { type: "array", items: { type: "string" } },
          correctIndex: { type: "integer" },
          explanation: { type: "string" },
        },
        required: ["question", "options", "correctIndex", "explanation"],
        additionalProperties: false,
      },
    },
    practice: {
      type: "object",
      properties: {
        scenario: {
          type: "string",
          description:
            "A vivid, specific workplace scenario with a named fictional company, written for this learner's role.",
        },
        task: { type: "string" },
        hints: { type: "array", items: { type: "string" } },
      },
      required: ["scenario", "task", "hints"],
      additionalProperties: false,
    },
  },
  required: ["title", "hook", "sections", "quiz", "practice"],
  additionalProperties: false,
} as const;

export async function POST(request: Request) {
  const { lessonId, level, role, industry, name } = await request.json();

  const found = findLesson(lessonId);
  if (!found) {
    return Response.json({ error: "Unknown lesson" }, { status: 404 });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ lesson: DEMO_LESSON, demo: true });
  }

  const client = new Anthropic();
  const { unit, lesson } = found;

  try {
    const response = await client.messages.create({
      model: process.env.KNACK_MODEL || "claude-opus-4-8",
      max_tokens: 8000,
      output_config: {
        effort: "medium",
        format: { type: "json_schema", schema: LESSON_SCHEMA },
      },
      system: `You write lessons for Knack, a playful learn-by-doing platform that teaches working professionals how to use AI in their actual jobs. Your reader is a real person at work, not a student. Voice: warm, direct, a little wry, zero corporate filler, no hype words like "unlock", "elevate", "game-changing", "supercharge". Never use em dashes. Write at the reader's stated experience level: for beginners, assume no prior AI use and explain terms in plain language; for intermediate, skip basics and focus on technique; for advanced, focus on judgment, edge cases, and workflow design. Every example must be specific to the reader's industry and role, with realistic details, never generic placeholders. The lesson should take about ${lesson.minutes} minutes to read. Produce exactly 3 sections and exactly 3 quiz questions with 4 options each.`,
      messages: [
        {
          role: "user",
          content: `Create the lesson "${lesson.title}" (${lesson.blurb}) from the unit "${unit.title}" for this learner:
${lesson.brief ? `\nContent brief, cover this ground accurately:\n${lesson.brief}\n` : ""}
- Name: ${name || "the learner"}
- Industry: ${industry || "Marketing"}
- Role: ${role || "Marketer"}
- AI experience level: ${LEVEL_LABELS[level] || "AI Curious"} (${level || "curious"})

The practice exercise must ask them to DO something themselves (usually writing a prompt or making a judgment call), never just to reflect.`,
        },
      ],
    });

    if (response.stop_reason === "refusal") {
      return Response.json({ lesson: DEMO_LESSON, demo: true });
    }

    const text = response.content.find((b) => b.type === "text")?.text ?? "";
    return Response.json({ lesson: JSON.parse(text), demo: false });
  } catch (err) {
    console.error("Lesson generation failed:", err);
    return Response.json({ lesson: DEMO_LESSON, demo: true });
  }
}
