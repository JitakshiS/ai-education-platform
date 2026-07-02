"use client";

import { use, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { findLesson } from "@/lib/curriculum";
import { loadProfile, completeLesson } from "@/lib/progress";
import type { GradeResult, LessonContent, Profile } from "@/lib/types";

type Phase = "loading" | "learn" | "quiz" | "practice" | "done";

const LOADING_LINES = [
  "Building this lesson just for you…",
  "Pulling examples from your corner of the working world…",
  "Making sure it matches your level…",
  "Almost there, worth the wait…",
];

export default function LessonPlayer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const found = findLesson(id);

  const [profile, setProfile] = useState<Profile | null>(null);
  const [lesson, setLesson] = useState<LessonContent | null>(null);
  const [isDemo, setIsDemo] = useState(false);
  const [phase, setPhase] = useState<Phase>("loading");
  const [loadingLine, setLoadingLine] = useState(0);

  const [sectionIndex, setSectionIndex] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);

  const [answer, setAnswer] = useState("");
  const [showHints, setShowHints] = useState(false);
  const [grading, setGrading] = useState(false);
  const [grade, setGrade] = useState<GradeResult | null>(null);
  const [earned, setEarned] = useState(0);
  const fetched = useRef(false);

  useEffect(() => {
    const p = loadProfile();
    if (!p) {
      router.replace("/onboarding");
      return;
    }
    setProfile(p);
  }, [router]);

  useEffect(() => {
    if (!profile || fetched.current) return;
    fetched.current = true;
    fetch("/api/lesson", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lessonId: id,
        level: profile.level,
        role: profile.role,
        industry: profile.industry,
        name: profile.name,
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        setLesson(data.lesson);
        setIsDemo(Boolean(data.demo));
        setPhase("learn");
      })
      .catch(() => setPhase("learn"));
  }, [profile, id]);

  useEffect(() => {
    if (phase !== "loading") return;
    const t = setInterval(
      () => setLoadingLine((n) => (n + 1) % LOADING_LINES.length),
      2400,
    );
    return () => clearInterval(t);
  }, [phase]);

  if (!found) {
    return (
      <main className="flex-1 grid place-items-center px-6">
        <div className="text-center">
          <h1 className="text-3xl font-black mb-4">That lesson wandered off</h1>
          <Link href="/learn" className="btn-ink">Back to your track</Link>
        </div>
      </main>
    );
  }

  const meta = found.lesson;

  if (phase === "loading" || !lesson) {
    return (
      <main className="flex-1 grid place-items-center px-6">
        <div className="text-center max-w-sm">
          <div className="text-6xl mb-6 floaty inline-block">✳</div>
          <h1 className="text-2xl font-black mb-2" style={{ letterSpacing: "-0.02em" }}>
            {meta.title}
          </h1>
          <p className="text-ink/60 font-medium pop-in" key={loadingLine}>
            {LOADING_LINES[loadingLine]}
          </p>
        </div>
      </main>
    );
  }

  const totalSteps = lesson.sections.length + lesson.quiz.length + 1;
  const currentStep =
    phase === "learn"
      ? sectionIndex
      : phase === "quiz"
        ? lesson.sections.length + quizIndex
        : totalSteps - (phase === "done" ? 0 : 1);

  function submitPractice() {
    if (!profile || !lesson) return;
    setGrading(true);
    fetch("/api/grade", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        scenario: lesson.practice.scenario,
        task: lesson.practice.task,
        answer,
        level: profile.level,
        role: profile.role,
        industry: profile.industry,
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.grade) {
          setGrade(data.grade);
          const bonus = Math.round((data.grade.score / 100) * 20);
          const total = meta.xp + bonus;
          setEarned(total);
          completeLesson(id, total);
          setPhase("done");
        }
      })
      .finally(() => setGrading(false));
  }

  return (
    <main className="flex-1 max-w-xl mx-auto w-full px-6 py-10">
      <div className="flex items-center gap-4 mb-10">
        <Link href="/learn" className="chip shrink-0" title="Back to track">
          ✕
        </Link>
        <div className="h-3 flex-1 bg-ink/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-ink rounded-full transition-all duration-500"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
        <span className="font-black text-sm shrink-0">+{meta.xp} XP</span>
      </div>

      {isDemo && (
        <p className="tile bg-card px-4 py-2 mb-6 text-xs font-bold text-ink/50 tilt-l-sm">
          PREVIEW MODE ✳ add an ANTHROPIC_API_KEY to generate lessons personalized to you
        </p>
      )}

      {phase === "learn" && (
        <div className="pop-in" key={sectionIndex}>
          {sectionIndex === 0 && (
            <>
              <h1 className="text-3xl font-black mb-4" style={{ letterSpacing: "-0.025em" }}>
                {lesson.title}
              </h1>
              <p className="text-lg text-ink/70 font-medium mb-8">{lesson.hook}</p>
            </>
          )}

          <div className="bg-card tile p-6 shadow-sm mb-5 tilt-l-sm">
            <p className="chip mb-4">
              {sectionIndex + 1} of {lesson.sections.length}
            </p>
            <h2 className="text-xl font-black mb-3" style={{ letterSpacing: "-0.02em" }}>
              {lesson.sections[sectionIndex].heading}
            </h2>
            <p className="font-medium text-ink/80 leading-relaxed">
              {lesson.sections[sectionIndex].body}
            </p>
          </div>

          <div className="bg-lavender tile p-6 mb-8 tilt-r-sm">
            <p className="font-black text-sm uppercase tracking-wider mb-2">
              ✳ See it in action
            </p>
            <p className="font-medium text-ink/80 leading-relaxed whitespace-pre-wrap">
              {lesson.sections[sectionIndex].example}
            </p>
          </div>

          <button
            onClick={() =>
              sectionIndex < lesson.sections.length - 1
                ? setSectionIndex(sectionIndex + 1)
                : setPhase("quiz")
            }
            className="btn-ink w-full"
          >
            {sectionIndex < lesson.sections.length - 1
              ? "Got it, next"
              : "Quiz me"}{" "}
            <span aria-hidden>&rarr;&#xFE0E;</span>
          </button>
        </div>
      )}

      {phase === "quiz" && (
        <div className="pop-in" key={quizIndex}>
          <p className="chip tilt-r-sm mb-6">
            quick check {quizIndex + 1} / {lesson.quiz.length}
          </p>
          <h2 className="text-2xl font-black mb-6" style={{ letterSpacing: "-0.02em" }}>
            {lesson.quiz[quizIndex].question}
          </h2>

          <div className="flex flex-col gap-3 mb-6">
            {lesson.quiz[quizIndex].options.map((option, i) => {
              const isCorrect = i === lesson.quiz[quizIndex].correctIndex;
              const isPicked = picked === i;
              let cls = "bg-card hover:scale-[1.02]";
              if (picked !== null) {
                if (isCorrect) cls = "bg-lime ring-2 ring-ink";
                else if (isPicked) cls = "bg-rose opacity-80";
                else cls = "bg-card opacity-50";
              }
              return (
                <button
                  key={i}
                  disabled={picked !== null}
                  onClick={() => {
                    setPicked(i);
                    if (isCorrect) setQuizScore((s) => s + 1);
                  }}
                  className={`tile p-4 text-left font-bold shadow-sm transition-all ${cls}`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="pop-in">
              <div className="bg-card tile p-5 mb-6 tilt-l-sm shadow-sm">
                <p className="font-black mb-1">
                  {picked === lesson.quiz[quizIndex].correctIndex
                    ? "Nailed it ⚡"
                    : "Not quite, and here's the why"}
                </p>
                <p className="font-medium text-ink/70 text-sm">
                  {lesson.quiz[quizIndex].explanation}
                </p>
              </div>
              <button
                onClick={() => {
                  setPicked(null);
                  if (quizIndex < lesson.quiz.length - 1) {
                    setQuizIndex(quizIndex + 1);
                  } else {
                    setPhase("practice");
                  }
                }}
                className="btn-ink w-full"
              >
                {quizIndex < lesson.quiz.length - 1 ? "Next question" : "Time to practice"}{" "}
                <span aria-hidden>&rarr;&#xFE0E;</span>
              </button>
            </div>
          )}
        </div>
      )}

      {phase === "practice" && (
        <div className="pop-in">
          <p className="chip tilt-l-sm mb-6">your turn ✳ learn by doing</p>

          <div className="bg-peach tile p-6 mb-5 tilt-r-sm">
            <p className="font-black text-sm uppercase tracking-wider mb-2">The scenario</p>
            <p className="font-medium text-ink/80 leading-relaxed">
              {lesson.practice.scenario}
            </p>
          </div>

          <div className="bg-card tile p-6 mb-5 shadow-sm">
            <p className="font-black text-sm uppercase tracking-wider mb-2">Your task</p>
            <p className="font-medium text-ink/80 leading-relaxed">{lesson.practice.task}</p>
          </div>

          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your attempt here. Rough is fine, real is required."
            rows={7}
            className="w-full bg-card tile px-5 py-4 font-medium outline-none ring-2 ring-transparent focus:ring-ink transition-shadow mb-4 resize-none"
          />

          <div className="flex flex-col gap-3 mb-6">
            <button
              onClick={() => setShowHints(!showHints)}
              className="text-left font-bold text-sm text-ink/50 hover:text-ink transition-colors"
            >
              {showHints ? "Hide hints" : "Stuck? Show hints"}
            </button>
            {showHints &&
              lesson.practice.hints.map((hint, i) => (
                <p key={i} className="bg-sky tile px-4 py-3 font-medium text-sm pop-in">
                  💡 {hint}
                </p>
              ))}
          </div>

          <button
            onClick={submitPractice}
            disabled={grading || answer.trim().length < 10}
            className="btn-ink w-full"
          >
            {grading ? "Wren is reading…" : "Send it to Wren"}
            {!grading && <span aria-hidden>&rarr;&#xFE0E;</span>}
          </button>
        </div>
      )}

      {phase === "done" && grade && (
        <div className="pop-in text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-3xl font-black mb-2" style={{ letterSpacing: "-0.025em" }}>
            +{earned} XP
          </h1>
          <p className="text-ink/60 font-medium mb-8">
            Quiz: {quizScore}/{lesson.quiz.length} ✳ Practice score: {grade.score}/100
          </p>

          <div className="text-left flex flex-col gap-4 mb-8">
            <div className="bg-ink text-white tile p-5 tilt-l-sm">
              <p className="font-black text-xs uppercase tracking-wider text-lime mb-1">
                🎧 Wren, your coach
              </p>
              <p className="font-bold">{grade.headline}</p>
            </div>

            <div className="bg-lime tile p-5 tilt-r-sm">
              <p className="font-black text-sm uppercase tracking-wider mb-2">What worked</p>
              {grade.strengths.map((s, i) => (
                <p key={i} className="font-medium text-sm mb-1">✓ {s}</p>
              ))}
            </div>

            <div className="bg-peach tile p-5 tilt-l-sm">
              <p className="font-black text-sm uppercase tracking-wider mb-2">Level up next time</p>
              {grade.improvements.map((s, i) => (
                <p key={i} className="font-medium text-sm mb-1">↗&#xFE0E; {s}</p>
              ))}
            </div>

            <div className="bg-card tile p-5 shadow-sm">
              <p className="font-black text-sm uppercase tracking-wider mb-2">✳ Pro tip</p>
              <p className="font-medium text-sm">{grade.proTip}</p>
            </div>
          </div>

          <Link href="/learn" className="btn-ink w-full">
            Back to your track <span aria-hidden>&rarr;&#xFE0E;</span>
          </Link>
        </div>
      )}
    </main>
  );
}
