"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { quizSets } from "@/data/quiz";
import { EXAM_DOMAINS, type ExamDomain } from "@/data/notes";
import { useQuizProgress } from "@/hooks/use-quiz-progress";
import { cn } from "@/lib/utils";

type DomainFilter = "All" | 1 | 2 | 3 | 4;

export function QuizIndex() {
  const [domain, setDomain] = React.useState<DomainFilter>("All");
  const { results, hydrated, getResultsForQuiz } = useQuizProgress();

  const filtered = React.useMemo(() => {
    if (domain === "All") return quizSets;
    return quizSets.filter((q) =>
      q.questions.some((question) => question.domain === domain)
    );
  }, [domain]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Quiz ôn luyện</h1>
        <p className="text-sm text-muted-foreground">
          Chọn một bộ quiz theo chủ đề để kiểm tra. Kết quả chỉ hiển thị sau khi bạn nộp bài.
        </p>
      </div>

      {/* Domain filter tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {(["All", 1, 2, 3, 4] as const).map((d) => (
          <button
            key={d}
            onClick={() => setDomain(d)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs transition-colors",
              domain === d
                ? "border-primary bg-primary text-primary-foreground"
                : "hover:bg-accent"
            )}
          >
            {d === "All"
              ? "Tất cả"
              : `D${d} · ${EXAM_DOMAINS[d as ExamDomain].short}`}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((q) => {
          const quizResults = hydrated ? getResultsForQuiz(q.slug) : [];
          const lastResult = quizResults.length > 0 ? quizResults[quizResults.length - 1] : null;
          const lastPct = lastResult ? Math.round((lastResult.score / lastResult.total) * 100) : null;

          // Difficulty distribution
          const easy = q.questions.filter((x) => x.difficulty === "easy").length;
          const medium = q.questions.filter((x) => x.difficulty === "medium").length;
          const hard = q.questions.filter((x) => x.difficulty === "hard").length;

          return (
            <Link key={q.slug} href={`/quiz/${q.slug}`} className="group">
              <Card className="h-full transition-colors hover:border-primary/50 hover:bg-accent/40">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg">{q.title}</CardTitle>
                    <Badge variant="secondary">{q.questions.length} câu</Badge>
                  </div>
                  <CardDescription>{q.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {/* Difficulty distribution */}
                  <div className="flex flex-wrap gap-1">
                    {easy > 0 && (
                      <Badge variant="outline" className="text-[10px] text-emerald-600 border-emerald-300">
                        Dễ {easy}
                      </Badge>
                    )}
                    {medium > 0 && (
                      <Badge variant="outline" className="text-[10px] text-amber-600 border-amber-300">
                        TB {medium}
                      </Badge>
                    )}
                    {hard > 0 && (
                      <Badge variant="outline" className="text-[10px] text-red-600 border-red-300">
                        Khó {hard}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    {hydrated && lastPct !== null ? (
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <CheckCircle2 className="h-3 w-3" />
                        Lần cuối: {lastPct}%
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:underline">
                      Bắt đầu <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-sm text-muted-foreground">
          Không có quiz nào cho domain này.
        </p>
      )}
    </div>
  );
}
