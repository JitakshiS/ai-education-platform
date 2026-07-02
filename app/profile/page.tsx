"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MARKETING_TRACK } from "@/lib/curriculum";
import { MARKETING_MISSIONS } from "@/lib/missions";
import {
  loadProfile,
  loadProgress,
  saveProfile,
  resetProgress,
  levelForXp,
} from "@/lib/progress";
import type { Level, Profile, Progress } from "@/lib/types";
import TabBar from "@/components/TabBar";

const LEVELS: { id: Level; label: string }[] = [
  { id: "curious", label: "🌱 AI Curious" },
  { id: "comfortable", label: "⚡ AI Comfortable" },
  { id: "confident", label: "🚀 AI Confident" },
];

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const p = loadProfile();
    if (!p) {
      router.replace("/onboarding");
      return;
    }
    setProfile(p);
    setProgress(loadProgress());
  }, [router]);

  if (!profile || !progress) return null;

  const rank = levelForXp(progress.xp);
  const totalLessons = MARKETING_TRACK.flatMap((u) => u.lessons).length;
  const missionsDone = (progress.completedMissions ?? []).length;

  function changeLevel(level: Level) {
    if (!profile) return;
    const next = { ...profile, level };
    saveProfile(next);
    setProfile(next);
  }

  return (
    <main className="flex-1 max-w-xl mx-auto w-full px-5 pt-10 pb-28">
      <p className="chip tilt-r-sm mb-5">your corner of knack</p>
      <h1 className="text-3xl font-black mb-1" style={{ letterSpacing: "-0.025em" }}>
        {profile.name || "You"}
      </h1>
      <p className="text-ink/50 font-semibold mb-8">
        {profile.role} ✳ {profile.industry}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-ink text-white tile p-5 tilt-l-sm">
          <p className="text-3xl font-black">⚡ {progress.xp}</p>
          <p className="text-white/60 font-bold text-sm">total XP ✳ {rank.name}</p>
        </div>
        <div className="bg-lime tile p-5 tilt-r-sm">
          <p className="text-3xl font-black">🔥 {progress.streak}</p>
          <p className="text-ink/60 font-bold text-sm">day streak</p>
        </div>
        <div className="bg-peach tile p-5 tilt-r-sm">
          <p className="text-3xl font-black">
            {progress.completed.length}
            <span className="text-lg text-ink/40">/{totalLessons}</span>
          </p>
          <p className="text-ink/60 font-bold text-sm">lessons finished</p>
        </div>
        <div className="bg-lavender tile p-5 tilt-l-sm">
          <p className="text-3xl font-black">
            {missionsDone}
            <span className="text-lg text-ink/40">/{MARKETING_MISSIONS.length}</span>
          </p>
          <p className="text-ink/60 font-bold text-sm">missions complete</p>
        </div>
      </div>

      <section className="bg-card tile p-5 shadow-sm mb-6">
        <h2 className="font-black mb-1">Your AI level</h2>
        <p className="text-ink/50 font-medium text-sm mb-4">
          Lessons regenerate to match. Bump it up when things feel easy.
        </p>
        <div className="flex flex-col gap-2">
          {LEVELS.map((lv) => (
            <button
              key={lv.id}
              onClick={() => changeLevel(lv.id)}
              className={`tile px-4 py-3 text-left font-bold text-sm transition-all ${
                profile.level === lv.id
                  ? "bg-ink text-white"
                  : "bg-cream hover:bg-ink/5"
              }`}
            >
              {lv.label}
              {profile.level === lv.id && <span className="float-right">✓ current</span>}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-card tile p-5 shadow-sm">
        <h2 className="font-black mb-1">Start over</h2>
        <p className="text-ink/50 font-medium text-sm mb-4">
          Wipes XP, streak, and completions. Your profile stays.
        </p>
        {confirmReset ? (
          <div className="flex gap-2">
            <button
              onClick={() => {
                resetProgress();
                setProgress(loadProgress());
                setConfirmReset(false);
              }}
              className="tile bg-rose px-4 py-3 font-bold text-sm flex-1"
            >
              Yes, wipe my progress
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="tile bg-cream px-4 py-3 font-bold text-sm flex-1"
            >
              Keep it
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmReset(true)}
            className="tile bg-cream px-4 py-3 font-bold text-sm w-full text-left hover:bg-ink/5 transition-colors"
          >
            Reset progress
          </button>
        )}
      </section>

      <TabBar active="profile" />
    </main>
  );
}
