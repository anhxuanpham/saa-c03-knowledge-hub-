"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cheatServices, categoryOrder } from "@/data/cheatsheet";

export function CheatsheetView() {
  const [q, setQ] = React.useState("");

  const filtered = React.useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return cheatServices;
    return cheatServices.filter((s) =>
      [s.name, s.tagline, s.keyPoints.join(" "), s.useCases.join(" "), s.examTips.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [q]);

  const categories = ["All", ...categoryOrder];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">AWS Cheat Sheet</h1>
          <p className="text-sm text-muted-foreground">
            Tổng hợp key points, specs và exam tips cho các dịch vụ cốt lõi trong SAA-C03.
          </p>
        </div>
        <Input
          placeholder="Tìm service / keyword..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="md:w-72"
        />
      </div>

      <Tabs defaultValue="All">
        <TabsList className="flex h-auto flex-wrap gap-1">
          {categories.map((c) => (
            <TabsTrigger key={c} value={c}>
              {c}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((c) => {
          const items =
            c === "All"
              ? filtered
              : filtered.filter((s) => s.category === c);
          return (
            <TabsContent key={c} value={c} className="mt-6">
              <div className="grid gap-4 md:grid-cols-2">
                {items.length === 0 && (
                  <p className="text-sm text-muted-foreground">Không có kết quả.</p>
                )}
                {items.map((s) => (
                  <Card key={s.key}>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-lg">{s.name}</CardTitle>
                        <Badge variant="outline">{s.category}</Badge>
                      </div>
                      <CardDescription>{s.tagline}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm">
                      <section>
                        <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Key points
                        </h3>
                        <ul className="list-disc space-y-1 pl-5">
                          {s.keyPoints.map((p, i) => (
                            <li key={i}>{p}</li>
                          ))}
                        </ul>
                      </section>
                      {s.specs && s.specs.length > 0 && (
                        <section>
                          <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Specs
                          </h3>
                          <dl className="grid grid-cols-1 gap-1">
                            {s.specs.map((sp, i) => (
                              <div key={i} className="flex gap-2">
                                <dt className="min-w-32 font-medium">{sp.label}:</dt>
                                <dd className="text-muted-foreground">{sp.value}</dd>
                              </div>
                            ))}
                          </dl>
                        </section>
                      )}
                      <section>
                        <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Use cases
                        </h3>
                        <ul className="list-disc space-y-1 pl-5">
                          {s.useCases.map((u, i) => (
                            <li key={i}>{u}</li>
                          ))}
                        </ul>
                      </section>
                      <section>
                        <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Exam tips
                        </h3>
                        <ul className="list-disc space-y-1 pl-5">
                          {s.examTips.map((t, i) => (
                            <li key={i}>{t}</li>
                          ))}
                        </ul>
                      </section>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
