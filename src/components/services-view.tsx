"use client";

import * as React from "react";
import { BookA, Sparkles, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { awsServices, SERVICE_CATEGORIES } from "@/data/services";
import { Mermaid } from "@/components/mermaid";
import { cn } from "@/lib/utils";

function ServiceCard({ s }: { s: (typeof awsServices)[number] }) {
  const [open, setOpen] = React.useState(false);
  const hasDiagram = !!s.diagram;

  return (
    <article
      className={cn(
        "rounded-md border p-4 transition-colors",
        hasDiagram ? "cursor-pointer hover:border-primary/50" : "hover:border-primary/50",
        open && "md:col-span-2"
      )}
      onClick={() => hasDiagram && setOpen((v) => !v)}
    >
      <div className="mb-1 flex flex-wrap items-center gap-2">
        <h3 className="font-semibold">{s.name}</h3>
        <Badge variant="outline" className="text-[10px]">
          {s.category}
        </Badge>
        <span className="text-xs text-muted-foreground">{s.short}</span>
        {hasDiagram && (
          <ChevronDown
            className={cn(
              "ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        )}
      </div>
      <p className="text-sm">{s.oneLiner}</p>
      {s.whenToUse && (
        <p className="mt-2 text-xs text-muted-foreground">
          <b className="text-foreground/80">Khi dùng:</b> {s.whenToUse}
        </p>
      )}
      {s.exam && (
        <p className="mt-2 flex items-start gap-2 text-xs text-emerald-700 dark:text-emerald-300">
          <Sparkles className="mt-0.5 h-3 w-3 shrink-0" />
          <span>
            <b>Exam tip:</b> {s.exam}
          </span>
        </p>
      )}
      {open && s.diagram && (
        <div className="mt-3" onClick={(e) => e.stopPropagation()}>
          <Mermaid chart={s.diagram} id={`svc-${s.name}`} />
        </div>
      )}
    </article>
  );
}

export function ServicesView() {
  const [q, setQ] = React.useState("");
  const [cat, setCat] = React.useState<string>("All");

  const filtered = React.useMemo(() => {
    const query = q.trim().toLowerCase();
    return awsServices
      .filter((s) => (cat === "All" ? true : s.category === cat))
      .filter((s) =>
        !query
          ? true
          : [s.name, s.short, s.oneLiner, s.whenToUse ?? "", s.exam ?? ""]
              .join(" ")
              .toLowerCase()
              .includes(query)
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [q, cat]);

  const groupedByLetter = React.useMemo(() => {
    const map = new Map<string, typeof awsServices>();
    for (const s of filtered) {
      const k = s.name[0].toUpperCase();
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(s);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div className="space-y-6">
      <header>
        <div className="mb-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <BookA className="h-3.5 w-3.5" /> AWS Services A–Z
        </div>
        <h1 className="text-2xl font-bold">
          Glossary {awsServices.length}+ service liên quan SAA-C03
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Mô tả một câu + &ldquo;khi nào dùng&rdquo; + tip thi. Nhanh ôn tên khi gặp câu hỏi
          trong đề. Click vào service có biểu tượng ▾ để xem sơ đồ.
        </p>
      </header>

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <Input
          placeholder="Tìm service..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="md:max-w-sm"
        />
        <div className="flex flex-wrap gap-1.5">
          {["All", ...SERVICE_CATEGORIES].map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs transition-colors",
                cat === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "hover:bg-accent"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        {filtered.length}/{awsServices.length} service
      </p>

      <div className="space-y-8">
        {groupedByLetter.map(([letter, items]) => (
          <section key={letter}>
            <h2 className="mb-3 text-2xl font-bold text-muted-foreground">{letter}</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {items.map((s) => (
                <ServiceCard key={s.name} s={s} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
