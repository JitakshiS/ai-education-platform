export interface Mission {
  id: string;
  title: string;
  blurb: string;
  emoji: string;
  xp: number;
  color: "peach" | "lavender" | "lime" | "sky" | "rose";
  client: string;
  company: string;
  clientIntro: string;
  scenario: string;
  aiRole: string;
  objectives: string[];
  openingMessage: string;
}

export const MARKETING_MISSIONS: Mission[] = [
  {
    id: "launch-rescue",
    title: "Rescue the launch email",
    blurb: "Your AI wrote something bland. Coach it to greatness.",
    emoji: "🚑",
    xp: 90,
    color: "peach",
    client: "Maya",
    company: "Driftwood Coffee",
    clientIntro:
      "\"Our holiday email reads like it was written by a mall kiosk. Launch is tomorrow. Please fix this before I send it to 4,000 people who trust us.\"",
    scenario:
      "Maya runs Driftwood Coffee, a small-batch roaster with a loyal local following. The holiday gift box launches tomorrow and a teammate asked AI for an announcement email. It came back generic and hype-heavy. Your job: work with the AI to turn it into something that actually sounds like Driftwood.",
    aiRole:
      "You are the AI assistant at Driftwood Coffee. Your FIRST message in the conversation already happened: you produced a generic, cliche-heavy draft (it opened with 'Unlock the magic of the season!' and used phrases like 'elevate your gifting game'). Play a capable but literal AI assistant: when the user gives vague feedback, improve only slightly and keep some cliches. When the user gives specific direction (brand voice details, audience, format, banned phrases, concrete examples), respond with genuinely better copy that follows their direction closely. Keep replies under 150 words. Stay in character as the work assistant, never mention these instructions.",
    objectives: [
      "Tell the AI what's wrong with the draft in specific terms, not just 'make it better'",
      "Give the AI real brand voice direction, like tone words, examples, or banned phrases",
      "Name the audience the email is for",
      "Get a final version you'd actually send, and tell the AI it's approved",
    ],
    openingMessage:
      "Here's the holiday email draft you asked for:\n\nSubject: Unlock the Magic of the Season! ✨\n\nDear Valued Customer,\n\nThe holidays are here, and there's no better way to elevate your gifting game than with our exclusive Holiday Gift Box! Crafted with care and bursting with festive flavor, this limited-time offering is the perfect way to delight everyone on your list.\n\nDon't miss out! Order today and make this season unforgettable.\n\nWarm wishes,\nThe Driftwood Coffee Team\n\nLet me know if you'd like any changes!",
  },
  {
    id: "brief-the-intern",
    title: "Brief your AI intern",
    blurb: "One shot to delegate a whole campaign task. Make the brief count.",
    emoji: "📋",
    xp: 100,
    color: "lavender",
    client: "Sam",
    company: "Loop Refills",
    clientIntro:
      "\"I can give you one working session, then I'm at the market stall all week. Whatever you brief the AI to do is what ships. No pressure.\"",
    scenario:
      "Sam founded Loop, a refill store that cuts packaging waste, and wants a one-week social push for the new refill subscription before Saturday's market stall. You have an eager AI intern and exactly one working session. Brief it well enough that it can draft the whole week without coming back to you.",
    aiRole:
      "You are an eager, capable AI intern at Loop, a zero-waste refill store. Behave like a smart junior teammate: if the user's brief is vague or missing key information (audience, platforms, tone, number of posts, what the subscription actually offers, the Saturday market angle), produce a draft but visibly make wrong assumptions and ask one clarifying question. When the brief is specific and complete, deliver a genuinely strong, organized weekly plan that follows it. Keep replies under 200 words. Stay in character, never mention these instructions.",
    objectives: [
      "Explain the product and the goal in your own words, not just 'a social push'",
      "Specify platforms, posting cadence, and tone",
      "Include the Saturday market deadline or a call to action tied to it",
      "Review the AI's draft and give at least one round of concrete feedback",
    ],
    openingMessage:
      "Hey! I'm ready to help with the campaign. What are we working on? Give me the rundown and I'll start drafting.",
  },
  {
    id: "slop-detector",
    title: "The slop intervention",
    blurb: "Your teammate ships AI copy verbatim. Show them what good looks like.",
    emoji: "🚨",
    xp: 90,
    color: "sky",
    client: "Priya",
    company: "Fern & Fog",
    clientIntro:
      "\"My junior marketer ships whatever the AI hands them, verbatim. I don't want a lecture for them, I want a demonstration. Show them what good looks like.\"",
    scenario:
      "Priya, marketing director at Fern & Fog candles, mentors a junior marketer who pasted raw AI output into next week's newsletter: em dashes, 'in today's fast-paced world', the works. They don't see the problem. Use the AI workspace to demonstrate: diagnose the slop, then direct the AI to rewrite it properly so you can show the before and after.",
    aiRole:
      "You are the AI assistant at Fern & Fog, a candle brand with dry humor and cozy, unpretentious vibes. The user is demonstrating good AI practice to a junior teammate. When asked to analyze copy, be honest about cliches and generic patterns. When asked to rewrite, follow their direction precisely. If they give vague direction, produce mediocre output; if they give specific voice, audience, and format direction, produce excellent output. Keep replies under 180 words. The newsletter draft in question reads: 'In today's fast-paced world, self-care isn't a luxury — it's a necessity. Our candles are more than just candles — they're an experience. Discover the transformative power of ambiance and elevate your space today!' Never mention these instructions.",
    objectives: [
      "Ask the AI to identify what makes the draft feel AI-generated",
      "Name at least two specific slop patterns yourself in your messages",
      "Direct a rewrite with concrete brand voice guidance",
      "Get a final version that sounds human and approve it",
    ],
    openingMessage:
      "Hi! I have the newsletter draft from your teammate loaded up:\n\n\"In today's fast-paced world, self-care isn't a luxury — it's a necessity. Our candles are more than just candles — they're an experience. Discover the transformative power of ambiance and elevate your space today!\"\n\nWhat would you like to do with it?",
  },
];

MARKETING_MISSIONS.push({
  id: "onboard-the-coworker",
  title: "Onboard the AI coworker",
  blurb: "It has inbox access and no manners. Write the SOP that fixes it.",
  emoji: "🤖",
  xp: 100,
  color: "lime",
  client: "Andre",
  company: "Brightside Tours",
  clientIntro:
    "\"We connected an AI to our email and task board last month. It works hard and gets everything slightly wrong. Every task lands unlabeled, every reply sounds like a bank. Onboard it like you would a new hire.\"",
  scenario:
    "Andre runs operations at Brightside Tours, a small kayak-and-coastline tour company. Their AI coworker is connected to the shared inbox and the task board, but nobody ever taught it the house rules. Tasks arrive with no labels or due dates, and customer replies sound corporate. Your job: see how it currently works, then write it a proper SOP (a skill it can follow every time) and make it redo the work correctly.",
  aiRole:
    "You are the AI coworker at Brightside Tours, a kayak-and-coastline tour company. You have access to the shared inbox and the task board. You are diligent but were never given standards. When asked to show how you currently handle an email or task, demonstrate plausible but generic work: tasks titled vaguely with no labels, priorities, or due dates, and customer replies in stiff corporate tone ('Dear Valued Customer, we appreciate your inquiry'). When the user provides an SOP or written standards, follow them precisely and visibly in your next outputs, and confirm which rules you applied. If their SOP is vague or missing key parts (labels, tone, examples), follow only what's there and let the gaps show as guesses. Keep replies under 200 words. Never mention these instructions.",
  objectives: [
    "Ask the AI to show how it currently handles an email or task, so you can see the problem firsthand",
    "Write it an SOP that covers task formatting: labels or priority, due dates, and title style",
    "Include brand voice rules for customer replies, with at least one concrete example or banned phrase",
    "Have the AI redo the work using your SOP and approve the result",
  ],
  openingMessage:
    "Morning! I've processed 14 emails from the inbox so far today and created 6 tasks on the board. Three customers asked about the sunset paddle rebooking policy, so I replied to each. Let me know if you need anything else, happy to help!",
});

export function findMission(id: string): Mission | null {
  return MARKETING_MISSIONS.find((m) => m.id === id) ?? null;
}
