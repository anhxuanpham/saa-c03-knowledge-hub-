"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Brain, GraduationCap, StickyNote, Timer, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useQuizProgress } from "@/hooks/use-quiz-progress";
import { useMockHistory } from "@/hooks/use-mock-history";
import { useFlashcards, categorize } from "@/hooks/use-flashcards";
import { ALL_CARDS } from "@/data/flashcards";
import { EXAM_DOMAINS, type ExamDomain } from "@/data/notes";

const NOTES_READ_KEY = "saa-notes-read";

function getNotesReadCount(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = localStorage.getItem(NOTES_READ_KEY);
    return raw ? (JSON.parse(raw) as string[]).length : 0;
  } catch {
    return 0;
  }
}

export function StudyDashboard() {
  const { results, hydrated: quizHydrated } = useQuizProgress();
  const { history, hydrated: mockHydrated } = useMockHistory();
  const { states, hydrated: flashHydrated } = useFlashcards();
  const [notesRead, setNotesRead] = React.useState(0);

  React.useEffect(() => {
    setNotesRead(getNotesReadCount());
  }, []);

  const hydrated = quizHydrated && mockHydrated && flashHydrated;

  // Quiz stats
  const quizAttempts = results.length;
  const avgQuizScore =
    quizAttempts > 0
      ? Math.round(results.reduce((s, r) => s + (r.score / r.total) * 100, 0) / quizAttempts)
      : 0;

  // Mock stats
  const latestMock = history.length > 0 ? history[history.length - 1] : null;

  // Flashcard stats
  const { dueCards, learnedCards } = categorize(ALL_CARDS, states);
  const totalReviewed = Object.keys(states).length;

  // Weak domains from latest mock
  const weakDomains: { domain: ExamDomain; pct: number }[] = React.useMemo(() => {
    if (!latestMock) return [];
    return ([1, 2, 3, 4] as ExamDomain[])
      .map((d) => {
        const ds = latestMock.domainScores[d];
        return { domain: d, pct: ds && ds.total > 0 ? Math.round((ds.correct / ds.total) * 100) : 0 };
      })
      .sort((a, b) => a.pct - b.pct)
      .slice(0, 3);
  }, [latestMock]);

  // Weakest domain for CTA
  const weakestDomain = weakDomains.length > 0 ? weakDomains[0].domain : 1;

  if (!hydrated) {
    return (
      <section className="rounded-xl border bg-card p-6">
        <div className="h-24 animate-pulse rounded-md bg-muted" />
      </section>
    );
  }

  const hasData = quizAttempts > 0 || history.length > 0 || totalReviewed > 0 || notesRead > 0;

  if (!hasData) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Tiến độ ôn tập</h2>

      {/* 4 stat cards */}
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <GraduationCap className="h-4 w-4" /> Quiz Score
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{quizAttempts > 0 ? `${avgQuizScore}%` : "—"}</div>
            <p className="text-xs text-muted-foreground">{quizAttempts} lần làm quiz</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Timer className="h-4 w-4" /> Mock Score
            </div>
          </CardHeader>
          <CardContent>
            {latestMock ? (
              <>
                <div className="text-2xl font-bold">{latestMock.scaledScore}/1000</div>
                <Badge variant={latestMock.passed ? "success" : "destructive"} className="mt-1">
                  {latestMock.passed ? "PASS" : "FAIL"}
                </Badge>
              </>
            ) : (
              <>
                <div className="text-2xl font-bold">—</div>
                <p className="text-xs text-muted-foreground">Chưa thi mock</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Brain className="h-4 w-4" /> Flashcards Due
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dueCards.length}</div>
            <p className="text-xs text-muted-foreground">
              {totalReviewed}/{ALL_CARDS.length} đã ôn · {learnedCards.length} thuộc
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <StickyNote className="h-4 w-4" /> Notes Read
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notesRead}</div>
            <p className="text-xs text-muted-foreground">ghi chú đã đọc</p>
          </CardContent>
        </Card>
      </div>

      {/* Weak areas + CTA */}
      {weakDomains.length > 0 && (
        <div className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <AlertTriangle className="h-4 w-4 text-amber-500" /> Điểm yếu cần cải thiện
            </div>
            <div className="flex flex-wrap gap-3">
              {weakDomains.map(({ domain, pct }) => (
                <div key={domain} className="space-y-1">
                  <div className="text-xs text-muted-foreground">
                    D{domain} · {EXAM_DOMAINS[domain].short}
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={pct} className="h-1.5 w-20" />
                    <span className="text-xs font-medium">{pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Button asChild size="sm">
            <Link href={`/notes?d=${weakestDomain}`}>
              Tiếp tục ôn <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      )}
    </section>
  );
}
