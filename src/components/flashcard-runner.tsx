"use client";

import * as React from "react";
import Link from "next/link";
import { Brain, RotateCcw, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { Flashcard } from "@/data/flashcards";
import {
  useFlashcards,
  categorize,
  type CardGrade,
} from "@/hooks/use-flashcards";
import { cn } from "@/lib/utils";
import { findNotesForTopic, getNoteTitle } from "@/lib/topic-linker";
import {
  TopicSuggestions,
  type TopicSuggestion,
} from "@/components/topic-suggestion";

export function FlashcardRunner({
  title,
  summary,
  cards,
}: {
  title: string;
  summary: string;
  cards: Flashcard[];
}) {
  const { states, hydrated, review, resetAll } = useFlashcards();
  const [showBack, setShowBack] = React.useState(false);
  const [sessionOrder, setSessionOrder] = React.useState<string[]>([]);
  const [sessionIdx, setSessionIdx] = React.useState(0);
  const [sessionStats, setSessionStats] = React.useState({
    again: 0,
    hard: 0,
    good: 0,
    easy: 0,
  });
  // Track struggling cards by id for topic suggestions
  const [strugglingIds, setStrugglingIds] = React.useState<
    { id: string; grade: "again" | "hard" }[]
  >([]);

  const { newCards, dueCards, learnedCards } = React.useMemo(
    () => categorize(cards, states),
    [cards, states]
  );

  const startSession = React.useCallback(() => {
    const order = [...dueCards, ...newCards].slice(0, 30);
    setSessionOrder(order);
    setSessionIdx(0);
    setShowBack(false);
    setSessionStats({ again: 0, hard: 0, good: 0, easy: 0 });
    setStrugglingIds([]);
  }, [dueCards, newCards]);

  React.useEffect(() => {
    if (hydrated && sessionOrder.length === 0) startSession();
  }, [hydrated, sessionOrder.length, startSession]);

  const currentId = sessionOrder[sessionIdx];
  const currentCard = cards.find((c) => c.id === currentId);

  const handleGrade = (g: CardGrade) => {
    if (!currentId) return;
    review(currentId, g);
    setSessionStats((s) => ({ ...s, [g]: s[g] + 1 }));
    if (g === "again" || g === "hard") {
      setStrugglingIds((prev) => [...prev, { id: currentId, grade: g }]);
    }
    setShowBack(false);
    setSessionIdx((i) => i + 1);
  };

  const total = sessionOrder.length;
  const progress = total ? Math.round((sessionIdx / total) * 100) : 0;
  const done = sessionIdx >= total;

  // Compute topic suggestions from struggling cards
  const topicSuggestions = React.useMemo((): TopicSuggestion[] => {
    if (!done || strugglingIds.length === 0) return [];
    const topicMap = new Map<
      string,
      { again: number; hard: number; noteSlugs: Set<string> }
    >();
    for (const { id, grade } of strugglingIds) {
      const card = cards.find((c) => c.id === id);
      if (!card) continue;
      // Determine topic from card tags or related note
      const topic =
        card.tags?.[0] ??
        (card.relatedNoteSlug
          ? (getNoteTitle(card.relatedNoteSlug) ?? "General")
          : "General");
      const entry = topicMap.get(topic) ?? {
        again: 0,
        hard: 0,
        noteSlugs: new Set<string>(),
      };
      if (grade === "again") entry.again++;
      else entry.hard++;
      if (card.relatedNoteSlug) entry.noteSlugs.add(card.relatedNoteSlug);
      topicMap.set(topic, entry);
    }
    return Array.from(topicMap.entries())
      .filter(([, v]) => v.again >= 2 || v.hard >= 3 || v.again + v.hard >= 3)
      .sort((a, b) => b[1].again + b[1].hard - (a[1].again + a[1].hard))
      .map(([topic, v]) => {
        const total = v.again + v.hard;
        // Get related notes from explicit slugs or by topic search
        const relatedNotes =
          v.noteSlugs.size > 0
            ? Array.from(v.noteSlugs).map((slug) => ({
                slug,
                title: getNoteTitle(slug) ?? slug,
              }))
            : findNotesForTopic(topic).slice(0, 2);
        return {
          topic,
          strugglingCardCount: total,
          relatedNotes,
          message: `Bạn gặp khó với ${total} thẻ về ${topic}. Nên đọc lại note liên quan.`,
        };
      });
  }, [done, strugglingIds, cards]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!currentCard) return;
      if (e.key === " ") {
        e.preventDefault();
        setShowBack((b) => !b);
      }
      if (!showBack) return;
      if (e.key === "1") handleGrade("again");
      if (e.key === "2") handleGrade("hard");
      if (e.key === "3") handleGrade("good");
      if (e.key === "4") handleGrade("easy");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCard, showBack]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/flashcards"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Tất cả deck
        </Link>
      </div>
      <header>
        <div className="mb-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Brain className="h-3.5 w-3.5" /> Flashcard session
        </div>
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-sm text-muted-foreground">{summary}</p>
      </header>

      <div className="grid grid-cols-3 gap-3 text-center">
        <Stat label="Mới" value={newCards.length} color="text-sky-600" />
        <Stat label="Đến hạn" value={dueCards.length} color="text-amber-600" />
        <Stat label="Đã thuộc" value={learnedCards.length} color="text-emerald-600" />
      </div>

      {total > 0 && !done && currentCard && (
        <Card className="min-h-[280px]">
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="outline">
                {sessionIdx + 1}/{total}
              </Badge>
              <span>Space = lật • 1/2/3/4 = grade</span>
            </div>
            <Progress value={progress} className="w-40" />
          </CardHeader>
          <CardContent>
            <div
              onClick={() => setShowBack((b) => !b)}
              className="min-h-[160px] cursor-pointer select-none rounded-md border bg-muted/30 p-6 text-lg"
            >
              {!showBack ? (
                <div>
                  <div className="mb-2 text-xs font-medium uppercase text-muted-foreground">
                    Câu hỏi
                  </div>
                  <p className="font-medium">{currentCard.front}</p>
                  <p className="mt-6 text-center text-xs text-muted-foreground">
                    Click hoặc Space để xem đáp án
                  </p>
                </div>
              ) : (
                <div>
                  <div className="mb-2 text-xs font-medium uppercase text-muted-foreground">
                    Đáp án
                  </div>
                  <p className="font-medium text-emerald-700 dark:text-emerald-300">
                    {currentCard.back}
                  </p>
                </div>
              )}
            </div>

            {showBack && (
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <GradeBtn label="Again" hint="1" color="bg-rose-600 hover:bg-rose-700" onClick={() => handleGrade("again")} />
                <GradeBtn label="Hard" hint="2" color="bg-amber-600 hover:bg-amber-700" onClick={() => handleGrade("hard")} />
                <GradeBtn label="Good" hint="3" color="bg-emerald-600 hover:bg-emerald-700" onClick={() => handleGrade("good")} />
                <GradeBtn label="Easy" hint="4" color="bg-sky-600 hover:bg-sky-700" onClick={() => handleGrade("easy")} />
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {(done || total === 0) && (
        <Card>
          <CardHeader>
            <CardTitle>
              {total === 0 ? "Không có thẻ nào để ôn ngay" : "Xong session!"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            {total > 0 && (
              <div className="grid grid-cols-4 gap-2 text-center">
                <Stat label="Again" value={sessionStats.again} color="text-rose-600" />
                <Stat label="Hard" value={sessionStats.hard} color="text-amber-600" />
                <Stat label="Good" value={sessionStats.good} color="text-emerald-600" />
                <Stat label="Easy" value={sessionStats.easy} color="text-sky-600" />
              </div>
            )}
            <p>
              {dueCards.length > 0 || newCards.length > 0
                ? "Vẫn còn thẻ chờ ôn, bấm Start để tiếp."
                : "Tất cả thẻ đều đã lên lịch xa hơn. Quay lại sau khi tới hạn để ôn."}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={startSession}>Start session mới (30 thẻ)</Button>
              <Button variant="outline" onClick={resetAll}>
                <RotateCcw className="mr-1 h-3.5 w-3.5" /> Reset tất cả tiến độ
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Topic suggestions after session */}
      {done && topicSuggestions.length > 0 && (
        <TopicSuggestions suggestions={topicSuggestions} />
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-md border p-3">
      <div className={cn("text-2xl font-bold", color)}>{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function GradeBtn({
  label,
  hint,
  color,
  onClick,
}: {
  label: string;
  hint: string;
  color: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center rounded-md px-3 py-2 text-sm font-semibold text-white transition-colors",
        color
      )}
    >
      <span>{label}</span>
      <span className="text-[10px] opacity-80">[{hint}]</span>
    </button>
  );
}
