"use client";

import { use, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { findMission } from "@/lib/missions";
import {
  loadProfile,
  loadProgress,
  completeMission,
  saveTestimonial,
} from "@/lib/progress";
import type { MissionEvaluation, Profile } from "@/lib/types";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function Confetti() {
  const colors = ["#d7f04d", "#f8d8b9", "#cfc7f4", "#bfdcf4", "#f4c6d2"];
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: 28 }).map((_, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: `${(i * 37) % 100}%`,
            background: colors[i % colors.length],
            animationDelay: `${(i % 7) * 0.18}s`,
            animationDuration: `${2.2 + (i % 5) * 0.35}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function MissionWorkspace({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const mission = findMission(id);

  const [profile, setProfile] = useState<Profile | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [checking, setChecking] = useState(false);
  const [evaluation, setEvaluation] = useState<MissionEvaluation | null>(null);
  const [showBrief, setShowBrief] = useState(true);
  const [showObjectives, setShowObjectives] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [alreadyDone, setAlreadyDone] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const p = loadProfile();
    if (!p) {
      router.replace("/onboarding");
      return;
    }
    setProfile(p);
    setAlreadyDone(
      (loadProgress().completedMissions ?? []).includes(id),
    );
  }, [router, id]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, sending]);

  if (!mission) {
    return (
      <main className="flex-1 grid place-items-center px-6">
        <div className="text-center">
          <h1 className="text-3xl font-black mb-4">That mission wandered off</h1>
          <Link href="/studio" className="btn-ink">Back to the Studio</Link>
        </div>
      </main>
    );
  }

  const metCount = evaluation?.objectives.filter((o) => o.met).length ?? 0;

  async function send() {
    if (!draft.trim() || sending) return;
    const next: ChatMessage[] = [...messages, { role: "user", content: draft.trim() }];
    setMessages(next);
    setDraft("");
    setSending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ missionId: id, messages: next }),
      });
      const data = await res.json();
      if (data.reply) {
        setMessages([...next, { role: "assistant", content: data.reply }]);
      }
    } finally {
      setSending(false);
    }
  }

  async function coachCheck() {
    if (checking || messages.length === 0 || !mission) return;
    setChecking(true);
    setShowObjectives(true);
    try {
      const res = await fetch("/api/mission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ missionId: id, messages }),
      });
      const data = await res.json();
      if (data.evaluation) {
        setEvaluation(data.evaluation);
        const allMet = data.evaluation.objectives.every(
          (o: { met: boolean }) => o.met,
        );
        if (allMet && !completed) {
          completeMission(id, mission.xp);
          if (data.evaluation.clientTestimonial) {
            saveTestimonial({
              missionId: id,
              client: mission.client,
              company: mission.company,
              text: data.evaluation.clientTestimonial,
              date: new Date().toISOString().slice(0, 10),
            });
          }
          setCompleted(true);
        }
      }
    } finally {
      setChecking(false);
    }
  }

  return (
    <main className="fixed inset-0 flex flex-col bg-cream">
      <header className="shrink-0 px-4 pt-4 pb-3 flex items-center gap-3 border-b border-ink/5 bg-cream">
        <Link href="/studio" className="chip shrink-0 !px-3" title="Leave mission">
          ✕
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="font-black truncate" style={{ letterSpacing: "-0.02em" }}>
            {mission.emoji} {mission.title}
          </h1>
          <p className="text-xs font-semibold text-ink/40">
            {alreadyDone ? "replay ✳ no double XP" : `+${mission.xp} XP`}
          </p>
        </div>
        <button
          onClick={() => setShowObjectives(!showObjectives)}
          className="chip shrink-0 !px-3"
        >
          🎯 {evaluation ? `${metCount}/${mission.objectives.length}` : mission.objectives.length}
        </button>
      </header>

      {showBrief && (
        <div className="absolute inset-0 z-40 bg-ink/40 backdrop-blur-sm grid place-items-center p-5">
          <div className="bg-cream tile p-6 max-w-md w-full pop-in max-h-[85vh] overflow-y-auto">
            <p className="chip tilt-l-sm mb-4">incoming gig</p>
            <h2 className="text-2xl font-black mb-3" style={{ letterSpacing: "-0.02em" }}>
              {mission.emoji} {mission.title}
            </h2>
            <div className="bg-peach tile p-4 mb-4 tilt-r-sm">
              <p className="font-medium text-sm italic leading-relaxed mb-2">
                {mission.clientIntro}
              </p>
              <p className="font-black text-xs uppercase tracking-wider text-ink/60">
                {mission.client} ✳ {mission.company}
              </p>
            </div>
            <p className="font-medium text-ink/75 leading-relaxed mb-5">
              {mission.scenario}
            </p>
            <div className="bg-card tile p-4 mb-5 shadow-sm">
              <p className="font-black text-xs uppercase tracking-wider mb-2">
                Objectives
              </p>
              {mission.objectives.map((o, i) => (
                <p key={i} className="font-medium text-sm mb-1.5">
                  ◻&#xFE0E; {o}
                </p>
              ))}
            </div>
            <button onClick={() => setShowBrief(false)} className="btn-ink w-full">
              Take the gig <span aria-hidden>&rarr;&#xFE0E;</span>
            </button>
          </div>
        </div>
      )}

      {showObjectives && !showBrief && (
        <div className="shrink-0 bg-card border-b border-ink/5 px-4 py-3 max-h-56 overflow-y-auto">
          {mission.objectives.map((o, i) => {
            const result = evaluation?.objectives[i];
            return (
              <div key={i} className="flex gap-2 mb-2 last:mb-0">
                <span className="shrink-0">{result?.met ? "✅" : "◻︎"}</span>
                <div>
                  <p className="font-bold text-sm leading-snug">{o}</p>
                  {result && (
                    <p className="text-xs font-medium text-ink/50">{result.note}</p>
                  )}
                </div>
              </div>
            );
          })}
          {evaluation && (
            <p className="mt-3 bg-lavender tile px-3 py-2 text-sm font-medium">
              🎧 Wren: {evaluation.coachNote}
            </p>
          )}
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-5">
        <div className="max-w-xl mx-auto flex flex-col gap-3">
          <div className="self-start max-w-[85%] bg-card tile px-4 py-3 shadow-sm">
            <p className="text-xs font-black uppercase tracking-wider text-ink/40 mb-1">
              Work AI
            </p>
            <p className="font-medium text-sm whitespace-pre-wrap leading-relaxed">
              {mission.openingMessage}
            </p>
          </div>

          {messages.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="self-end max-w-[85%] bg-ink text-white tile px-4 py-3">
                <p className="font-medium text-sm whitespace-pre-wrap leading-relaxed">
                  {m.content}
                </p>
              </div>
            ) : (
              <div key={i} className="self-start max-w-[85%] bg-card tile px-4 py-3 shadow-sm pop-in">
                <p className="text-xs font-black uppercase tracking-wider text-ink/40 mb-1">
                  Work AI
                </p>
                <p className="font-medium text-sm whitespace-pre-wrap leading-relaxed">
                  {m.content}
                </p>
              </div>
            ),
          )}

          {sending && (
            <div className="self-start bg-card tile px-4 py-3 shadow-sm">
              <p className="font-medium text-sm text-ink/40">typing…</p>
            </div>
          )}
        </div>
      </div>

      <footer
        className="shrink-0 border-t border-ink/5 bg-cream px-4 pt-3"
        style={{ paddingBottom: "max(env(safe-area-inset-bottom), 12px)" }}
      >
        <div className="max-w-xl mx-auto">
          <div className="flex gap-2 items-end">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="Message your work AI…"
              rows={2}
              className="flex-1 bg-card tile px-4 py-3 font-medium text-sm outline-none ring-2 ring-transparent focus:ring-ink transition-shadow resize-none"
            />
            <button
              onClick={send}
              disabled={sending || !draft.trim()}
              className="btn-ink !px-4 !py-3 shrink-0"
              aria-label="Send"
            >
              &rarr;&#xFE0E;
            </button>
          </div>
          <button
            onClick={coachCheck}
            disabled={checking || messages.length === 0}
            className="w-full text-center py-2.5 font-bold text-sm text-ink/50 hover:text-ink disabled:opacity-40 transition-colors"
          >
            {checking ? "Wren is reviewing your work…" : "🎧 Call Wren to check your progress"}
          </button>
        </div>
      </footer>

      {completed && (
        <>
          <Confetti />
          <div className="absolute inset-0 z-40 bg-ink/40 backdrop-blur-sm grid place-items-center p-5">
            <div className="bg-cream tile p-6 max-w-md w-full pop-in text-center">
              <p className="text-5xl mb-3">🏆</p>
              <h2 className="text-3xl font-black mb-1" style={{ letterSpacing: "-0.025em" }}>
                Gig delivered
              </h2>
              <p className="font-bold text-ink/60 mb-5">
                {alreadyDone ? "Replayed like a pro" : `+${mission.xp} XP earned`}
              </p>
              {evaluation?.clientTestimonial && (
                <div className="bg-lime tile px-4 py-3 text-left mb-3">
                  <p className="text-sm font-medium italic mb-1">
                    &ldquo;{evaluation.clientTestimonial}&rdquo;
                  </p>
                  <p className="font-black text-xs uppercase tracking-wider text-ink/60">
                    {mission.client} ✳ {mission.company} ✳ added to your reputation
                  </p>
                </div>
              )}
              {evaluation && (
                <p className="bg-lavender tile px-4 py-3 text-sm font-medium text-left mb-6">
                  🎧 Wren: {evaluation.coachNote}
                </p>
              )}
              <Link href="/studio" className="btn-ink w-full">
                Back to the Studio <span aria-hidden>&rarr;&#xFE0E;</span>
              </Link>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
