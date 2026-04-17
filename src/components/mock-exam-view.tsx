"use client";

import * as React from "react";
import Link from "next/link";
import { Timer, CheckCircle2, XCircle, Play, RefreshCw, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MOCK_POOL, type MockQuestion } from "@/data/mock-exam";
import { EXAM_DOMAINS, type ExamDomain } from "@/data/notes";
import { cn } from "@/lib/utils";
import { analyzeWeakAreas } from "@/lib/weak-area-analyzer";
import { WeakAreaReportCard } from "@/components/weak-area-report";
import { useMockHistory } from "@/hooks/use-mock-history";
import { getNoteTitle } from "@/lib/topic-linker";

const TOTAL_QUESTIONS = 65;
const TIME_LIMIT_MIN = 130;
const PASSING_SCORE = 720; // AWS scale 100-1000, pass 720

interface ExamState {
  questions: MockQuestion[];
  answers: (number | null)[];
  flagged: boolean[];
  startedAt: number;
  current: number;
  submitted: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickByDomain(): MockQuestion[] {
  const perDomain: Record<ExamDomain, number> = { 1: 20, 2: 17, 3: 15, 4: 13 };
  const out: MockQuestion[] = [];
  for (const d of [1, 2, 3, 4] as ExamDomain[]) {
    const pool = shuffle(MOCK_POOL.filter((q) => q.domain === d));
    const need = Math.min(perDomain[d], pool.length);
    out.push(...pool.slice(0, need));
  }
  if (out.length < TOTAL_QUESTIONS) {
    const extra = shuffle(MOCK_POOL.filter((q) => !out.includes(q))).slice(
      0,
      TOTAL_QUESTIONS - out.length
    );
    out.push(...extra);
  }
  return shuffle(out).slice(0, TOTAL_QUESTIONS);
}

export function MockExamView() {
  const [state, setState] = React.useState<ExamState | null>(null);
  const [now, setNow] = React.useState(() => Date.now());

  React.useEffect(() => {
    if (!state || state.submitted) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [state]);

  const start = () => {
    const qs = pickByDomain();
    setState({
      questions: qs,
      answers: new Array(qs.length).fill(null),
      flagged: new Array(qs.length).fill(false),
      startedAt: Date.now(),
      current: 0,
      submitted: false,
    });
  };

  if (!state) return <MockIntro onStart={start} />;

  const elapsedMs = now - state.startedAt;
  const remainingMs = Math.max(0, TIME_LIMIT_MIN * 60 * 1000 - elapsedMs);
  const timeUp = remainingMs === 0;

  if (timeUp && !state.submitted) {
    setTimeout(() => setState({ ...state, submitted: true }), 0);
  }

  if (state.submitted) {
    return <MockResult state={state} onRestart={start} />;
  }

  const q = state.questions[state.current];
  const answered = state.answers.filter((a) => a !== null).length;

  const select = (idx: number) => {
    const answers = [...state.answers];
    answers[state.current] = idx;
    setState({ ...state, answers });
  };

  const flag = () => {
    const flagged = [...state.flagged];
    flagged[state.current] = !flagged[state.current];
    setState({ ...state, flagged });
  };

  const goto = (i: number) =>
    setState({ ...state, current: Math.max(0, Math.min(state.questions.length - 1, i)) });

  const submit = () => setState({ ...state, submitted: true });

  const minutes = Math.floor(remainingMs / 60000);
  const seconds = Math.floor((remainingMs % 60000) / 1000);

  return (
    <div className="space-y-4">
      <Card className="sticky top-16 z-10">
        <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Timer className={cn("h-4 w-4", minutes < 10 ? "text-rose-600" : "text-muted-foreground")} />
            <span className={cn("font-mono text-lg font-bold", minutes < 10 && "text-rose-600")}>
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>
              Đã trả lời: <b className="text-foreground">{answered}</b>/{state.questions.length}
            </span>
            <span>
              Đánh dấu:{" "}
              <b className="text-foreground">
                {state.flagged.filter(Boolean).length}
              </b>
            </span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={flag}>
              {state.flagged[state.current] ? "Bỏ đánh dấu" : "Đánh dấu review"}
            </Button>
            <Button size="sm" onClick={submit}>
              Nộp bài
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <div>
              <Badge variant="outline" className="mr-2 text-[10px]">
                Q{state.current + 1}
              </Badge>
              <Badge variant="secondary" className="text-[10px]">
                {EXAM_DOMAINS[q.domain].short}
              </Badge>
              {state.flagged[state.current] && (
                <Badge className="ml-2 text-[10px]">flagged</Badge>
              )}
            </div>
          </div>
          <CardTitle className="pt-2 text-base font-medium leading-snug">
            {q.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {q.options.map((opt, i) => {
            const chosen = state.answers[state.current] === i;
            return (
              <button
                key={i}
                onClick={() => select(i)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-md border p-3 text-left text-sm transition-colors",
                  chosen ? "border-primary bg-primary/10" : "hover:bg-accent/50"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                    chosen && "border-primary bg-primary text-primary-foreground"
                  )}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={() => goto(state.current - 1)} disabled={state.current === 0}>
          ← Trước
        </Button>
        <Button
          variant="outline"
          onClick={() => goto(state.current + 1)}
          disabled={state.current === state.questions.length - 1}
        >
          Sau →
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Bản đồ câu hỏi</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-10 gap-1.5 md:grid-cols-13">
            {state.questions.map((_, i) => {
              const isCurrent = i === state.current;
              const hasAnswer = state.answers[i] !== null;
              const isFlagged = state.flagged[i];
              return (
                <button
                  key={i}
                  onClick={() => goto(i)}
                  className={cn(
                    "relative h-8 rounded border text-xs font-medium transition-colors",
                    isCurrent && "border-primary ring-2 ring-primary",
                    hasAnswer && !isCurrent && "border-emerald-500 bg-emerald-500/20",
                    !hasAnswer && !isCurrent && "hover:bg-accent/50"
                  )}
                >
                  {i + 1}
                  {isFlagged && (
                    <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-amber-500" />
                  )}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function MockIntro({ onStart }: { onStart: () => void }) {
  const poolByDomain = React.useMemo(() => {
    const map: Record<ExamDomain, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };
    for (const q of MOCK_POOL) map[q.domain]++;
    return map;
  }, []);

  return (
    <Card>
      <CardHeader>
        <div className="mb-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Timer className="h-3.5 w-3.5" /> Mock Exam
        </div>
        <CardTitle>Thi thử SAA-C03: 65 câu / 130 phút</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <ul className="space-y-1 text-muted-foreground">
          <li>• Thời gian thật: 130 phút cho 65 câu.</li>
          <li>• Pass ≈ 720/1000 (72% ~ 47/65 câu đúng).</li>
          <li>• Tỷ lệ domain chuẩn AWS: Secure 30% · Resilient 26% · Performance 24% · Cost 20%.</li>
          <li>• Có flag câu để review sau; có bản đồ câu hỏi.</li>
        </ul>

        <div className="grid grid-cols-4 gap-3 text-center">
          {([1, 2, 3, 4] as ExamDomain[]).map((d) => (
            <div key={d} className="rounded-md border p-3">
              <div className="text-xs text-muted-foreground">
                D{d} · {EXAM_DOMAINS[d].short}
              </div>
              <div className="text-2xl font-bold">{poolByDomain[d]}</div>
              <div className="text-[10px] text-muted-foreground">câu trong pool</div>
            </div>
          ))}
        </div>

        <Button size="lg" className="gap-2" onClick={onStart}>
          <Play className="h-4 w-4" /> Bắt đầu thi thử
        </Button>
      </CardContent>
    </Card>
  );
}

function MockResult({ state, onRestart }: { state: ExamState; onRestart: () => void }) {
  const { addEntry } = useMockHistory();
  const savedRef = React.useRef(false);

  const correct = state.questions.reduce(
    (acc, q, i) => acc + (state.answers[i] === q.answer ? 1 : 0),
    0
  );
  const total = state.questions.length;
  const scaled = Math.round(100 + (correct / total) * 900);
  const passed = scaled >= PASSING_SCORE;

  const byDomain = state.questions.reduce(
    (acc, q, i) => {
      const d = q.domain;
      acc[d] ??= { correct: 0, total: 0 };
      acc[d].total++;
      if (state.answers[i] === q.answer) acc[d].correct++;
      return acc;
    },
    {} as Record<ExamDomain, { correct: number; total: number }>
  );

  const pct = Math.round((correct / total) * 100);

  // Weak area analysis
  const weakReport = React.useMemo(
    () => analyzeWeakAreas(state.questions, state.answers),
    [state.questions, state.answers]
  );

  // Save to mock history
  React.useEffect(() => {
    if (savedRef.current) return;
    savedRef.current = true;
    addEntry({
      timestamp: Date.now(),
      score: correct,
      total,
      scaledScore: scaled,
      passed,
      domainScores: byDomain as Record<ExamDomain, { correct: number; total: number }>,
    });
  }, [addEntry, correct, total, scaled, passed, byDomain]);

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {passed ? (
              <>
                <CheckCircle2 className="h-6 w-6 text-emerald-600" /> PASS — {scaled}/1000
              </>
            ) : (
              <>
                <XCircle className="h-6 w-6 text-rose-600" /> FAIL — {scaled}/1000
              </>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Progress value={pct} />
            <div className="mt-2 text-sm text-muted-foreground">
              Đúng {correct}/{total} ({pct}%). Pass line: {PASSING_SCORE}/1000.
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {([1, 2, 3, 4] as ExamDomain[]).map((d) => {
              const s = byDomain[d] ?? { correct: 0, total: 0 };
              const p = s.total ? Math.round((s.correct / s.total) * 100) : 0;
              return (
                <div key={d} className="rounded-md border p-3">
                  <div className="text-xs text-muted-foreground">
                    D{d} · {EXAM_DOMAINS[d].short} ({EXAM_DOMAINS[d].weight}%)
                  </div>
                  <div className="text-2xl font-bold">
                    {s.correct}/{s.total}
                  </div>
                  <Progress value={p} className="mt-1 h-1.5" />
                </div>
              );
            })}
          </div>
          <Button onClick={onRestart} variant="outline" className="gap-2">
            <RefreshCw className="h-4 w-4" /> Làm lại (đề mới)
          </Button>
        </CardContent>
      </Card>

      {/* Weak area analysis */}
      <WeakAreaReportCard report={weakReport} />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Xem lại đáp án</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {state.questions.map((q, i) => {
            const userAns = state.answers[i];
            const ok = userAns === q.answer;
            return (
              <div
                key={q.id}
                className={cn(
                  "rounded-md border p-3 text-sm",
                  ok ? "border-emerald-500/40 bg-emerald-500/5" : "border-rose-500/40 bg-rose-500/5"
                )}
              >
                <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
                  <Badge variant="outline">Q{i + 1}</Badge>
                  <Badge variant="secondary">{EXAM_DOMAINS[q.domain].short}</Badge>
                  {ok ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5 text-rose-600" />
                  )}
                </div>
                <div className="mb-2 font-medium">{q.question}</div>
                <ul className="space-y-1">
                  {q.options.map((opt, j) => (
                    <li
                      key={j}
                      className={cn(
                        "rounded px-2 py-1",
                        j === q.answer && "bg-emerald-500/20 font-medium",
                        j === userAns && j !== q.answer && "bg-rose-500/20 line-through"
                      )}
                    >
                      <b className="mr-2">{String.fromCharCode(65 + j)}.</b>
                      {opt}
                    </li>
                  ))}
                </ul>
                <div className="mt-2 text-xs text-muted-foreground">
                  <b>Giải thích:</b> {q.explanation}
                </div>
                {/* Link to related note for wrong answers */}
                {!ok && q.relatedNoteSlug && (
                  <Link
                    href={`/notes/${q.relatedNoteSlug}`}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Xem note: {getNoteTitle(q.relatedNoteSlug) ?? q.relatedNoteSlug}
                  </Link>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
