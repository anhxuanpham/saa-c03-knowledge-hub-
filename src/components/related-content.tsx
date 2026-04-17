"use client";

import Link from "next/link";
import { BookOpen, Brain } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface RelatedItem {
  slug: string;
  title: string;
}

export function RelatedContent({
  quizzes,
  flashcardDecks,
}: {
  quizzes: RelatedItem[];
  flashcardDecks: RelatedItem[];
}) {
  if (quizzes.length === 0 && flashcardDecks.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Nội dung liên quan</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {quizzes.length > 0 && (
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <BookOpen className="h-3.5 w-3.5" /> Quiz liên quan
            </div>
            <div className="space-y-1.5">
              {quizzes.map((q) => (
                <Link
                  key={q.slug}
                  href={`/quiz/${q.slug}`}
                  className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors hover:border-primary/50 hover:bg-accent/40"
                >
                  <BookOpen className="h-4 w-4 shrink-0 text-primary" />
                  {q.title}
                </Link>
              ))}
            </div>
          </div>
        )}
        {flashcardDecks.length > 0 && (
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Brain className="h-3.5 w-3.5" /> Flashcards liên quan
            </div>
            <div className="space-y-1.5">
              {flashcardDecks.map((d) => (
                <Link
                  key={d.slug}
                  href={`/flashcards/${d.slug}`}
                  className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors hover:border-primary/50 hover:bg-accent/40"
                >
                  <Brain className="h-4 w-4 shrink-0 text-primary" />
                  {d.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
