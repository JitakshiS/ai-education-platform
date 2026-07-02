import Anthropic from "@anthropic-ai/sdk";
import { DEMO_GRADE } from "@/lib/demo-content";

export const maxDuration = 30;

const GRADE_SCHEMA = {
  type: "object",
  properties: {
    score: {
      type: "integer",
      description: "0 to 100. Calibrate honestly: 50 is a typical first attempt, 85+ is genuinely strong work.",
    },
    headline: {
      type: "string",
      description: "One encouraging, honest sentence about the attempt. No em dashes.",
    },
    strengths: {
      type: "array",
      items: { type: "string" },
      description: "Exactly 2 specific things they did well, quoting their own words back where possible.",
    },
    improvements: {
      type: "array",
      items: { type: "string" },
      description: "Exactly 2 concrete, actionable changes, each explaining why it matters.",
    },
    proTip: {
      type: "string",
      description: "One memorable technique they can reuse tomorrow at work.",
    },
  },
  required: ["score", "headline", "strengths", "improvements", "proTip"],
  additionalProperties: false,
} as const;

export async function POST(request: Request) {
  const { scenario, task, answer, level, role, industry } = await request.json();

  if (!answer || answer.trim().length < 10) {
    return Response.json(
      { error: "Give it a real attempt first, even a rough one." },
      { status: 400 },
    );
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ grade: DEMO_GRADE, demo: true });
  }

  const client = new Anthropic();

  try {
    const response = await client.messages.create({
      model: process.env.KNACK_MODEL || "claude-opus-4-8",
      max_tokens: 2000,
      output_config: {
        effort: "low",
        format: { type: "json_schema", schema: GRADE_SCHEMA },
      },
      system:
        "You are Wren, the practice coach on Knack, a learn-by-doing AI education platform. You grade a learner's attempt at a workplace exercise. Be the coach everyone wishes they had: specific, warm, honest, a little playful, never patronizing. Quote their actual words when praising or correcting. Match feedback depth to their level: beginners get fundamentals, advanced learners get pushed on nuance. Never use em dashes.",
      messages: [
        {
          role: "user",
          content: `Learner profile: ${role || "Marketer"} in ${industry || "Marketing"}, level: ${level || "curious"}.

The exercise scenario: ${scenario}

The task they were given: ${task}

Their attempt:
"""
${answer}
"""

Grade this attempt.`,
        },
      ],
    });

    if (response.stop_reason === "refusal") {
      return Response.json({ grade: DEMO_GRADE, demo: true });
    }

    const text = response.content.find((b) => b.type === "text")?.text ?? "";
    return Response.json({ grade: JSON.parse(text), demo: false });
  } catch (err) {
    console.error("Grading failed:", err);
    return Response.json({ grade: DEMO_GRADE, demo: true });
  }
}
