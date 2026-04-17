"use client";

import * as React from "react";

const KEY = "saa-bookmarks-v1";

function load(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function save(v: string[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(v));
}

export function useBookmarks() {
  const [slugs, setSlugs] = React.useState<string[]>([]);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setSlugs(load());
    setHydrated(true);
  }, []);

  const toggle = React.useCallback((slug: string) => {
    setSlugs((prev) => {
      const exists = prev.includes(slug);
      const next = exists ? prev.filter((s) => s !== slug) : [...prev, slug];
      save(next);
      return next;
    });
  }, []);

  const has = React.useCallback((slug: string) => slugs.includes(slug), [slugs]);

  return { slugs, hydrated, toggle, has };
}
