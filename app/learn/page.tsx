"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MARKETING_TRACK, LEVEL_LABELS, SEASON } from "@/lib/curriculum";
import { loadProfile, loadProgress, levelForXp } from "@/lib/progress";
import type { Profile, Progress } from "@/lib/types";
import TabBar from "@/components/TabBar";

const COLOR_CLASSES: Record<string, string> = {
  peach: "bg-peach",
  lavender: "bg-lavender",
  lime: "bg-lime",
  sky: "bg-sky",
  rose: "bg-rose",
};

export default function Learn() {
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

  const rank = levelForXp(progress.xp);
  const allLessons = MARKETING_TRACK.flatMap((u) => u.lessons);
  const nextLesson = allLessons.find((l) => !progress.completed.includes(l.id));
  const pct = Math.round((progress.completed.length / allLessons.length) * 100);

  return (
    <main className="flex-1 max-w-2xl mx-auto w-full px-5 pt-10 pb-28">
      <header className="flex items-center justify-between mb-10">
        <div>
          <p className="text-sm font-bold text-ink/50 uppercase tracking-wider">
            {profile.industry} ✳ {LEVEL_LABELS[profile.level]}
          </p>
          <h1 className="text-3xl font-black" style={{ letterSpacing: "-0.025em" }}>
            Hey, {profile.name.split(" ")[0] || "you"}
          </h1>
        </div>
        <div className="flex gap-3">
          <div className="chip tilt-r-sm" title="Day streak">
            🔥 {progress.streak}
          </div>
          <div className="chip tilt-l-sm" title="Total XP">
            ⚡ {progress.xp}
          </div>
        </div>
      </header>

      <section className="bg-ink text-white tile p-6 mb-10 tilt-l-sm">
        <p className="font-black text-xs uppercase tracking-wider text-lime mb-2">
          {SEASON.label} ✳ {SEASON.title}
        </p>
        <div className="flex items-center justify-between mb-3">
          <p className="font-black text-lg">
            Level: {rank.name}
          </p>
          <p className="font-bold text-white/60 text-sm">
            {progress.xp} / {rank.next} XP
          </p>
        </div>
        <div className="h-3 bg-white/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-lime rounded-full bar-fill"
            style={{ width: `${Math.min(100, (progress.xp / rank.next) * 100)}%` }}
          />
        </div>
        <p className="mt-4 text-white/70 font-medium text-sm">
          {pct === 100
            ? "Track complete. You have officially out-learned most of your industry."
            : nextLesson
              ? `Up next: ${nextLesson.title}`
              : "Pick any lesson below to begin."}
        </p>
      </section>

      <div className="flex flex-col gap-12">
        {MARKETING_TRACK.map((unit, unitIndex) => {
          const unitDone = unit.lessons.every((l) =>
            progress.completed.includes(l.id),
          );
          const prevUnitsDone = MARKETING_TRACK.slice(0, unitIndex).every((u) =>
            u.lessons.every((l) => progress.completed.includes(l.id)),
          );

          return (
            <section key={unit.id}>
              <div className="flex items-baseline gap-3 mb-3">
                <span className="chip">{unitDone ? "✓" : unitIndex + 1}</span>
                <div>
                  <h2 className="text-xl font-black" style={{ letterSpacing: "-0.02em" }}>
                    {unit.title}
                  </h2>
                  <p className="text-ink/50 font-semibold text-sm">{unit.tagline}</p>
                </div>
              </div>
              <p className="text-ink/55 font-medium text-sm leading-relaxed mb-5 pl-1">
                {unit.story}
              </p>

              <div className="flex flex-col gap-4">
                {unit.lessons.map((lesson, i) => {
                  const done = progress.completed.includes(lesson.id);
                  const locked = !prevUnitsDone && unitIndex > 0;
                  const tilt = i % 2 === 0 ? "tilt-l-sm" : "tilt-r-sm";

                  const card = (
                    <div
                      className={`tile p-5 flex items-center gap-4 shadow-sm transition-transform ${tilt} ${
                        locked
                          ? "bg-card/50 opacity-50"
                          : `${COLOR_CLASSES[lesson.color]} hover:scale-[1.02]`
                      }`}
                    >
                      <span className="text-3xl" aria-hidden>
                        {done ? "✅" : locked ? "🔒" : "▶︎"}
                      </span>
                      <div className="flex-1">
                        <h3 className="font-black">{lesson.title}</h3>
                        <p className="text-ink/60 font-medium text-sm">{lesson.blurb}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-black text-sm">+{lesson.xp} XP</p>
                        <p className="text-ink/50 font-semibold text-xs">{lesson.minutes} min</p>
                      </div>
                    </div>
                  );

                  return locked ? (
                    <div key={lesson.id}>{card}</div>
                  ) : (
                    <Link key={lesson.id} href={`/lesson/${lesson.id}`}>
                      {card}
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-14 text-center text-sm font-semibold text-ink/40">
        knack ✳ five minutes a day beats a weekend workshop
      </p>

      <TabBar active="learn" />
    </main>
  );
}
