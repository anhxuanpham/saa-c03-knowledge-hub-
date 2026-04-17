"use client";

import * as React from "react";
import { CheckCircle2, Circle, Map } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { roadmapChapters, totalTopics } from "@/lib/course";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export function RoadmapView() {
  const { map, toggle, reset, mounted } = useProgress();
  const [q, setQ] = React.useState("");
  const [openValues, setOpenValues] = React.useState<string[]>([
    roadmapChapters[0]?.slug ?? "",
  ]);

  const filtered = React.useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return roadmapChapters;
    return roadmapChapters
      .map((c) => ({
        ...c,
        topics: c.topics.filter(
          (t) =>
            t.title.toLowerCase().includes(query) ||
            t.hint.toLowerCase().includes(query) ||
            c.title.toLowerCase().includes(query)
        ),
      }))
      .filter((c) => c.topics.length > 0 || c.title.toLowerCase().includes(query));
  }, [q]);

  React.useEffect(() => {
    if (q.trim()) setOpenValues(filtered.map((c) => c.slug));
  }, [q, filtered]);

  const doneCount = Object.values(map).filter(Boolean).length;
  const pct = totalTopics ? Math.round((doneCount / totalTopics) * 100) : 0;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Map className="h-3.5 w-3.5" /> Roadmap
          </div>
          <h1 className="text-2xl font-bold">Dàn ý kiến thức SAA-C03</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Bản đồ kiến thức tham chiếu cho kỳ thi. Đây <strong>không phải khoá
            học</strong>, chỉ là checklist các chủ đề cần nắm. Tick ✓ các mục bạn đã
            tự tin, bỏ tick khi muốn ôn lại. Chi tiết kiến thức xem ở{" "}
            <a className="text-primary hover:underline" href="/notes">
              Ghi chú
            </a>
            .
          </p>
        </div>
        <Input
          placeholder="Lọc theo từ khoá..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="md:w-72"
        />
      </header>

      <div className="flex flex-wrap items-center gap-3 rounded-md border bg-card p-3 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Đã nắm:</span>
          <span className="font-semibold">
            {mounted ? `${doneCount}/${totalTopics}` : `—/${totalTopics}`}
          </span>
        </div>
        <Progress value={mounted ? pct : 0} className="h-2 flex-1 min-w-40" />
        <span className="text-xs text-muted-foreground">
          {mounted ? `${pct}%` : ""}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            if (confirm("Reset tất cả check ✓? Không thể hoàn tác.")) reset();
          }}
        >
          Reset
        </Button>
      </div>

      <Accordion
        type="multiple"
        value={openValues}
        onValueChange={(v) => setOpenValues(v as string[])}
        className="rounded-lg border bg-card"
      >
        {filtered.map((chapter) => {
          const done = chapter.topics.filter((t) => map[t.id]).length;
          const total = chapter.topics.length;
          const cpct = total ? Math.round((done / total) * 100) : 0;
          return (
            <AccordionItem
              key={chapter.slug}
              value={chapter.slug}
              className="border-b last:border-b-0 px-4"
            >
              <AccordionTrigger className="hover:no-underline">
                <div className="flex flex-1 items-start gap-3 pr-3">
                  <Badge variant="outline" className="mt-0.5 shrink-0">
                    {chapter.order}
                  </Badge>
                  <div className="flex-1 text-left">
                    <div className="font-medium leading-snug">{chapter.title}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span>
                        {mounted ? `${done}/${total}` : `${total}`} mục
                      </span>
                      <Progress
                        value={mounted ? cpct : 0}
                        className="h-1.5 w-24"
                      />
                      <span>{mounted ? `${cpct}%` : ""}</span>
                    </div>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="divide-y">
                  {chapter.topics.map((t) => {
                    const isDone = !!map[t.id];
                    return (
                      <li
                        key={t.id}
                        className="flex items-start gap-3 py-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => toggle(t.id)}
                          className="mt-0.5 shrink-0 cursor-pointer"
                          aria-label={isDone ? "Bỏ đánh dấu" : "Đánh dấu đã nắm"}
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                          ) : (
                            <Circle className="h-5 w-5 text-muted-foreground" />
                          )}
                        </button>
                        <div className="flex-1 space-y-1">
                          <div
                            className={cn(
                              "text-sm",
                              isDone && "text-muted-foreground line-through"
                            )}
                          >
                            {t.title}
                          </div>
                          {t.hint && (
                            <div className="text-xs text-muted-foreground line-clamp-2">
                              {t.hint}
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
