"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, BookmarkCheck, Clock, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  notes,
  topics,
  EXAM_DOMAINS,
  estimateReadingMinutes,
  type ExamDomain,
} from "@/data/notes";
import { cn } from "@/lib/utils";
import { useBookmarks } from "@/hooks/use-bookmarks";

const NOTES_READ_KEY = "saa-notes-read";

function loadNotesRead(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(NOTES_READ_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function NotesIndex() {
  const [q, setQ] = React.useState("");
  const [domain, setDomain] = React.useState<"All" | ExamDomain>("All");
  const [onlyBookmarked, setOnlyBookmarked] = React.useState(false);
  const { has, slugs, hydrated } = useBookmarks();
  const [readSlugs, setReadSlugs] = React.useState<string[]>([]);

  React.useEffect(() => {
    setReadSlugs(loadNotesRead());
  }, []);

  const filtered = React.useMemo(() => {
    const query = q.trim().toLowerCase();
    return notes.filter((n) => {
      if (domain !== "All" && !(n.domains ?? []).includes(domain)) return false;
      if (onlyBookmarked && !has(n.slug)) return false;
      if (!query) return true;
      return [n.title, n.summary, n.tags.join(" "), n.topic]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [q, domain, onlyBookmarked, has]);

  const grouped = React.useMemo(() => {
    const map = new Map<string, typeof notes>();
    for (const t of topics) map.set(t, []);
    for (const n of filtered) {
      if (!map.has(n.topic)) map.set(n.topic, []);
      map.get(n.topic)!.push(n);
    }
    return map;
  }, [filtered]);

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Ghi chú kiến thức</h1>
          <p className="text-sm text-muted-foreground">
            {notes.length} ghi chú tự curate, tag theo Exam Domain để ôn focus.
          </p>
          {readSlugs.length > 0 && (
            <div className="mt-2 flex items-center gap-2">
              <Progress value={(readSlugs.length / notes.length) * 100} className="h-1.5 w-32" />
              <span className="text-xs text-muted-foreground">
                Đã đọc {readSlugs.length}/{notes.length}
              </span>
            </div>
          )}
        </div>
        <Input
          placeholder="Tìm theo title / tag / chủ đề..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="md:w-80"
        />
      </header>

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
              ? "Tất cả domain"
              : `D${d} · ${EXAM_DOMAINS[d as ExamDomain].short} (${EXAM_DOMAINS[d as ExamDomain].weight}%)`}
          </button>
        ))}
        {hydrated && slugs.length > 0 && (
          <button
            onClick={() => setOnlyBookmarked((b) => !b)}
            className={cn(
              "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs transition-colors",
              onlyBookmarked
                ? "border-primary bg-primary text-primary-foreground"
                : "hover:bg-accent"
            )}
          >
            <BookmarkCheck className="h-3.5 w-3.5" />
            Bookmark ({slugs.length})
          </button>
        )}
      </div>

      {[...grouped.entries()].map(([topic, items]) => (
        <section key={topic} className={cn(items.length === 0 && "hidden")}>
          <div className="mb-3 flex items-center gap-2">
            <h2 className="text-lg font-semibold">{topic}</h2>
            <Badge variant="outline">{items.length}</Badge>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((n) => {
              const readingMin = estimateReadingMinutes(n);
              return (
                <Link key={n.slug} href={`/notes/${n.slug}`} className="group">
                  <Card className="h-full transition-colors hover:border-primary/50 hover:bg-accent/40">
                    <CardHeader>
                      <div className="mb-1 flex items-center gap-2 text-[10px] text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {readingMin}p
                        </span>
                        {n.domains?.map((d) => (
                          <Badge key={d} variant="outline" className="text-[9px]">
                            D{d}
                          </Badge>
                        ))}
                        {hydrated && has(n.slug) && (
                          <BookmarkCheck className="h-3 w-3 text-primary" />
                        )}
                        {readSlugs.includes(n.slug) && (
                          <Eye className="h-3 w-3 text-emerald-500" />
                        )}
                      </div>
                      <CardTitle className="text-base">{n.title}</CardTitle>
                      <CardDescription className="line-clamp-3">
                        {n.summary}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-wrap items-center gap-1.5">
                      {n.tags.slice(0, 4).map((t) => (
                        <Badge key={t} variant="secondary" className="text-[10px]">
                          {t}
                        </Badge>
                      ))}
                      <span className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-primary group-hover:underline">
                        Đọc <ArrowRight className="h-3 w-3" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      ))}

      {filtered.length === 0 && (
        <p className="text-sm text-muted-foreground">
          Không tìm thấy ghi chú phù hợp.
        </p>
      )}
    </div>
  );
}
