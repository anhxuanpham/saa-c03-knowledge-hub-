import Link from "next/link";
import { decks, ALL_CARDS } from "@/data/flashcards";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, ArrowRight } from "lucide-react";

export const metadata = { title: "Flashcards SRS — AWS SAA-C03" };

export default function FlashcardsIndexPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header>
        <div className="mb-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Brain className="h-3.5 w-3.5" /> Flashcards + Spaced Repetition
        </div>
        <h1 className="text-2xl font-bold">Học thuộc bằng thuật toán SM-2</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Mỗi deck là một tập flashcards. Bấm &ldquo;Again / Hard / Good / Easy&rdquo; sau khi
          lật thẻ — thuật toán sẽ lên lịch ôn lại. Tất cả lưu local trên máy.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <Link href={`/flashcards/all`}>
          <Card className="h-full transition-colors hover:border-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>Toàn bộ ({ALL_CARDS.length} thẻ)</span>
                <ArrowRight className="ml-auto h-4 w-4" />
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Ôn tất cả deck trộn lẫn theo lịch due. Phù hợp 1-2 tuần trước ngày thi.
            </CardContent>
          </Card>
        </Link>
        {decks.map((d) => (
          <Link key={d.slug} href={`/flashcards/${d.slug}`}>
            <Card className="h-full transition-colors hover:border-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>{d.title}</span>
                  <Badge variant="secondary">{d.cards.length}</Badge>
                  <ArrowRight className="ml-auto h-4 w-4" />
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {d.summary}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
