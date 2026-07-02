import type { Profile, Progress } from "./types";

const PROFILE_KEY = "knack.profile";
const PROGRESS_KEY = "knack.progress";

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
}

export function levelForXp(xp: number): { name: string; next: number } {
  if (xp < 150) return { name: "Explorer", next: 150 };
  if (xp < 350) return { name: "Practitioner", next: 350 };
  if (xp < 560) return { name: "Operator", next: 560 };
  return { name: "Fluent", next: xp };
}
