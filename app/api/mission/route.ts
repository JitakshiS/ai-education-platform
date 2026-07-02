import Anthropic from "@anthropic-ai/sdk";
import { findMission } from "@/lib/missions";

export const maxDuration = 30;

const EVAL_SCHEMA = {
  type: "object",
  properties: {
    objectives: {
      type: "array",
      description: "One entry per mission objective, in the same order given.",
      items: {
        type: "object",
        properties: {
          met: { type: "boolean" },
          note: {
            type: "string",
            description:
              "One short sentence: if met, point to where they did it; if not, what's still missing. No em dashes.",
          },
        },
        required: ["met", "note"],
        additionalProperties: false,
      },
    },
    coachNote: {
      type: "string",
      description:
        "Two or three sentences from the coach about how the session is going, warm and specific. No em dashes.",
    },
    clientTestimonial: {
      type: ["string", "null"],
      description:
        "ONLY when every objective is met: one or two sentences the fictional client would write about working with this person, in the client's own voice, mentioning something specific they did. Otherwise null. No em dashes.",
    },
  },
  required: ["objectives", "coachNote", "clientTestimonial"],
  additionalProperties: false,
} as const;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(request: Request) {
  const { missionId, messages } = (await request.json()) as {
    missionId: string;
    messages: ChatMessage[];
  };

  const mission = findMission(missionId);
  if (!mission) {
    return Response.json({ error: "Unknown mission" }, { status: 404 });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    const userTurns = messages.filter((m) => m.role === "user").length;
    return Response.json({
      evaluation: {
        objectives: mission.objectives.map((_, i) => ({
          met: i < userTurns,
          note:
            i < userTurns
              ? "Preview mode: marked complete after a message"
              : "Keep going, one message per objective in preview mode",
        })),
        coachNote:
          "Preview mode grades loosely. Add an ANTHROPIC_API_KEY and Wren will read your actual conversation.",
        clientTestimonial:
          userTurns >= mission.objectives.length
            ? `Quick, thoughtful, and easy to work with. ${mission.company} would hire them again tomorrow.`
            : null,
      },
      demo: true,
    });
  }

  const client = new Anthropic();

  const transcript = [
    { role: "assistant" as const, content: mission.openingMessage },
    ...messages,
  ]
    .map((m) => `${m.role === "user" ? "LEARNER" : "WORK AI"}: ${m.content}`)
    .join("\n\n");

  try {
    const response = await client.messages.create({
      model: process.env.KNACK_MODEL || "claude-opus-4-8",
      max_tokens: 1500,
      output_config: {
        effort: "low",
        format: { type: "json_schema", schema: EVAL_SCHEMA },
      },
      system:
        "You are Wren, the coach on Knack, watching a learner practice working with an AI assistant in a simulated workplace gig. You evaluate the LEARNER's messages only, against the mission objectives. Be fair but honest: an objective counts as met only when the learner genuinely did it, not when they gestured at it. Your coachNote is in your voice: warm, sharp-eyed, a little playful, never corporate. Never use em dashes.",
      messages: [
        {
          role: "user",
          content: `Mission scenario: ${mission.scenario}

The client character for the testimonial, if earned: ${mission.client} at ${mission.company}.

Objectives (evaluate in this exact order):
${mission.objectives.map((o, i) => `${i + 1}. ${o}`).join("\n")}

Transcript so far:
"""
${transcript}
"""

Evaluate each objective.`,
        },
      ],
    });

    if (response.stop_reason === "refusal") {
      return Response.json({ error: "Evaluation unavailable" }, { status: 502 });
    }

    const text = response.content.find((b) => b.type === "text")?.text ?? "";
    return Response.json({ evaluation: JSON.parse(text), demo: false });
  } catch (err) {
    console.error("Mission evaluation failed:", err);
    return Response.json({ error: "Evaluation failed" }, { status: 500 });
  }
}
