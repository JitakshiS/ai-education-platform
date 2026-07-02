import Anthropic from "@anthropic-ai/sdk";
import { findMission } from "@/lib/missions";

export const maxDuration = 30;

const DEMO_REPLIES = [
  "Good direction. Here's a tightened version:\n\nSubject: The gift box is back\n\nHi friend,\n\nOur holiday gift box returns tomorrow: three small-batch roasts, a brew guide, and zero glitter. It sold out in nine days last year, so if someone on your list drinks coffee, this is the easy win.\n\nGrab yours at the roastery or online.\n\nThe Driftwood crew\n\nWant me to adjust the tone or length?",
  "That feedback helps. I've cut the cliches, matched the voice you described, and kept it under 100 words. Here's the revision, ready for another pass or your approval.",
  "Understood, marking this version as final. Nice working with you on it!",
];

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
    const turn = Math.min(
      Math.floor((messages?.length ?? 0) / 2),
      DEMO_REPLIES.length - 1,
    );
    return Response.json({ reply: DEMO_REPLIES[turn], demo: true });
  }

  const client = new Anthropic();

  try {
    const response = await client.messages.create({
      model: process.env.KNACK_MODEL || "claude-opus-4-8",
      max_tokens: 1000,
      output_config: { effort: "low" },
      system: `${mission.aiRole}

For context, the conversation opened with this message from you, already shown to the user:
"""
${mission.openingMessage}
"""

Never use em dashes in your replies.`,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });

    if (response.stop_reason === "refusal") {
      return Response.json({
        reply:
          "Let's keep this focused on the campaign. What would you like me to change?",
        demo: false,
      });
    }

    const text = response.content.find((b) => b.type === "text")?.text ?? "";
    return Response.json({ reply: text, demo: false });
  } catch (err) {
    console.error("Chat failed:", err);
    return Response.json({ reply: DEMO_REPLIES[0], demo: true });
  }
}
