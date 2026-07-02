export type Level = "curious" | "comfortable" | "confident";

export interface Profile {
  name: string;
  industry: string;
  role: string;
  level: Level;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSection {
  heading: string;
  body: string;
  example: string;
}

export interface Practice {
  scenario: string;
  task: string;
  hints: string[];
}

export interface LessonContent {
  title: string;
  hook: string;
  sections: LessonSection[];
  quiz: QuizQuestion[];
  practice: Practice;
}

export interface GradeResult {
  score: number;
  headline: string;
  strengths: string[];
  improvements: string[];
  proTip: string;
}

export interface LessonMeta {
  id: string;
  title: string;
  blurb: string;
  minutes: number;
  xp: number;
  color: "peach" | "lavender" | "lime" | "sky" | "rose";
}

export interface Unit {
  id: string;
  title: string;
  tagline: string;
  lessons: LessonMeta[];
}

export interface Progress {
  xp: number;
  streak: number;
  lastActiveDay: string;
  completed: string[];
  completedMissions?: string[];
}

export interface ObjectiveResult {
  met: boolean;
  note: string;
}

export interface MissionEvaluation {
  objectives: ObjectiveResult[];
  coachNote: string;
}
