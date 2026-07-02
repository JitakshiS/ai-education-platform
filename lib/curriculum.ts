import type { Unit } from "./types";

export const COACH_NAME = "Wren";

export const SEASON = {
  label: "Season 1",
  title: "The Marketing Gigs",
  premise:
    "You're the person companies call when their AI use is a mess. Every chapter sharpens your craft. Every Studio gig builds your reputation.",
};

export const MARKETING_TRACK: Unit[] = [
  {
    id: "foundations",
    title: "Get your bearings",
    tagline: "What AI actually is, minus the hype",
    story:
      "Chapter 1 ✳ Every fixer starts somewhere. Before the clients come knocking, you need a working map of what this technology can and cannot do.",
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
    story:
      "Chapter 2 ✳ Theory is cheap. This is where your daily grind starts moving faster, and where people around you start asking how you did that.",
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
    story:
      "Chapter 3 ✳ Most people stop at writing prompts. You're about to learn the judgment and workflow craft that separates the fixer from the dabbler.",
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
  {
    id: "ai-coworker",
    title: "Hire your AI coworker",
    tagline: "Agents with real access to your tools",
    story:
      "Chapter 4 ✳ The frontier moved. AI stopped being a chat window and became a coworker with access to inboxes, calendars, and task boards. The fixers who can onboard one properly are the ones getting hired.",
    lessons: [
      {
        id: "meet-your-ai-coworker",
        title: "From chatbot to coworker",
        blurb: "What changes when AI can see your inbox and task board",
        minutes: 8,
        xp: 80,
        color: "rose",
        brief:
          "Teach the shift from chat-based AI to connected AI agents (Claude-style connectors / MCP). Key points: a chat AI is working blind, connectors give it live read/write access to tools like Gmail, Calendar, Notion, Slack, and project managers; a real example is triaging 200+ unread emails in seconds, catching a buried budget alert, and creating urgent tasks with full context; permissions are the critical safety control, with read-only versus write/delete tiers and three levels per tool (always allow, needs approval, blocked); the beginner best practice is always-allow for read-only and needs-approval for anything that writes or deletes.",
      },
      {
        id: "sops-for-robots",
        title: "Onboarding docs for robots",
        blurb: "Teach it once with an SOP, benefit every single time",
        minutes: 9,
        xp: 80,
        color: "peach",
        brief:
          "Teach skills/SOPs for AI: a skill is a written standard operating procedure the AI loads so outputs match your standards every time, like an onboarding doc for a new employee. Without one, the AI still produces something but guesses at specifics (wrong status labels in the task manager, off-brand tone). Cover what belongs in a good AI SOP: trigger conditions (when to use it), exact steps, your team's labels and formats, brand voice rules, one worked example, and common errors with fixes. Emphasize: specific and actionable beats vague ('use YYYY-MM-DD dates' beats 'format dates properly').",
      },
      {
        id: "triage-machine",
        title: "The Monday morning triage",
        blurb: "Inbox to task board in minutes, with you still in charge",
        minutes: 9,
        xp: 90,
        color: "sky",
        brief:
          "Teach the flagship connected-AI workflow for marketers: inbox triage and email-to-task conversion. The AI scans the full inbox, categorizes by urgency (act now, follow up, archive), surfaces what matters, and converts chosen emails into tasks with descriptions, due dates, and priorities. Cover why foundations matter: AI productivity fails on messy underlying systems (an MIT study found 95% of businesses fail to get a return on AI, mostly because of disorganized workflows, not the AI); organized files, consistent task-board structure, and documented SOPs make the difference. Also cover keeping a human checkpoint on anything that sends or deletes.",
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
