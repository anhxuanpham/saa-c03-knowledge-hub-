"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  BookA,
  Brain,
  GitBranch,
  GitCompare,
  Gauge,
  Home,
  ListChecks,
  Map,
  StickyNote,
  Timer,
  Search,
  Moon,
  Sun,
  FileText,
  HelpCircle,
} from "lucide-react";
import { useTheme } from "next-themes";
import { notes } from "@/data/notes";
import { awsServices } from "@/data/services";
import { comparisons } from "@/data/comparisons";
import { decisions } from "@/data/decisions";

const NAV_ITEMS = [
  { label: "Trang chủ", href: "/", icon: Home, keywords: "home" },
  { label: "Ghi chú kiến thức", href: "/notes", icon: StickyNote, keywords: "notes kb" },
  { label: "Roadmap ôn thi", href: "/roadmap", icon: Map, keywords: "roadmap outline" },
  { label: "So sánh dịch vụ", href: "/compare", icon: GitCompare, keywords: "compare vs" },
  { label: "Limits & Quotas", href: "/limits", icon: Gauge, keywords: "limits quota" },
  { label: "Decision Trees", href: "/decide", icon: GitBranch, keywords: "decide chọn" },
  { label: "Flashcards", href: "/flashcards", icon: Brain, keywords: "flashcards srs" },
  { label: "Mock Exam", href: "/mock", icon: Timer, keywords: "mock exam practice" },
  { label: "Services A–Z", href: "/services", icon: BookA, keywords: "services glossary" },
  { label: "Cheat Sheet", href: "/cheatsheet", icon: ListChecks, keywords: "cheat sheet" },
  { label: "Quiz", href: "/quiz", icon: HelpCircle, keywords: "quiz" },
  { label: "Architecture Diagrams", href: "/diagrams", icon: FileText, keywords: "diagrams" },
  { label: "Tìm kiếm toàn trang", href: "/search", icon: Search, keywords: "search" },
];

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex h-9 items-center gap-2 rounded-md border bg-background px-3 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
      >
        <Search className="h-4 w-4" />
        <span className="hidden sm:inline">Tìm kiếm...</span>
        <kbd className="ml-2 hidden rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px] sm:inline">
          Ctrl K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-24 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <Command
            label="Command palette"
            className="w-full max-w-xl overflow-hidden rounded-lg border bg-background shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center border-b px-3">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Command.Input
                autoFocus
                placeholder="Nhập lệnh hoặc tìm kiếm..."
                className="flex h-11 w-full rounded-md bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
              />
              <kbd className="ml-auto hidden rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px] sm:inline">
                Esc
              </kbd>
            </div>

            <Command.List className="max-h-[60vh] overflow-y-auto p-2">
              <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
                Không có kết quả.
              </Command.Empty>

              <Command.Group heading="Điều hướng" className="mb-2">
                {NAV_ITEMS.map((it) => (
                  <Item key={it.href} onSelect={() => go(it.href)} keywords={[it.keywords]}>
                    <it.icon className="h-4 w-4 text-muted-foreground" />
                    <span>{it.label}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{it.href}</span>
                  </Item>
                ))}
              </Command.Group>

              <Command.Group heading="Ghi chú" className="mb-2">
                {notes.slice(0, 30).map((n) => (
                  <Item
                    key={n.slug}
                    keywords={[n.topic, ...(n.tags ?? [])]}
                    onSelect={() => go(`/notes/${n.slug}`)}
                  >
                    <StickyNote className="h-4 w-4 text-muted-foreground" />
                    <span className="truncate">{n.title}</span>
                    <span className="ml-auto text-xs text-muted-foreground">
                      {n.topic}
                    </span>
                  </Item>
                ))}
              </Command.Group>

              <Command.Group heading="Services" className="mb-2">
                {awsServices.map((s) => (
                  <Item
                    key={s.name}
                    keywords={[s.short, s.category]}
                    onSelect={() => go(`/services?q=${encodeURIComponent(s.name)}`)}
                  >
                    <BookA className="h-4 w-4 text-muted-foreground" />
                    <span>{s.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground">
                      {s.short}
                    </span>
                  </Item>
                ))}
              </Command.Group>

              <Command.Group heading="So sánh" className="mb-2">
                {comparisons.map((c) => (
                  <Item
                    key={c.slug}
                    keywords={c.tags}
                    onSelect={() => go(`/compare?c=${c.slug}`)}
                  >
                    <GitCompare className="h-4 w-4 text-muted-foreground" />
                    <span>{c.title}</span>
                  </Item>
                ))}
              </Command.Group>

              <Command.Group heading="Decision Trees" className="mb-2">
                {decisions.map((d) => (
                  <Item
                    key={d.slug}
                    keywords={d.tags}
                    onSelect={() => go(`/decide?d=${d.slug}`)}
                  >
                    <GitBranch className="h-4 w-4 text-muted-foreground" />
                    <span>{d.title}</span>
                  </Item>
                ))}
              </Command.Group>

              <Command.Group heading="Hành động">
                <Item
                  onSelect={() => {
                    setTheme(resolvedTheme === "dark" ? "light" : "dark");
                    setOpen(false);
                  }}
                >
                  {resolvedTheme === "dark" ? (
                    <Sun className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Moon className="h-4 w-4 text-muted-foreground" />
                  )}
                  <span>
                    Chuyển sang {resolvedTheme === "dark" ? "Light" : "Dark"} mode
                  </span>
                </Item>
              </Command.Group>
            </Command.List>

            <div className="border-t px-3 py-2 text-[10px] text-muted-foreground">
              ↑↓ di chuyển · Enter chọn · Ctrl K đóng
            </div>
          </Command>
        </div>
      )}
    </>
  );
}

function Item({
  children,
  onSelect,
  keywords,
}: {
  children: React.ReactNode;
  onSelect: () => void;
  keywords?: string[];
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      keywords={keywords}
      className="flex cursor-pointer select-none items-center gap-2 rounded-md px-2 py-2 text-sm text-foreground/90 aria-selected:bg-accent aria-selected:text-foreground"
    >
      {children}
    </Command.Item>
  );
}
