"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Info,
  Lightbulb,
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  Clock,
  List,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Note, NoteSection } from "@/data/notes";
import { EXAM_DOMAINS, estimateReadingMinutes } from "@/data/notes";
import { cn, slugify } from "@/lib/utils";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { Mermaid } from "@/components/mermaid";
import { RelatedContent } from "@/components/related-content";
import { getRelatedContent } from "@/lib/topic-linker";

export function NoteDetail({
  note,
  prev,
  next,
}: {
  note: Note;
  prev?: { slug: string; title: string };
  next?: { slug: string; title: string };
}) {
  const readingMin = React.useMemo(() => estimateReadingMinutes(note), [note]);
  const related = React.useMemo(() => getRelatedContent(note), [note]);
  const tocItems = React.useMemo(
    () =>
      note.sections.map((s, i) => ({
        id: `s-${i}-${slugify(s.heading)}`,
        label: s.heading,
      })),
    [note]
  );

  const [progress, setProgress] = React.useState(0);
  const [activeId, setActiveId] = React.useState<string>(tocItems[0]?.id ?? "");

  React.useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      const p = total > 0 ? Math.min(100, (h.scrollTop / total) * 100) : 0;
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track note as read in localStorage
  React.useEffect(() => {
    try {
      const KEY = "saa-notes-read";
      const raw = localStorage.getItem(KEY);
      const read: string[] = raw ? JSON.parse(raw) : [];
      if (!read.includes(note.slug)) {
        read.push(note.slug);
        localStorage.setItem(KEY, JSON.stringify(read));
      }
    } catch { /* ignore */ }
  }, [note.slug]);

  React.useEffect(() => {
    if (tocItems.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    for (const it of tocItems) {
      const el = document.getElementById(it.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [tocItems]);

  return (
    <div className="relative">
      <div
        className="fixed left-0 right-0 top-0 z-50 h-0.5 bg-transparent"
        aria-hidden
      >
        <div
          className="h-full bg-primary transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px]">
        <article className="mx-auto w-full max-w-3xl space-y-8">
          <div>
            <Button asChild variant="ghost" size="sm" className="gap-2">
              <Link href="/notes">
                <ArrowLeft className="h-4 w-4" /> Tất cả ghi chú
              </Link>
            </Button>
          </div>

          <header className="space-y-3 border-b pb-6">
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Badge>{note.topic}</Badge>
              {note.domains?.map((d) => (
                <Badge key={d} variant="outline" className="text-[10px]">
                  D{d} · {EXAM_DOMAINS[d].short}
                </Badge>
              ))}
              <span className="inline-flex items-center gap-1 text-xs">
                <Clock className="h-3 w-3" /> ~{readingMin} phút đọc
              </span>
            </div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h1 className="text-3xl font-bold leading-tight">{note.title}</h1>
              <BookmarkBtn slug={note.slug} />
            </div>
            <p className="text-muted-foreground">{note.summary}</p>
            {note.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {note.tags.map((t) => (
                  <Badge key={t} variant="secondary" className="text-[10px]">
                    {t}
                  </Badge>
                ))}
              </div>
            )}
          </header>

          {/* Mermaid diagram */}
          {note.diagram && (
            <div className="space-y-2">
              <h2 className="text-lg font-semibold">Sơ đồ tổng quan</h2>
              <Mermaid chart={note.diagram} id={`note-${note.slug}`} />
            </div>
          )}

          <div className="space-y-8">
            {note.sections.map((s, i) => (
              <Section key={i} section={s} id={tocItems[i].id} />
            ))}
          </div>

          {/* Related quizzes and flashcards */}
          <RelatedContent
            quizzes={related.quizzes}
            flashcardDecks={related.flashcardDecks}
          />

          <nav className="grid gap-3 border-t pt-6 md:grid-cols-2">
            {prev ? (
              <Link
                href={`/notes/${prev.slug}`}
                className="group rounded-md border p-4 hover:border-primary/50 hover:bg-accent/40"
              >
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <ArrowLeft className="h-3 w-3" /> Trước
                </div>
                <div className="mt-1 font-medium group-hover:text-primary">
                  {prev.title}
                </div>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link
                href={`/notes/${next.slug}`}
                className="group rounded-md border p-4 text-right hover:border-primary/50 hover:bg-accent/40"
              >
                <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                  Tiếp <ArrowRight className="h-3 w-3" />
                </div>
                <div className="mt-1 font-medium group-hover:text-primary">
                  {next.title}
                </div>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        </article>

        <aside className="relative hidden lg:block">
          <div className="sticky top-24 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <List className="h-3.5 w-3.5" /> Mục lục
            </div>
            <ol className="space-y-1 text-sm">
              {tocItems.map((it, i) => (
                <li key={it.id}>
                  <a
                    href={`#${it.id}`}
                    className={cn(
                      "block rounded-md border-l-2 px-3 py-1.5 text-muted-foreground transition-colors hover:bg-accent/40 hover:text-foreground",
                      activeId === it.id
                        ? "border-primary bg-accent/60 text-foreground"
                        : "border-transparent"
                    )}
                  >
                    <span className="mr-2 text-xs opacity-70">{i + 1}.</span>
                    {it.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}

function BookmarkBtn({ slug }: { slug: string }) {
  const { has, toggle, hydrated } = useBookmarks();
  const active = hydrated && has(slug);
  return (
    <Button
      variant="outline"
      size="sm"
      className="gap-2"
      onClick={() => toggle(slug)}
    >
      {active ? (
        <>
          <BookmarkCheck className="h-4 w-4 text-primary" /> Đã bookmark
        </>
      ) : (
        <>
          <Bookmark className="h-4 w-4" /> Bookmark
        </>
      )}
    </Button>
  );
}

function Section({ section, id }: { section: NoteSection; id: string }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-3">
      <h2 className="text-xl font-semibold">
        <a href={`#${id}`} className="hover:underline">
          {section.heading}
        </a>
      </h2>
      {section.paragraphs?.map((p, j) => (
        <p key={j} className="leading-relaxed text-foreground/90">
          {p}
        </p>
      ))}
      {section.bullets && (
        <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
          {section.bullets.map((b, j) => (
            <li key={j} className="leading-relaxed">
              {b}
            </li>
          ))}
        </ul>
      )}
      {section.code && <CodeBlock code={section.code} />}
      {section.callout && (
        <Callout type={section.callout.type} text={section.callout.text} />
      )}
    </section>
  );
}

function CodeBlock({
  code,
}: {
  code: { lang: string; title?: string; code: string };
}) {
  const [copied, setCopied] = React.useState(false);
  const onCopy = async () => {
    await navigator.clipboard.writeText(code.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="overflow-hidden rounded-md border bg-muted/30">
      <div className="flex items-center justify-between border-b bg-muted/60 px-3 py-1.5 text-xs">
        <span className="font-mono text-muted-foreground">
          {code.title ?? code.lang}
        </span>
        <button
          onClick={onCopy}
          className="rounded px-2 py-0.5 text-[10px] font-medium uppercase text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          {copied ? "copied" : "copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 text-xs leading-relaxed">
        <code>{code.code}</code>
      </pre>
    </div>
  );
}

function Callout({
  type,
  text,
}: {
  type: "tip" | "warning" | "info";
  text: string;
}) {
  const cfg =
    type === "tip"
      ? {
          icon: Lightbulb,
          cls: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
          label: "Tip",
        }
      : type === "warning"
      ? {
          icon: AlertTriangle,
          cls: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300",
          label: "Lưu ý",
        }
      : {
          icon: Info,
          cls: "border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300",
          label: "Info",
        };
  const Icon = cfg.icon;
  return (
    <div className={cn("flex gap-3 rounded-md border p-3 text-sm", cfg.cls)}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div>
        <div className="font-semibold">{cfg.label}</div>
        <div className="text-foreground/90">{text}</div>
      </div>
    </div>
  );
}
