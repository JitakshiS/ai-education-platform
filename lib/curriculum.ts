import type { Unit } from "./types";

export const MARKETING_TRACK: Unit[] = [
  {
    id: "foundations",
    title: "Get your bearings",
    tagline: "What AI actually is, minus the hype",
    lessons: [
      {
        id: "what-ai-can-do",
        title: "What AI can and can't do for marketers",
        blurb: "A working mental model you can explain to your boss",
        minutes: 6,
        xp: 40,
        color: "peach",
      },
      {
        id: "talking-to-ai",
        title: "Talking to AI so it actually listens",
        blurb: "Context, role, and format: the three levers that matter",
        minutes: 8,
        xp: 50,
        color: "lavender",
      },
      {
        id: "spotting-slop",
        title: "Spotting AI slop before your audience does",
        blurb: "Train your eye for generic output and how to fix it",
        minutes: 7,
        xp: 50,
        color: "sky",
      },
    ],
  },
  {
    id: "daily-work",
    title: "Put it to work",
    tagline: "Your everyday tasks, upgraded",
    lessons: [
      {
        id: "campaign-copy",
        title: "Campaign copy that sounds like your brand",
        blurb: "Voice guides, examples, and iteration loops",
        minutes: 9,
        xp: 60,
        color: "lime",
      },
      {
        id: "audience-research",
        title: "Audience research in an afternoon",
        blurb: "Personas, objections, and message testing with AI",
        minutes: 8,
        xp: 60,
        color: "rose",
      },
      {
        id: "content-engine",
        title: "One idea, ten assets",
        blurb: "Turn a single campaign idea into a full content set",
        minutes: 10,
        xp: 70,
        color: "peach",
      },
    ],
  },
  {
    id: "level-up",
    title: "Pull ahead",
    tagline: "The skills most marketers skip",
    lessons: [
      {
        id: "data-storytelling",
        title: "Make campaign data tell a story",
        blurb: "From messy spreadsheet to a narrative your team acts on",
        minutes: 9,
        xp: 70,
        color: "lavender",
      },
      {
        id: "workflows",
        title: "Build your first AI workflow",
        blurb: "Chain steps together so the boring parts run themselves",
        minutes: 11,
        xp: 80,
        color: "sky",
      },
      {
        id: "ai-judgment",
        title: "Judgment calls: when to trust, when to check",
        blurb: "Hallucinations, bias, and brand risk without the panic",
        minutes: 8,
        xp: 80,
        color: "lime",
      },
    ],
  },
];

export function findLesson(lessonId: string) {
  for (const unit of MARKETING_TRACK) {
    const lesson = unit.lessons.find((l) => l.id === lessonId);
    if (lesson) return { unit, lesson };
  }
  return null;
}

export function allLessonIds(): string[] {
  return MARKETING_TRACK.flatMap((u) => u.lessons.map((l) => l.id));
}

export const LEVEL_LABELS: Record<string, string> = {
  curious: "AI Curious",
  comfortable: "AI Comfortable",
  confident: "AI Confident",
};
