"use client";

import * as React from "react";
import { GitBranch, ArrowRight, RotateCcw, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { decisions, type DecisionTree } from "@/data/decisions";
import { cn } from "@/lib/utils";

export function DecisionsView() {
  const [activeSlug, setActiveSlug] = React.useState(decisions[0].slug);
  const tree = decisions.find((d) => d.slug === activeSlug) ?? decisions[0];

  return (
    <div className="space-y-6">
      <header>
        <div className="mb-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <GitBranch className="h-3.5 w-3.5" /> Decision Trees
        </div>
        <h1 className="text-2xl font-bold">&ldquo;Nên chọn cái nào?&rdquo; — hỏi đáp từng bước</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Các cây quyết định cho storage, database, networking hybrid, messaging,
          DR, compute. Trả lời từng câu để rơi vào service phù hợp nhất.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {decisions.map((d) => (
          <button
            key={d.slug}
            onClick={() => setActiveSlug(d.slug)}
            className={cn(
              "rounded-md border px-3 py-2 text-left text-sm transition-colors",
              d.slug === activeSlug
                ? "border-primary bg-accent"
                : "hover:bg-accent/50"
            )}
          >
            <div className="font-medium">{d.title}</div>
            <div className="mt-1 text-xs text-muted-foreground">{d.summary}</div>
          </button>
        ))}
      </div>

      <DecisionRunner tree={tree} />
    </div>
  );
}

function DecisionRunner({ tree }: { tree: DecisionTree }) {
  const [path, setPath] = React.useState<string[]>([tree.root]);

  React.useEffect(() => {
    setPath([tree.root]);
  }, [tree.slug, tree.root]);

  const choose = (nextId: string) => setPath((p) => [...p, nextId]);
  const reset = () => setPath([tree.root]);
  const back = () => setPath((p) => (p.length > 1 ? p.slice(0, -1) : p));

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>{tree.title}</CardTitle>
          <p className="text-sm text-muted-foreground">{tree.summary}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={back} disabled={path.length <= 1}>
            Lùi
          </Button>
          <Button variant="outline" size="sm" onClick={reset}>
            <RotateCcw className="mr-1 h-3.5 w-3.5" /> Reset
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <ol className="space-y-2 text-sm">
          {path.map((id, idx) => {
            const node = tree.nodes[id];
            if (!node) return null;
            const isLast = idx === path.length - 1;
            if (node.question) {
              return (
                <li
                  key={idx}
                  className={cn(
                    "rounded-md border p-3",
                    isLast ? "border-primary bg-accent" : "bg-muted/30"
                  )}
                >
                  <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="outline">Bước {idx + 1}</Badge>
                    <span>Câu hỏi</span>
                  </div>
                  <div className="font-medium">{node.question}</div>
                  {isLast && node.options && (
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {node.options.map((o) => (
                        <button
                          key={o.label}
                          onClick={() => choose(o.next)}
                          className="group flex items-center justify-between rounded-md border bg-background px-3 py-2 text-left text-sm transition-colors hover:border-primary hover:bg-primary/5"
                        >
                          <span>{o.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </button>
                      ))}
                    </div>
                  )}
                </li>
              );
            }
            return (
              <li
                key={idx}
                className="rounded-md border border-emerald-500/40 bg-emerald-500/10 p-4"
              >
                <div className="mb-1 flex items-center gap-2 text-xs">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span className="font-semibold uppercase text-emerald-700 dark:text-emerald-300">
                    Gợi ý
                  </span>
                </div>
                <div className="text-lg font-bold">{node.answer}</div>
                {node.detail && (
                  <p className="mt-2 text-sm text-muted-foreground">{node.detail}</p>
                )}
              </li>
            );
          })}
        </ol>
      </CardContent>
    </Card>
  );
}
