import type { GradeResult, LessonContent } from "./types";

export const DEMO_LESSON: LessonContent = {
  title: "Talking to AI so it actually listens",
  hook: "Most marketers type a one-line request into AI, get something bland back, and decide the tool is overrated. The tool is fine. The request was starving.",
  sections: [
    {
      heading: "Context is the whole game",
      body: "AI has no idea who your customers are, what your brand sounds like, or what you tried last quarter. Every detail you leave out gets replaced with the most average assumption on the internet. That is why the output feels generic: you asked a stranger to write like an insider.",
      example:
        "Weak: \"Write an email about our sale.\" Strong: \"Write a 90-word email to lapsed customers of our sustainable skincare brand. They bought once, six months ago. Tone is warm and direct, never salesy. The sale is 20% off bestsellers, ends Sunday.\"",
    },
    {
      heading: "Give it a role and a reader",
      body: "Telling AI who it is and who it is writing for changes the output more than any other single move. A role sets the expertise level and vocabulary. A reader sets the stakes, the objections, and what counts as convincing.",
      example:
        "\"You are a lifecycle marketer at a DTC skincare brand. Your reader is a busy 34-year-old who liked the product but forgot about us. She skims on her phone.\"",
    },
    {
      heading: "Shape the output before it exists",
      body: "If you do not specify format, length, and what to avoid, you will spend more time editing than you saved. Say exactly what the deliverable looks like: word count, structure, number of options, and the phrases that are off-limits for your brand.",
      example:
        "\"Give me 3 subject line options under 40 characters, then the email body in 3 short paragraphs. Avoid: 'unlock', 'elevate', 'we've missed you'.\"",
    },
  ],
  quiz: [
    {
      question:
        "Your AI draft came back sounding like every other brand's email. What is the most likely cause?",
      options: [
        "The AI model is not advanced enough",
        "The prompt gave no brand voice, audience, or context to work with",
        "Email is the wrong channel for AI writing",
        "You need to ask it to be more creative",
      ],
      correctIndex: 1,
      explanation:
        "Generic in, generic out. Without your brand voice and audience details, AI fills the gaps with internet-average copy. Adding 'be creative' does not fix missing context.",
    },
    {
      question:
        "Which prompt is most likely to produce usable campaign copy on the first try?",
      options: [
        "Write me some social posts about our new product",
        "Write engaging content for Instagram, make it viral",
        "Write 3 Instagram captions for our new cold brew line, targeting remote workers who miss cafe culture. Playful tone, under 100 words, end with a question",
        "You are the world's best copywriter. Write something amazing about cold brew",
      ],
      correctIndex: 2,
      explanation:
        "It names the deliverable, the audience, the tone, the length, and the structure. The 'world's best copywriter' opener does far less than people think without those specifics.",
    },
    {
      question: "When AI gives you a mediocre first draft, the best next move is to:",
      options: [
        "Start over with a completely new prompt",
        "Accept it and edit manually from here",
        "Tell it specifically what is wrong and what to change, like feedback to a junior teammate",
        "Ask the same prompt again and hope for better luck",
      ],
      correctIndex: 2,
      explanation:
        "Iteration beats regeneration. Specific feedback like 'paragraph two is too formal, make it sound like a text from a friend' compounds, because the AI keeps all the context it already has.",
    },
  ],
  practice: {
    scenario:
      "You are the marketing lead at Fern & Fog, a small candle company known for dry humor and cozy, unpretentious vibes. The spring collection launches Friday and you need an announcement email to your list of 8,000 past customers.",
    task: "Write the prompt you would give an AI assistant to draft this email. Do not write the email itself. Write the prompt, using what you just learned about context, role, reader, and output shape.",
    hints: [
      "Who should the AI pretend to be, and who exactly is reading?",
      "What does the brand sound like? Name the vibe, give a phrase or two as examples.",
      "Pin the format: length, structure, subject lines, and anything that is off-limits.",
    ],
  },
};

export const DEMO_GRADE: GradeResult = {
  score: 78,
  headline: "Solid instincts. Your prompt already beats most first attempts.",
  strengths: [
    "You gave the AI a clear role instead of leaving it to guess",
    "You included the launch deadline, which anchors the email's urgency",
  ],
  improvements: [
    "Name the reader more precisely: 'past customers' is broad, 'people who bought a candle as a gift last winter' gives the AI a person to write to",
    "Pin the format: ask for a word count and a set number of subject line options so you can compare",
  ],
  proTip:
    "Save your best prompts in a doc as you go. After a month you will have a personal playbook worth more than any template pack.",
};
