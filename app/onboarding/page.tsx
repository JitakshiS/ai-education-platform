"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveProfile } from "@/lib/progress";
import type { Level } from "@/lib/types";

const INDUSTRIES = [
  { id: "Marketing", emoji: "📣", live: true },
  { id: "Sales", emoji: "🤝", live: false },
  { id: "HR / People", emoji: "🫶", live: false },
  { id: "Finance", emoji: "📊", live: false },
];

const ROLES = [
  "Content marketer",
  "Social media manager",
  "Brand marketer",
  "Growth / performance marketer",
  "Email / lifecycle marketer",
  "Marketing generalist",
];

const LEVELS: { id: Level; title: string; desc: string; emoji: string }[] = [
  {
    id: "curious",
    title: "AI Curious",
    desc: "I've barely touched it, or tried it once and bounced",
    emoji: "🌱",
  },
  {
    id: "comfortable",
    title: "AI Comfortable",
    desc: "I use ChatGPT or Claude sometimes, results are hit or miss",
    emoji: "⚡",
  },
  {
    id: "confident",
    title: "AI Confident",
    desc: "I use it daily and want to get seriously good",
    emoji: "🚀",
  },
];

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [role, setRole] = useState("");
  const [level, setLevel] = useState<Level | "">("");

  function finish(picked: Level) {
    saveProfile({ name: name.trim(), industry, role, level: picked });
    router.push("/learn");
  }

  return (
    <main className="flex-1 max-w-xl mx-auto w-full px-6 py-14">
      <div className="flex items-center gap-2 mb-12">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full transition-colors ${
              i <= step ? "bg-ink" : "bg-ink/10"
            }`}
          />
        ))}
      </div>

      {step === 0 && (
        <div className="pop-in">
          <p className="chip tilt-l-sm mb-6">first things first</p>
          <h1 className="text-4xl font-black mb-3" style={{ letterSpacing: "-0.025em" }}>
            What should we call you?
          </h1>
          <p className="text-ink/60 font-medium mb-8">
            Your coach likes knowing who it&apos;s talking to.
          </p>
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && name.trim() && setStep(1)}
            placeholder="Your first name"
            className="w-full bg-card tile px-5 py-4 text-lg font-semibold outline-none ring-2 ring-transparent focus:ring-ink transition-shadow"
          />
          <button
            onClick={() => setStep(1)}
            disabled={!name.trim()}
            className="btn-ink w-full mt-6"
          >
            Next <span aria-hidden>&rarr;&#xFE0E;</span>
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="pop-in">
          <p className="chip tilt-r-sm mb-6">your world</p>
          <h1 className="text-4xl font-black mb-3" style={{ letterSpacing: "-0.025em" }}>
            Where do you work, {name.split(" ")[0]}?
          </h1>
          <p className="text-ink/60 font-medium mb-8">
            Everything you learn will be built around this.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {INDUSTRIES.map((ind, i) => (
              <button
                key={ind.id}
                disabled={!ind.live}
                onClick={() => {
                  setIndustry(ind.id);
                  setStep(2);
                }}
                className={`tile p-5 text-left font-bold text-lg transition-transform ${
                  i % 2 === 0 ? "tilt-l-sm" : "tilt-r-sm"
                } ${
                  ind.live
                    ? "bg-card hover:scale-[1.04] cursor-pointer shadow-sm"
                    : "bg-card/50 text-ink/30 cursor-not-allowed"
                }`}
              >
                <span className="text-3xl block mb-2">{ind.emoji}</span>
                {ind.id}
                {!ind.live && (
                  <span className="block text-xs font-semibold mt-1 uppercase tracking-wider">
                    coming soon
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="pop-in">
          <p className="chip tilt-l-sm mb-6">your day to day</p>
          <h1 className="text-4xl font-black mb-3" style={{ letterSpacing: "-0.025em" }}>
            What&apos;s closest to your role?
          </h1>
          <p className="text-ink/60 font-medium mb-8">
            Your practice scenarios will feel like your real inbox.
          </p>
          <div className="flex flex-col gap-3">
            {ROLES.map((r) => (
              <button
                key={r}
                onClick={() => {
                  setRole(r);
                  setStep(3);
                }}
                className="tile bg-card p-4 text-left font-bold hover:scale-[1.02] transition-transform shadow-sm"
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="pop-in">
          <p className="chip tilt-r-sm mb-6">no wrong answers</p>
          <h1 className="text-4xl font-black mb-3" style={{ letterSpacing: "-0.025em" }}>
            Where are you with AI right now?
          </h1>
          <p className="text-ink/60 font-medium mb-8">
            Honest answer gets you the right lessons. You can level up anytime.
          </p>
          <div className="flex flex-col gap-4">
            {LEVELS.map((lv, i) => (
              <button
                key={lv.id}
                onClick={() => {
                  setLevel(lv.id);
                  finish(lv.id);
                }}
                className={`tile p-5 text-left transition-transform hover:scale-[1.03] shadow-sm ${
                  i === 0 ? "bg-peach tilt-l-sm" : i === 1 ? "bg-lavender" : "bg-sky tilt-r-sm"
                } ${level === lv.id ? "ring-2 ring-ink" : ""}`}
              >
                <span className="text-2xl mr-2">{lv.emoji}</span>
                <span className="font-black text-lg">{lv.title}</span>
                <p className="text-ink/70 font-medium text-sm mt-1">{lv.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
