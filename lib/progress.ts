"use client";

const STORAGE_KEY = "driften-progress";

export interface Progress {
  gelezen: number[];
  quizScore: number | null;
  lastVisited: number | null;
}

const defaultProgress: Progress = {
  gelezen: [],
  quizScore: null,
  lastVisited: null,
};

export function getProgress(): Progress {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    return { ...defaultProgress, ...JSON.parse(raw) };
  } catch {
    return defaultProgress;
  }
}

function save(p: Progress) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

export function markGelezen(id: number) {
  const p = getProgress();
  if (!p.gelezen.includes(id)) {
    p.gelezen = [...p.gelezen, id];
  }
  p.lastVisited = id;
  save(p);
}

export function setQuizScore(score: number) {
  const p = getProgress();
  p.quizScore = score;
  save(p);
}

export function setLastVisited(id: number) {
  const p = getProgress();
  p.lastVisited = id;
  save(p);
}

export function resetProgress() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
