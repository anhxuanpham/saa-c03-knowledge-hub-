"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Search,
  FileText,
  GraduationCap,
  Network,
  Map as MapIcon,
  StickyNote,
  GitCompare,
  Gauge,
  GitBranch,
  Brain,
  Timer,
  BookA,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { notes } from "@/data/notes";
import { quizSets } from "@/data/quiz";
import { MOCK_POOL } from "@/data/mock-exam";
import { ALL_CARDS } from "@/data/flashcards";
import { comparisons } from "@/data/comparisons";
import { decisions } from "@/data/decisions";
import { diagrams } from "@/data/diagrams";

const badgeCounts: Record<string, number> = {
  "/notes": notes.length,
  "/quiz": quizSets.length,
  "/mock": MOCK_POOL.length,
  "/flashcards": ALL_CARDS.length,
  "/compare": comparisons.length,
  "/decide": decisions.length,
  "/diagrams": diagrams.length,
};

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  group: string;
}

const nav: NavItem[] = [
  { href: "/", label: "Trang chủ", icon: LayoutDashboard, group: "Overview" },
  { href: "/notes", label: "Ghi chú kiến thức", icon: StickyNote, group: "Học" },
  { href: "/roadmap", label: "Roadmap ôn thi", icon: MapIcon, group: "Học" },
  { href: "/services", label: "Services A–Z", icon: BookA, group: "Học" },
  { href: "/cheatsheet", label: "Cheat Sheet", icon: FileText, group: "Tham khảo" },
  { href: "/compare", label: "So sánh dịch vụ", icon: GitCompare, group: "Tham khảo" },
  { href: "/limits", label: "Limits & Quotas", icon: Gauge, group: "Tham khảo" },
  { href: "/decide", label: "Decision Trees", icon: GitBranch, group: "Tham khảo" },
  { href: "/diagrams", label: "Diagrams", icon: Network, group: "Tham khảo" },
  { href: "/flashcards", label: "Flashcards SRS", icon: Brain, group: "Luyện thi" },
  { href: "/quiz", label: "Quiz tự luyện", icon: GraduationCap, group: "Luyện thi" },
  { href: "/mock", label: "Mock Exam", icon: Timer, group: "Luyện thi" },
  { href: "/search", label: "Tìm kiếm", icon: Search, group: "Overview" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  // Close on navigation
  React.useEffect(() => {
    setOpen(false);
    window.dispatchEvent(new Event("sidebar-closed"));
  }, [pathname]);

  // Listen for toggle from header hamburger button
  React.useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setOpen(detail);
    };
    window.addEventListener("toggle-sidebar", handler);
    return () => window.removeEventListener("toggle-sidebar", handler);
  }, []);

  return (
    <>
      {/* Sidebar panel - on mobile: slides in from left, on desktop: always visible */}
      <aside
        className={cn(
          "fixed top-14 left-0 z-40 h-[calc(100vh-3.5rem)] w-64 shrink-0 border-r bg-sidebar text-sidebar-foreground lg:top-0 lg:h-screen lg:block",
          open ? "block" : "hidden lg:block"
        )}>
        <div className="flex h-full flex-col">
          {/* Logo - only on desktop */}
          <div className="hidden lg:flex items-center gap-2 px-5 py-5 border-b">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold">
              AWS
            </div>
            <div>
              <div className="font-semibold leading-tight">SAA-C03 Notes</div>
              <div className="text-xs text-muted-foreground">Knowledge Hub</div>
            </div>
          </div>
          <nav className="flex-1 overflow-y-auto p-3">
            {Array.from(
              nav.reduce((acc, item) => {
                if (!acc.has(item.group)) acc.set(item.group, []);
                acc.get(item.group)!.push(item);
                return acc;
              }, new Map<string, NavItem[]>())
            ).map(([group, items]) => (
              <div key={group} className="mb-4">
                <div className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {group}
                </div>
                <ul className="space-y-0.5">
                  {items.map((item) => {
                    const Icon = item.icon;
                    const active =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={cn(
                            "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                            active
                              ? "bg-sidebar-accent text-sidebar-accent-foreground"
                              : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                          )}
                        >
                          <Icon className="h-4 w-4" />
                          <span className="flex-1">{item.label}</span>
                          {badgeCounts[item.href] != null && (
                            <span className="ml-auto rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                              {badgeCounts[item.href]}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
          <div className="border-t p-4 text-xs text-muted-foreground">
            <p className="leading-relaxed">
              Tạo bởi <span className="font-semibold text-foreground">William</span> — chia sẻ kiến thức ôn thi{" "}
              <span className="font-semibold text-foreground">AWS SAA-C03</span>.
            </p>
          </div>
        </div>
      </aside>

      {/* Overlay when sidebar open on mobile */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 top-14 z-[35] bg-black/50"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
