"use client";

import * as React from "react";

const KEY = "aws-saa:progress:v1";

type ProgressMap = Record<number, boolean>;

function read(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") return parsed as ProgressMap;
    return {};
  } catch {
    return {};
  }
}

function write(map: ProgressMap) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(map));
    window.dispatchEvent(new StorageEvent("storage", { key: KEY }));
  } catch {
    // ignore
  }
}

export function useProgress() {
  const [map, setMap] = React.useState<ProgressMap>({});
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMap(read());
    setMounted(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY || e.key === null) setMap(read());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const isDone = React.useCallback((id: number) => !!map[id], [map]);
  const toggle = React.useCallback((id: number) => {
    setMap((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = true;
      write(next);
      return next;
    });
  }, []);
  const setDone = React.useCallback((id: number, done: boolean) => {
    setMap((prev) => {
      const next = { ...prev };
      if (done) next[id] = true;
      else delete next[id];
      write(next);
      return next;
    });
  }, []);
  const reset = React.useCallback(() => {
    write({});
    setMap({});
  }, []);
  const doneCount = React.useMemo(
    () => Object.values(map).filter(Boolean).length,
    [map]
  );

  return { map, isDone, toggle, setDone, reset, doneCount, mounted };
}
