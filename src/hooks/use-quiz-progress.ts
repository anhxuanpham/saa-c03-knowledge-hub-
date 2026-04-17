"use client";

import * as React from "react";

const KEY = "saa-quiz-results";

export interface QuizResult {
  quizSlug: string;
  score: number;
  total: number;
  wrongQuestions: {
    questionId: string;
    topic: string;
    relatedNoteSlug?: string;
  }[];
  timestamp: number;
}

function load(): QuizResult[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as QuizResult[]) : [];
  } catch {
    return [];
  }
}

function save(results: QuizResult[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(results));
}

export function useQuizProgress() {
  const [results, setResults] = React.useState<QuizResult[]>([]);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setResults(load());
    setHydrated(true);
  }, []);

  const addResult = React.useCallback((result: QuizResult) => {
    setResults((prev) => {
      const next = [...prev, result];
      save(next);
      return next;
    });
  }, []);

  const getResultsForQuiz = React.useCallback(
    (slug: string) => results.filter((r) => r.quizSlug === slug),
    [results]
  );

  return { results, hydrated, addResult, getResultsForQuiz };
}
