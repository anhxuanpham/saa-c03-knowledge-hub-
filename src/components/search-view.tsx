"use client";

import * as React from "react";
import Link from "next/link";
import Fuse from "fuse.js";
import {
  FileText,
  Network,
  Search as SearchIcon,
  StickyNote,
  GitCompare,
  Gauge,
  GitBranch,
  BookA,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { notes } from "@/data/notes";
import { cheatServices } from "@/data/cheatsheet";
import { diagrams } from "@/data/diagrams";
import { comparisons } from "@/data/comparisons";
import { limits } from "@/data/limits";
import { decisions } from "@/data/decisions";
import { awsServices } from "@/data/services";

type IndexedItem = {
  kind: "note" | "cheat" | "diagram" | "compare" | "limit" | "decide" | "service";
  href: string;
  title: string;
  subtitle: string;
  body: string;
  tags?: string[];
};

function buildIndex(): IndexedItem[] {
  const items: IndexedItem[] = [];

  for (const n of notes) {
    const body = [
      n.summary,
      ...n.sections.flatMap((s) => [
        s.heading,
        ...(s.paragraphs ?? []),
        ...(s.bullets ?? []),
        s.callout?.text ?? "",
      ]),
    ].join(" \n ");
    items.push({
      kind: "note",
      href: `/notes/${n.slug}`,
      title: n.title,
      subtitle: n.topic,
      body,
      tags: n.tags,
    });
  }

  for (const s of cheatServices) {
    const body = [
      s.tagline,
      ...s.keyPoints,
      ...s.useCases,
      ...s.examTips,
      ...(s.specs ?? []).map((sp) => `${sp.label}: ${sp.value}`),
    ].join(" \n ");
    items.push({
      kind: "cheat",
      href: `/cheatsheet#${s.key}`,
      title: s.name,
      subtitle: `Cheat · ${s.category}`,
      body,
    });
  }

  for (const d of diagrams) {
    items.push({
      kind: "diagram",
      href: `/diagrams#${d.slug}`,
      title: d.title,
      subtitle: "Architecture Diagram",
      body: d.description + " " + d.chart,
    });
  }

  for (const c of comparisons) {
    items.push({
      kind: "compare",
      href: `/compare`,
      title: c.title,
      subtitle: "Comparison",
      body:
        c.summary +
        " " +
        c.columns.join(" ") +
        " " +
        c.rows.map((r) => r.attribute + " " + r.values.join(" ")).join(" ") +
        " " +
        (c.verdict ?? ""),
      tags: c.tags,
    });
  }

  for (const l of limits) {
    items.push({
      kind: "limit",
      href: "/limits",
      title: `${l.service} — ${l.attribute}`,
      subtitle: `Limit · ${l.category}`,
      body: `${l.value} ${l.note ?? ""}`,
    });
  }

  for (const dt of decisions) {
    items.push({
      kind: "decide",
      href: "/decide",
      title: dt.title,
      subtitle: "Decision Tree",
      body:
        dt.summary +
        " " +
        Object.values(dt.nodes)
          .map(
            (n) =>
              (n.question ?? "") +
              " " +
              (n.answer ?? "") +
              " " +
              (n.detail ?? "") +
              " " +
              (n.options ?? []).map((o) => o.label).join(" ")
          )
          .join(" "),
      tags: dt.tags,
    });
  }

  for (const s of awsServices) {
    items.push({
      kind: "service",
      href: `/services`,
      title: s.name,
      subtitle: `Service · ${s.category}`,
      body: `${s.short} ${s.oneLiner} ${s.whenToUse ?? ""} ${s.exam ?? ""}`,
    });
  }

  return items;
}

const kindMeta: Record<IndexedItem["kind"], { label: string; icon: React.ElementType }> = {
  note: { label: "Note", icon: StickyNote },
  cheat: { label: "Cheat", icon: FileText },
  diagram: { label: "Diagram", icon: Network },
  compare: { label: "Compare", icon: GitCompare },
  limit: { label: "Limit", icon: Gauge },
  decide: { label: "Decide", icon: GitBranch },
  service: { label: "Service", icon: BookA },
};

export function SearchView() {
  const [q, setQ] = React.useState("");

  const items = React.useMemo(() => buildIndex(), []);

  const fuse = React.useMemo(
    () =>
      new Fuse(items, {
        keys: [
          { name: "title", weight: 0.6 },
          { name: "subtitle", weight: 0.1 },
          { name: "tags", weight: 0.15 },
          { name: "body", weight: 0.15 },
        ],
        threshold: 0.35,
        ignoreLocation: true,
        minMatchCharLength: 2,
      }),
    [items]
  );

  const results = React.useMemo(() => {
    const query = q.trim();
    if (!query) return [];
    return fuse.search(query).slice(0, 50);
  }, [q, fuse]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Tìm kiếm</h1>
        <p className="text-sm text-muted-foreground">
          Full-text search qua notes, cheat sheet và diagrams. Index chạy hoàn toàn
          trên trình duyệt.
        </p>
      </div>

      <div className="relative">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          autoFocus
          placeholder="S3 lifecycle, VPC endpoint, Aurora global, Spot..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="pl-9 h-11 text-base"
        />
      </div>

      {q.trim() && (
        <p className="text-sm text-muted-foreground">
          {results.length > 0
            ? `Tìm thấy ${results.length} kết quả`
            : "Không có kết quả phù hợp."}
        </p>
      )}

      <ul className="space-y-2">
        {results.map(({ item }, i) => (
          <ResultRow key={`${item.href}-${i}`} item={item} q={q} />
        ))}
      </ul>
    </div>
  );
}

function ResultRow({ item, q }: { item: IndexedItem; q: string }) {
  const meta = kindMeta[item.kind];
  const Icon = meta.icon;
  const snippet = buildSnippet(item.body, q);
  return (
    <li>
      <Link
        href={item.href}
        className="block rounded-md border p-4 transition-colors hover:border-primary/50 hover:bg-accent/40"
      >
        <div className="flex items-start gap-3">
          <Icon className="mt-0.5 h-4 w-4 text-muted-foreground shrink-0" />
          <div className="flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="outline">{meta.label}</Badge>
              <span>{item.subtitle}</span>
            </div>
            <div className="font-medium">{item.title}</div>
            {snippet && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {snippet}
              </p>
            )}
          </div>
        </div>
      </Link>
    </li>
  );
}

function buildSnippet(text: string, q: string, ctx = 80) {
  if (!text) return "";
  const query = q.trim().toLowerCase();
  const low = text.toLowerCase();
  const i = low.indexOf(query);
  if (i < 0) return text.slice(0, 200);
  const start = Math.max(0, i - ctx);
  const end = Math.min(text.length, i + query.length + ctx);
  return (
    (start > 0 ? "…" : "") +
    text.slice(start, end) +
    (end < text.length ? "…" : "")
  );
}
