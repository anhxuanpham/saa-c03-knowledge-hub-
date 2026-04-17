"use client";

import * as React from "react";

export type CardGrade = "again" | "hard" | "good" | "easy";

export interface CardState {
  id: string;
  due: number;
  interval: number;
  ease: number;
  reps: number;
  lapses: number;
}

const STORAGE_KEY = "saa-flashcards-v1";

function load(): Record<string, CardState> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, CardState>) : {};
  } catch {
    return {};
  }
}

function save(state: Record<string, CardState>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const DAY = 24 * 60 * 60 * 1000;

export function grade(
  state: CardState | undefined,
  g: CardGrade,
  now = Date.now()
): CardState {
  const prev: CardState =
    state ??
    ({
      id: "",
      due: now,
      interval: 0,
      ease: 2.5,
      reps: 0,
      lapses: 0,
    } as CardState);

  let ease = prev.ease;
  let interval = prev.interval;
  let reps = prev.reps;
  let lapses = prev.lapses;

  switch (g) {
    case "again":
      lapses += 1;
      reps = 0;
      interval = 0;
      ease = Math.max(1.3, ease - 0.2);
      break;
    case "hard":
      reps += 1;
      ease = Math.max(1.3, ease - 0.15);
      interval = reps === 1 ? 1 : Math.round(Math.max(1, prev.interval) * 1.2);
      break;
    case "good":
      reps += 1;
      if (reps === 1) interval = 1;
      else if (reps === 2) interval = 3;
      else interval = Math.round(Math.max(1, prev.interval) * ease);
      break;
    case "easy":
      reps += 1;
      ease = ease + 0.15;
      if (reps === 1) interval = 3;
      else interval = Math.round(Math.max(1, prev.interval) * ease * 1.3);
      break;
  }

  return {
    id: prev.id,
    ease,
    reps,
    lapses,
    interval,
    due: now + interval * DAY,
  };
}

export function useFlashcards() {
  const [states, setStates] = React.useState<Record<string, CardState>>({});
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setStates(load());
    setHydrated(true);
  }, []);

  const review = React.useCallback((id: string, g: CardGrade) => {
    setStates((prev) => {
      const next = { ...prev, [id]: { ...grade(prev[id], g), id } };
      save(next);
      return next;
    });
  }, []);

  const resetAll = React.useCallback(() => {
    setStates({});
    save({});
  }, []);

  const resetOne = React.useCallback((id: string) => {
    setStates((prev) => {
      const next = { ...prev };
      delete next[id];
      save(next);
      return next;
    });
  }, []);

  return { states, hydrated, review, resetAll, resetOne };
}

export function categorize(
  cards: { id: string }[],
  states: Record<string, CardState>,
  now = Date.now()
) {
  const newCards: string[] = [];
  const dueCards: string[] = [];
  const learnedCards: string[] = [];
  for (const c of cards) {
    const s = states[c.id];
    if (!s) newCards.push(c.id);
    else if (s.due <= now) dueCards.push(c.id);
    else learnedCards.push(c.id);
  }
  return { newCards, dueCards, learnedCards };
}
