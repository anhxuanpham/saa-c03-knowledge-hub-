"use client";

import * as React from "react";
import { GitCompare, Lightbulb } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { comparisons } from "@/data/comparisons";
import { cn } from "@/lib/utils";

export function ComparisonsView() {
  const [q, setQ] = React.useState("");
  const [active, setActive] = React.useState(comparisons[0]?.slug);

  const filtered = React.useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return comparisons;
    return comparisons.filter((c) =>
      [c.title, c.summary, c.tags.join(" "), c.columns.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [q]);

  React.useEffect(() => {
    if (filtered.length && !filtered.find((c) => c.slug === active)) {
      setActive(filtered[0].slug);
    }
  }, [filtered, active]);

  const current = comparisons.find((c) => c.slug === active) ?? filtered[0];

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <GitCompare className="h-3.5 w-3.5" /> Comparison Tables
          </div>
          <h1 className="text-2xl font-bold">So sánh dịch vụ side-by-side</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Các bảng đối chiếu cho những cặp service hay lẫn — đi thi SAA gặp
            kiểu câu hỏi &ldquo;chọn service phù hợp nhất&rdquo; thì xem ngay tại
            đây.
          </p>
        </div>
        <Input
          placeholder="Tìm: EFS, NLB, Aurora, SCP..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="md:w-72"
        />
      </header>

      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <nav className="space-y-1">
          {filtered.map((c) => (
            <button
              key={c.slug}
              onClick={() => setActive(c.slug)}
              className={cn(
                "w-full rounded-md border px-3 py-2 text-left text-sm transition-colors",
                c.slug === active
                  ? "border-primary bg-accent text-foreground"
                  : "hover:bg-accent/50"
              )}
            >
              <div className="font-medium leading-snug">{c.title}</div>
              <div className="mt-1 flex flex-wrap gap-1">
                {c.tags.slice(0, 3).map((t) => (
                  <Badge key={t} variant="secondary" className="text-[9px]">
                    {t}
                  </Badge>
                ))}
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="px-2 text-sm text-muted-foreground">
              Không tìm thấy bảng phù hợp.
            </p>
          )}
        </nav>

        {current && (
          <Card>
            <CardHeader>
              <CardTitle>{current.title}</CardTitle>
              <p className="text-sm text-muted-foreground">{current.summary}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="overflow-x-auto rounded-md border">
                <table className="w-full border-collapse text-sm">
                  <thead className="bg-muted/60">
                    <tr>
                      <th className="sticky left-0 z-10 border-b bg-muted/60 px-3 py-2 text-left font-medium text-muted-foreground">
                        Thuộc tính
                      </th>
                      {current.columns.map((c) => (
                        <th
                          key={c}
                          className="border-b border-l px-3 py-2 text-left font-semibold"
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {current.rows.map((r, i) => (
                      <tr
                        key={i}
                        className={cn("border-t", i % 2 === 0 && "bg-muted/20")}
                      >
                        <td className="sticky left-0 z-10 bg-inherit px-3 py-2 font-medium whitespace-nowrap">
                          {r.attribute}
                        </td>
                        {r.values.map((v, j) => (
                          <td
                            key={j}
                            className="border-l px-3 py-2 align-top text-foreground/90"
                          >
                            {v}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {current.verdict && (
                <div className="flex gap-3 rounded-md border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <div>
                    <div className="font-semibold text-emerald-700 dark:text-emerald-300">
                      Verdict
                    </div>
                    <div>{current.verdict}</div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
