"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandPalette } from "@/components/command-palette";
import { Button } from "@/components/ui/button";

export function Header() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  // Dispatch custom event for sidebar to listen
  React.useEffect(() => {
    window.dispatchEvent(new CustomEvent("toggle-sidebar", { detail: menuOpen }));
  }, [menuOpen]);

  // Listen for sidebar close (when navigating)
  React.useEffect(() => {
    const handler = () => setMenuOpen(false);
    window.addEventListener("sidebar-closed", handler);
    return () => window.removeEventListener("sidebar-closed", handler);
  }, []);

  return (
    <header className="sticky top-0 z-50 flex h-14 items-center justify-between gap-2 border-b bg-background/95 px-3 backdrop-blur lg:px-6">
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          className="lg:hidden shrink-0"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
        <span className="hidden sm:inline-block text-sm text-muted-foreground truncate">
          AWS Certified Solutions Architect — Associate
        </span>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <CommandPalette />
        <ThemeToggle />
      </div>
    </header>
  );
}
