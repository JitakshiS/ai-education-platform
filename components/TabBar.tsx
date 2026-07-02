import Link from "next/link";

const TABS = [
  { id: "learn", href: "/learn", label: "Learn", emoji: "🗺️" },
  { id: "studio", href: "/studio", label: "Studio", emoji: "🎛️" },
  { id: "profile", href: "/profile", label: "You", emoji: "✳" },
] as const;

export default function TabBar({ active }: { active: string }) {
  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-40 bg-card/90 backdrop-blur border-t border-ink/5"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="max-w-xl mx-auto flex">
        {TABS.map((tab) => (
          <Link
            key={tab.id}
            href={tab.href}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 text-xs font-bold transition-colors ${
              active === tab.id ? "text-ink" : "text-ink/35 hover:text-ink/60"
            }`}
          >
            <span
              className={`text-xl leading-none transition-transform ${
                active === tab.id ? "scale-110" : ""
              }`}
              aria-hidden
            >
              {tab.emoji}
            </span>
            {tab.label}
            <span
              className={`h-1 w-6 rounded-full ${
                active === tab.id ? "bg-lime" : "bg-transparent"
              }`}
            />
          </Link>
        ))}
      </div>
    </nav>
  );
}
