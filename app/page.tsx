import Link from "next/link";

const FLOATING_TILES = [
  { label: "MARKETING", tilt: "-6deg", top: "12%", left: "6%", delay: "0s" },
  { label: "SALES", tilt: "4deg", top: "8%", right: "10%", delay: "0.6s" },
  { label: "HR", tilt: "-3deg", top: "38%", left: "3%", delay: "1.2s" },
  { label: "FINANCE", tilt: "5deg", top: "34%", right: "5%", delay: "0.3s" },
  { label: "DESIGN", tilt: "-5deg", top: "62%", left: "8%", delay: "0.9s" },
  { label: "OPS", tilt: "3deg", top: "58%", right: "9%", delay: "1.5s" },
] as const;

export default function Landing() {
  return (
    <main className="flex-1 relative overflow-hidden">
      <div className="hidden md:block">
        {FLOATING_TILES.map((tile) => (
          <span
            key={tile.label}
            className="chip floaty absolute select-none"
            style={{
              top: tile.top,
              left: "left" in tile ? tile.left : undefined,
              right: "right" in tile ? tile.right : undefined,
              ["--tilt" as string]: tile.tilt,
              animationDelay: tile.delay,
            }}
          >
            {tile.label}
          </span>
        ))}
      </div>

      <div className="absolute top-[18%] right-[22%] hidden lg:block text-peach text-7xl select-none floaty" style={{ ["--tilt" as string]: "12deg" }}>
        ✳
      </div>
      <div className="absolute bottom-[16%] left-[20%] hidden lg:block text-lavender text-6xl select-none floaty" style={{ ["--tilt" as string]: "-8deg", animationDelay: "0.8s" }}>
        ✳
      </div>

      <div className="max-w-3xl mx-auto px-6 pt-20 pb-16 md:pt-32 text-center relative">
        <p className="chip tilt-l-sm mb-8">knack ✳ learn AI by doing</p>

        <h1 className="text-5xl md:text-7xl font-black leading-[1.02] mb-6" style={{ letterSpacing: "-0.025em" }}>
          AI fluency for
          <br />
          your{" "}
          <span className="inline-block bg-lime tile px-3 py-1 tilt-r-sm">
            actual job
          </span>
        </h1>

        <p className="text-lg md:text-xl text-ink/70 max-w-xl mx-auto mb-10 font-medium">
          Not another video course. Knack builds lessons around your industry
          and your level, then makes you practice on real work scenarios with a
          coach that reads every word.
        </p>

        <Link href="/onboarding" className="btn-ink text-lg">
          Start learning
          <span aria-hidden>&rarr;&#xFE0E;</span>
        </Link>

        <div className="mt-20 grid md:grid-cols-3 gap-5 text-left">
          <div className="bg-peach tile p-6 tilt-l-sm pop-in" style={{ animationDelay: "0.1s" }}>
            <p className="text-3xl mb-3" aria-hidden>🎯</p>
            <h3 className="font-black text-lg mb-1">Built for you</h3>
            <p className="text-ink/70 font-medium text-sm">
              Every lesson is generated for your industry, your role, and where
              you are on your AI journey. A marketer and an accountant never
              see the same course.
            </p>
          </div>
          <div className="bg-lavender tile p-6 pop-in" style={{ animationDelay: "0.25s" }}>
            <p className="text-3xl mb-3" aria-hidden>🛠️</p>
            <h3 className="font-black text-lg mb-1">Learn by doing</h3>
            <p className="text-ink/70 font-medium text-sm">
              Short lessons, then straight into practice: real scenarios from
              your working life, graded with feedback that actually teaches.
            </p>
          </div>
          <div className="bg-sky tile p-6 tilt-r-sm pop-in" style={{ animationDelay: "0.4s" }}>
            <p className="text-3xl mb-3" aria-hidden>🔥</p>
            <h3 className="font-black text-lg mb-1">Actually fun</h3>
            <p className="text-ink/70 font-medium text-sm">
              Streaks, XP, and levels keep you coming back. Five minutes a day
              beats a weekend workshop you forget by Monday.
            </p>
          </div>
        </div>

        <p className="mt-16 text-sm font-semibold text-ink/40">
          Marketing track is live. Sales, HR, and Finance are next.
        </p>
      </div>
    </main>
  );
}
