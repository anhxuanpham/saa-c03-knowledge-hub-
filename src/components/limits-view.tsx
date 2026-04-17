"use client";

import * as React from "react";
import { Gauge } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { limits, LIMIT_CATEGORIES } from "@/data/limits";
import { cn } from "@/lib/utils";

export function LimitsView() {
  const [q, setQ] = React.useState("");
  const [cat, setCat] = React.useState<string>("All");

  const filtered = React.useMemo(() => {
    const query = q.trim().toLowerCase();
    return limits.filter((l) => {
      if (cat !== "All" && l.category !== cat) return false;
      if (!query) return true;
      return [l.service, l.attribute, l.value, l.note ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [q, cat]);

  const grouped = React.useMemo(() => {
    const map = new Map<string, typeof limits>();
    for (const l of filtered) {
      if (!map.has(l.service)) map.set(l.service, []);
      map.get(l.service)!.push(l);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div className="space-y-6">
      <header>
        <div className="mb-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Gauge className="h-3.5 w-3.5" /> Limits & Quotas
        </div>
        <h1 className="text-2xl font-bold">Con số hay bị hỏi trong bài thi</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Bảng các giới hạn, quota và threshold hay xuất hiện. Gợi ý: search
          nhanh rồi note vào flashcards để ghim số.
        </p>
      </header>

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <Input
          placeholder="Tìm: lambda timeout, S3 object size, gp3 IOPS..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="md:max-w-md"
        />
        <div className="flex flex-wrap gap-1.5">
          {["All", ...LIMIT_CATEGORIES].map((c) => (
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
        {filtered.length} / {limits.length} quotas • {grouped.length} service
      </p>

      <div className="space-y-6">
        {grouped.map(([service, rows]) => (
          <section key={service}>
            <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold">
              {service}
              <Badge variant="outline" className="text-[10px]">
                {rows[0].category}
              </Badge>
            </h2>
            <div className="overflow-x-auto rounded-md border">
              <table className="w-full border-collapse text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th className="border-b px-3 py-2 text-left font-medium text-muted-foreground">
                      Attribute
                    </th>
                    <th className="border-b border-l px-3 py-2 text-left font-medium text-muted-foreground">
                      Giá trị
                    </th>
                    <th className="border-b border-l px-3 py-2 text-left font-medium text-muted-foreground">
                      Ghi chú
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={i} className={cn("border-t", i % 2 === 0 && "bg-muted/20")}>
                      <td className="px-3 py-2 font-medium">{r.attribute}</td>
                      <td className="border-l px-3 py-2 text-emerald-600 dark:text-emerald-400">
                        {r.value}
                      </td>
                      <td className="border-l px-3 py-2 text-muted-foreground">
                        {r.note ?? "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Không có limit phù hợp. Thử bớt filter hoặc search keyword khác.
          </p>
        )}
      </div>
    </div>
  );
}
