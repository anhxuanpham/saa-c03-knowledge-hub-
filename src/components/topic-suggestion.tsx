"use client";

import Link from "next/link";
import { BookOpen, Lightbulb } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface TopicSuggestion {
  topic: string;
  strugglingCardCount: number;
  relatedNotes: { slug: string; title: string }[];
  message: string;
}

export function TopicSuggestions({
  suggestions,
}: {
  suggestions: TopicSuggestion[];
}) {
  if (suggestions.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Lightbulb className="h-4 w-4 text-amber-500" /> Gợi ý ôn tập
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {suggestions.map((s) => (
          <div key={s.topic} className="rounded-md border p-3 text-sm">
            <div className="mb-1 flex items-center justify-between">
              <span className="font-medium">{s.topic}</span>
              <Badge variant="outline">{s.strugglingCardCount} thẻ khó</Badge>
            </div>
            <p className="mb-2 text-xs text-muted-foreground">{s.message}</p>
            {s.relatedNotes.length > 0 && (
              <div className="space-y-1">
                {s.relatedNotes.map((n) => (
                  <Link
                    key={n.slug}
                    href={`/notes/${n.slug}`}
                    className="flex items-center gap-1.5 text-xs text-primary hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {n.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
