"use client";

import * as React from "react";
import { useTheme } from "next-themes";

export function Mermaid({ chart, id }: { chart: string; id: string }) {
  const { resolvedTheme } = useTheme();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [status, setStatus] = React.useState<"loading" | "ok" | "error">("loading");
  const [errMsg, setErrMsg] = React.useState("");

  React.useEffect(() => {
    let cancelled = false;
    const el = containerRef.current;
    if (!el) return;

    setStatus("loading");

    (async () => {
      try {
        const { default: mermaid } = await import("mermaid");

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "loose",
          theme: resolvedTheme === "dark" ? "dark" : "default",
          fontFamily: "inherit",
        });

        // Clean id for mermaid (only alphanumeric + dash)
        const safeId = `mmd-${id.replace(/[^a-zA-Z0-9]/g, "")}-${Date.now()}`;

        // Use a temporary detached div for rendering
        const tempDiv = document.createElement("div");
        tempDiv.id = safeId;
        tempDiv.style.display = "none";
        document.body.appendChild(tempDiv);

        try {
          const { svg } = await mermaid.render(safeId, chart);
          if (!cancelled && el) {
            el.innerHTML = svg;
            const svgEl = el.querySelector("svg");
            if (svgEl) {
              svgEl.style.width = "100%";
              svgEl.style.minWidth = "600px";
              svgEl.style.height = "auto";
              svgEl.style.minHeight = "200px";
              svgEl.removeAttribute("height");
              svgEl.setAttribute("preserveAspectRatio", "xMidYMid meet");
            }
            setStatus("ok");
          }
        } finally {
          // Clean up temp element
          tempDiv.remove();
          // Also remove any leftover mermaid elements
          const leftover = document.getElementById(`d${safeId}`);
          leftover?.remove();
        }
      } catch (e: unknown) {
        if (!cancelled) {
          setErrMsg(e instanceof Error ? e.message : String(e));
          setStatus("error");
        }
      }
    })();

    return () => { cancelled = true; };
  }, [chart, id, resolvedTheme]);

  if (status === "error") {
    return (
      <pre className="rounded-md bg-destructive/10 p-3 text-xs text-destructive whitespace-pre-wrap">
        Mermaid error: {errMsg}
      </pre>
    );
  }

  return (
    <div className="overflow-x-auto rounded-md border bg-card p-4">
      {status === "loading" && (
        <p className="text-center text-sm text-muted-foreground py-6">Đang tải sơ đồ…</p>
      )}
      <div ref={containerRef} className="[&>svg]:mx-auto" />
    </div>
  );
}
