"use client";

import Link from "next/link";
import { AlertTriangle, BookOpen, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { WeakAreaReport } from "@/lib/weak-area-analyzer";
import { getDomainLabel } from "@/lib/weak-area-analyzer";
import type { ExamDomain } from "@/data/notes";

export function WeakAreaReportCard({ report }: { report: WeakAreaReport }) {
  return (
    <div className="space-y-4">
      {/* Domain breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <TrendingDown className="h-4 w-4" /> Phân tích theo domain
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {report.domainBreakdown.map((d) => (
            <div key={d.domain} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span>{getDomainLabel(d.domain as ExamDomain)}</span>
                <span className="flex items-center gap-2">
                  <span className="font-medium">
                    {d.correct}/{d.total} ({d.percentage}%)
                  </span>
                  <Badge
                    variant={
                      d.status === "strong"
                        ? "secondary"
                        : d.status === "needs-work"
                        ? "outline"
                        : "destructive"
                    }
                    className="text-[10px]"
                  >
                    {d.status === "strong"
                      ? "Tốt"
                      : d.status === "needs-work"
                      ? "Cần ôn"
                      : "Yếu"}
                  </Badge>
                </span>
              </div>
              <Progress
                value={d.percentage}
                className={cn(
                  "h-1.5",
                  d.status === "weak" && "[&>div]:bg-rose-500",
                  d.status === "needs-work" && "[&>div]:bg-amber-500"
                )}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Weak topics */}
      {report.weakTopics.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertTriangle className="h-4 w-4 text-amber-500" /> Chủ đề cần ôn lại
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {report.weakTopics.map((t) => (
                <div
                  key={t.topic}
                  className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
                >
                  <div>
                    <span className="font-medium">{t.topic}</span>
                    <span className="ml-2 text-xs text-muted-foreground">
                      ({getDomainLabel(t.domain as ExamDomain)})
                    </span>
                  </div>
                  <Badge variant="destructive">
                    Sai {t.wrongCount}/{t.totalInExam}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recommended notes */}
      {report.recommendedNotes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BookOpen className="h-4 w-4 text-primary" /> Gợi ý ôn tập
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {report.recommendedNotes.map((n) => (
                <Link
                  key={n.slug}
                  href={`/notes/${n.slug}`}
                  className="flex items-start gap-3 rounded-md border p-3 text-sm transition-colors hover:border-primary/50 hover:bg-accent/40"
                >
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <div className="font-medium">{n.title}</div>
                    <div className="text-xs text-muted-foreground">{n.reason}</div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
