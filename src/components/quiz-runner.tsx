"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { QuizSet } from "@/data/quiz";
import { getNoteTitle } from "@/lib/topic-linker";
import { useQuizProgress } from "@/hooks/use-quiz-progress";

export function QuizRunner({ quiz }: { quiz: QuizSet }) {
  const [answers, setAnswers] = React.useState<Record<string, number>>({});
  const [submitted, setSubmitted] = React.useState(false);
  const { addResult } = useQuizProgress();
  const savedRef = React.useRef(false);

  const total = quiz.questions.length;
  const answeredCount = Object.keys(answers).length;
  const score = submitted
    ? quiz.questions.reduce(
        (acc, q) => (answers[q.id] === q.answer ? acc + 1 : acc),
        0
      )
    : 0;
  const pct = submitted ? Math.round((score / total) * 100) : 0;

  // Track results in localStorage when submitted
  React.useEffect(() => {
    if (!submitted || savedRef.current) return;
    savedRef.current = true;
    const wrongQuestions = quiz.questions
      .filter((q) => answers[q.id] !== q.answer)
      .map((q) => ({
        questionId: q.id,
        topic: q.topic ?? "General",
        relatedNoteSlug: q.relatedNoteSlug,
      }));
    addResult({
      quizSlug: quiz.slug,
      score,
      total,
      wrongQuestions,
      timestamp: Date.now(),
    });
  }, [submitted, quiz, answers, score, total, addResult]);

  // Topic-based summary for wrong answers
  const topicSummary = React.useMemo(() => {
    if (!submitted) return [];
    const map = new Map<string, { wrong: number; total: number }>();
    for (const q of quiz.questions) {
      const topic = q.topic ?? "General";
      const entry = map.get(topic) ?? { wrong: 0, total: 0 };
      entry.total++;
      if (answers[q.id] !== q.answer) entry.wrong++;
      map.set(topic, entry);
    }
    return Array.from(map.entries())
      .filter(([, v]) => v.wrong > 0)
      .sort((a, b) => b[1].wrong - a[1].wrong)
      .map(([topic, v]) => ({ topic, ...v }));
  }, [submitted, quiz.questions, answers]);

  const select = (qid: string, idx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qid]: idx }));
  };

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
    savedRef.current = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button asChild variant="ghost" size="sm" className="gap-2">
          <Link href="/quiz">
            <ArrowLeft className="h-4 w-4" /> Danh sách quiz
          </Link>
        </Button>
        {submitted && (
          <Button variant="outline" size="sm" onClick={reset} className="gap-2">
            <RefreshCw className="h-4 w-4" /> Làm lại
          </Button>
        )}
      </div>

      <header className="space-y-2">
        <h1 className="text-2xl font-bold">{quiz.title}</h1>
        <p className="text-sm text-muted-foreground">{quiz.description}</p>
        {!submitted && (
          <div className="flex items-center gap-3 pt-1">
            <Progress value={(answeredCount / total) * 100} className="h-2 w-48" />
            <span className="text-xs text-muted-foreground">
              {answeredCount}/{total} đã trả lời
            </span>
          </div>
        )}
      </header>

      {submitted && (
        <Card className={cn(pct >= 70 ? "border-emerald-500/50" : "border-amber-500/50")}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {pct >= 70 ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              ) : (
                <XCircle className="h-5 w-5 text-amber-500" />
              )}
              Kết quả: {score}/{total} ({pct}%)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={pct} className="h-2" />
            <p className="mt-3 text-sm text-muted-foreground">
              {pct >= 70
                ? "Tốt! Bạn đã nắm vững phần này. Hãy xem lại các câu sai (nếu có) bên dưới."
                : "Cần ôn thêm phần này. Kiểm tra giải thích từng câu để ghi nhớ."}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Topic-based summary after quiz */}
      {submitted && topicSummary.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Phân tích theo chủ đề</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {topicSummary.map((t) => (
                <div
                  key={t.topic}
                  className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
                >
                  <span className="font-medium">{t.topic}</span>
                  <Badge
                    variant={t.wrong === 0 ? "secondary" : "destructive"}
                  >
                    Sai {t.wrong}/{t.total}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <ol className="space-y-4">
        {quiz.questions.map((q, i) => {
          const picked = answers[q.id];
          const isWrongAnswer = submitted && picked !== q.answer;
          return (
            <li key={q.id}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Câu {i + 1}. {q.question}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {q.options.map((opt, idx) => {
                    const isPicked = picked === idx;
                    const isCorrect = submitted && idx === q.answer;
                    const isWrong = submitted && isPicked && idx !== q.answer;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => select(q.id, idx)}
                        className={cn(
                          "flex w-full items-start gap-3 rounded-md border px-3 py-2 text-left text-sm transition-colors",
                          !submitted && "hover:border-primary/50 hover:bg-accent/40 cursor-pointer",
                          isPicked && !submitted && "border-primary bg-primary/5",
                          isCorrect && "border-emerald-500 bg-emerald-500/10",
                          isWrong && "border-red-500 bg-red-500/10"
                        )}
                        disabled={submitted}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                            isPicked && !submitted && "border-primary text-primary",
                            isCorrect && "border-emerald-500 text-emerald-500",
                            isWrong && "border-red-500 text-red-500"
                          )}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="flex-1">{opt}</span>
                      </button>
                    );
                  })}
                  {submitted && (
                    <div className="mt-2 rounded-md bg-muted px-3 py-2 text-sm">
                      <span className="font-semibold">Giải thích: </span>
                      {q.explanation}
                    </div>
                  )}
                  {/* "Xem note liên quan" link for wrong answers */}
                  {isWrongAnswer && q.relatedNoteSlug && (
                    <Link
                      href={`/notes/${q.relatedNoteSlug}`}
                      className="mt-1 inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                    >
                      <BookOpen className="h-4 w-4" />
                      Xem note: {getNoteTitle(q.relatedNoteSlug) ?? q.relatedNoteSlug}
                    </Link>
                  )}
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ol>

      {!submitted && (
        <div className="flex justify-end">
          <Button
            size="lg"
            onClick={() => {
              if (answeredCount < total) {
                if (
                  !confirm(
                    `Bạn chưa trả lời ${total - answeredCount}/${total} câu. Vẫn nộp?`
                  )
                )
                  return;
              }
              setSubmitted(true);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Nộp bài
          </Button>
        </div>
      )}
    </div>
  );
}
