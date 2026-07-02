"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MARKETING_MISSIONS } from "@/lib/missions";
import { loadProfile, loadProgress } from "@/lib/progress";
import type { Profile, Progress } from "@/lib/types";
import TabBar from "@/components/TabBar";

const COLOR_CLASSES: Record<string, string> = {
  peach: "bg-peach",
  lavender: "bg-lavender",
  lime: "bg-lime",
  sky: "bg-sky",
  rose: "bg-rose",
};

export default function Studio() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [progress, setProgress] = useState<Progress | null>(null);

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

  const done = progress.completedMissions ?? [];

  return (
    <main className="flex-1 max-w-xl mx-auto w-full px-5 pt-10 pb-28">
      <p className="chip tilt-l-sm mb-5">the studio ✳ client gigs</p>
      <h1 className="text-3xl font-black mb-2" style={{ letterSpacing: "-0.025em" }}>
        Your clients are waiting
      </h1>
      <p className="text-ink/60 font-medium mb-8">
        Real companies, real messes, a live AI workspace to fix them in. Wren
        watches how you work and the client leaves a review when you deliver.
      </p>

      <div className="flex flex-col gap-5">
        {MARKETING_MISSIONS.map((mission, i) => {
          const isDone = done.includes(mission.id);
          return (
            <Link key={mission.id} href={`/studio/${mission.id}`}>
              <div
                className={`tile p-5 shadow-sm transition-transform hover:scale-[1.02] ${
                  COLOR_CLASSES[mission.color]
                } ${i % 2 === 0 ? "tilt-l-sm" : "tilt-r-sm"}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-3xl" aria-hidden>
                    {mission.emoji}
                  </span>
                  <span className="chip !py-1 !px-3 text-xs">
                    {isDone ? "✓ done" : `+${mission.xp} XP`}
                  </span>
                </div>
                <h2 className="font-black text-lg mb-1" style={{ letterSpacing: "-0.02em" }}>
                  {mission.title}
                </h2>
                <p className="text-ink/60 font-medium text-sm mb-2">{mission.blurb}</p>
                <p className="text-ink/50 font-bold text-xs uppercase tracking-wider">
                  client: {mission.client} ✳ {mission.company}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      <p className="mt-10 text-center text-sm font-semibold text-ink/40">
        every finished gig adds a client review to your reputation
      </p>

      <TabBar active="studio" />
    </main>
  );
}
