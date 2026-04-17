import Link from "next/link";
import {
  Search,
  FileText,
  GraduationCap,
  Network,
  ArrowRight,
  StickyNote,
  Map as MapIcon,
  Sparkles,
  GitCompare,
  Gauge,
  GitBranch,
  Brain,
  Timer,
  BookA,
} from "lucide-react";
import { StudyDashboard } from "@/components/study-dashboard";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { notes, topics, EXAM_DOMAINS } from "@/data/notes";
import { cheatServices } from "@/data/cheatsheet";
import { diagrams } from "@/data/diagrams";
import { quizSets } from "@/data/quiz";
import { MOCK_POOL } from "@/data/mock-exam";
import { comparisons } from "@/data/comparisons";
import { limits } from "@/data/limits";
import { decisions } from "@/data/decisions";
import { ALL_CARDS, decks } from "@/data/flashcards";
import { awsServices } from "@/data/services";
import { totalTopics } from "@/lib/course";

const features = [
  {
    href: "/notes",
    title: "Ghi chú kiến thức",
    description: `${notes.length} ghi chú tự curate theo ${topics.length} chủ đề.`,
    icon: StickyNote,
    highlight: "Có TOC, reading progress, bookmark.",
  },
  {
    href: "/compare",
    title: "So sánh dịch vụ",
    description: `${comparisons.length} bảng side-by-side cho các cặp hay nhầm.`,
    icon: GitCompare,
    highlight: "EBS vs EFS, SQS vs SNS vs EventBridge...",
  },
  {
    href: "/limits",
    title: "Limits & Quotas",
    description: `${limits.length} con số & threshold hay bị hỏi.`,
    icon: Gauge,
    highlight: "Filter theo category, search nhanh.",
  },
  {
    href: "/decide",
    title: "Decision Trees",
    description: `${decisions.length} cây quyết định &ldquo;nên chọn service nào?&rdquo;`,
    icon: GitBranch,
    highlight: "Hỏi-đáp từng bước.",
  },
  {
    href: "/flashcards",
    title: "Flashcards + SRS",
    description: `${ALL_CARDS.length} flashcards chia ${decks.length} deck, thuật toán SM-2.`,
    icon: Brain,
    highlight: "Ôn lịch due thông minh, lưu local.",
  },
  {
    href: "/mock",
    title: "Mock Exam",
    description: `Pool ${MOCK_POOL.length} câu, đề 65 câu / 130 phút, tỷ lệ domain chuẩn.`,
    icon: Timer,
    highlight: "Timer, flag review, scaled score 100-1000.",
  },
  {
    href: "/services",
    title: "Services A–Z",
    description: `${awsServices.length}+ service kèm one-liner & exam tip.`,
    icon: BookA,
    highlight: "Glossary filter theo category.",
  },
  {
    href: "/roadmap",
    title: "Roadmap ôn thi",
    description: `${totalTopics} chủ đề cần nắm cho SAA-C03.`,
    icon: MapIcon,
    highlight: "Tick ✓ lưu cục bộ.",
  },
  {
    href: "/cheatsheet",
    title: "Cheat Sheet",
    description: `${cheatServices.length} service cốt lõi, key points / specs / exam tips.`,
    icon: FileText,
  },
  {
    href: "/diagrams",
    title: "Architecture Diagrams",
    description: `${diagrams.length} sơ đồ tham chiếu Mermaid.`,
    icon: Network,
  },
  {
    href: "/quiz",
    title: "Quiz tự luyện",
    description: `${quizSets.length} bộ quiz theo topic.`,
    icon: GraduationCap,
  },
  {
    href: "/search",
    title: "Full-text search",
    description: "Tìm xuyên notes, cheat sheet, diagrams.",
    icon: Search,
  },
];

export default function Home() {
  const featuredNotes = notes.slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <section className="rounded-xl border bg-gradient-to-br from-primary/10 via-background to-background p-8 md:p-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5" /> Knowledge Hub · SAA-C03
          </div>
          <h1 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
            Ghi chú & luyện thi AWS Solutions Architect Associate
          </h1>
          <p className="mt-4 text-muted-foreground md:text-lg leading-relaxed">
            Không phải khoá học, mà là nơi gom lại mọi thứ cần cho kỳ thi{" "}
            <strong>SAA-C03</strong>: ghi chú kiến thức, comparison tables,
            decision trees, flashcards spaced-repetition, mock exam 65 câu — và
            tất cả tiến độ lưu local trên máy bạn.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/mock">
                Thi thử ngay <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/flashcards">Flashcards SRS</Link>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <Link href="/notes">Đọc ghi chú</Link>
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 text-xs">
            <Badge variant="secondary">by William</Badge>
            <Badge variant="secondary">⌘K mở command palette</Badge>
            <Badge variant="secondary">
              {MOCK_POOL.length} câu mock pool
            </Badge>
            <Badge variant="secondary">
              {ALL_CARDS.length} flashcards
            </Badge>
            <Badge variant="secondary">{notes.length} ghi chú</Badge>
          </div>
        </div>
      </section>

      <StudyDashboard />

      <section>
        <h2 className="mb-4 text-xl font-semibold">Exam Domain phân bổ</h2>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {([1, 2, 3, 4] as const).map((d) => {
            const info = EXAM_DOMAINS[d];
            const domainNotes = notes.filter((n) => n.domains?.includes(d));
            return (
              <Link
                key={d}
                href={`/notes?d=${d}`}
                className="rounded-md border p-4 transition-colors hover:border-primary/50 hover:bg-accent/40"
              >
                <div className="text-xs text-muted-foreground">{info.code}</div>
                <div className="mt-1 text-lg font-bold">{info.short}</div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-primary">{info.weight}%</span>
                  <span className="text-muted-foreground">
                    {domainNotes.length} ghi chú
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-xl font-semibold">Đọc gì tiếp?</h2>
          <Link
            href="/notes"
            className="text-sm font-medium text-primary hover:underline"
          >
            Xem tất cả →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredNotes.map((n) => (
            <Link key={n.slug} href={`/notes/${n.slug}`} className="group">
              <Card className="h-full transition-colors hover:border-primary/50 hover:bg-accent/40">
                <CardHeader>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{n.topic}</Badge>
                    {n.domains?.map((d) => (
                      <Badge key={d} variant="outline" className="text-[10px]">
                        D{d}
                      </Badge>
                    ))}
                  </div>
                  <CardTitle className="mt-2 text-base">{n.title}</CardTitle>
                  <CardDescription className="line-clamp-3">
                    {n.summary}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="text-sm font-medium text-primary group-hover:underline">
                    Đọc →
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Khám phá toàn bộ</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Link key={f.href} href={f.href} className="group">
                <Card className="h-full transition-colors hover:border-primary/50 hover:bg-accent/40">
                  <CardHeader>
                    <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base">{f.title}</CardTitle>
                    <CardDescription>{f.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {f.highlight && (
                      <p className="mb-2 text-xs text-muted-foreground">
                        {f.highlight}
                      </p>
                    )}
                    <span className="text-sm font-medium text-primary group-hover:underline">
                      Mở →
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
