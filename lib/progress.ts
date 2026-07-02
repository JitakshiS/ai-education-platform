import type { Profile, Progress, Testimonial } from "./types";

const PROFILE_KEY = "knack.profile";
const PROGRESS_KEY = "knack.progress";
const TESTIMONIALS_KEY = "knack.testimonials";

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function loadProfile(): Profile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
}

export function saveProfile(profile: Profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function loadProgress(): Progress {
  const empty: Progress = {
    xp: 0,
    streak: 0,
    lastActiveDay: "",
    completed: [],
    completedMissions: [],
  };
  if (typeof window === "undefined") return empty;
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? (JSON.parse(raw) as Progress) : empty;
  } catch {
    return empty;
  }
}

export function completeLesson(lessonId: string, xpEarned: number): Progress {
  const progress = loadProgress();
  const today = todayKey();

  if (progress.lastActiveDay !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    progress.streak = progress.lastActiveDay === yesterday ? progress.streak + 1 : 1;
    progress.lastActiveDay = today;
  }

  if (!progress.completed.includes(lessonId)) {
    progress.completed.push(lessonId);
    progress.xp += xpEarned;
  }

  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  return progress;
}

export function completeMission(missionId: string, xpEarned: number): Progress {
  const progress = loadProgress();
  const today = todayKey();

  if (progress.lastActiveDay !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    progress.streak = progress.lastActiveDay === yesterday ? progress.streak + 1 : 1;
    progress.lastActiveDay = today;
  }

  progress.completedMissions = progress.completedMissions ?? [];
  if (!progress.completedMissions.includes(missionId)) {
    progress.completedMissions.push(missionId);
    progress.xp += xpEarned;
  }

  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  return progress;
}

export function resetProgress() {
  localStorage.removeItem(PROGRESS_KEY);
  localStorage.removeItem(TESTIMONIALS_KEY);
}

export function loadTestimonials(): Testimonial[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(TESTIMONIALS_KEY);
    return raw ? (JSON.parse(raw) as Testimonial[]) : [];
  } catch {
    return [];
  }
}

export function saveTestimonial(t: Testimonial) {
  const all = loadTestimonials();
  if (all.some((x) => x.missionId === t.missionId)) return;
  all.push(t);
  localStorage.setItem(TESTIMONIALS_KEY, JSON.stringify(all));
}

export function levelForXp(xp: number): { name: string; next: number } {
  if (xp < 150) return { name: "Explorer", next: 150 };
  if (xp < 350) return { name: "Practitioner", next: 350 };
  if (xp < 600) return { name: "Operator", next: 600 };
  if (xp < 950) return { name: "Fluent", next: 950 };
  return { name: "The Fixer", next: xp };
}
