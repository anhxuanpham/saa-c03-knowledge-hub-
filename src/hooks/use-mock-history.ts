"use client";

import * as React from "react";
import type { ExamDomain } from "@/data/notes";

const KEY = "saa-mock-history";

export interface MockHistoryEntry {
  timestamp: number;
  score: number;
  total: number;
  scaledScore: number;
  passed: boolean;
  domainScores: Record<ExamDomain, { correct: number; total: number }>;
}

function load(): MockHistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as MockHistoryEntry[]) : [];
  } catch {
    return [];
  }
}

function save(entries: MockHistoryEntry[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(entries));
}

export function useMockHistory() {
  const [history, setHistory] = React.useState<MockHistoryEntry[]>([]);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setHistory(load());
    setHydrated(true);
  }, []);

  const addEntry = React.useCallback((entry: MockHistoryEntry) => {
    setHistory((prev) => {
      const next = [...prev, entry];
      save(next);
      return next;
    });
  }, []);

  return { history, hydrated, addEntry };
}
