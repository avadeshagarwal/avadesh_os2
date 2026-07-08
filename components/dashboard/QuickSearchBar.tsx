"use client";

import { useState } from "react";
import { Search, FolderKanban, CheckSquare, StickyNote, Lightbulb, FileText, Brain } from "lucide-react";
import { GlobalSearch } from "@/components/search/GlobalSearch";

const CHIPS = [
  { icon: FolderKanban, label: "Projects" },
  { icon: CheckSquare, label: "Tasks" },
  { icon: StickyNote, label: "Notes" },
  { icon: Brain, label: "Memory" },
  { icon: Lightbulb, label: "Ideas" },
  { icon: FileText, label: "Documents" },
];

export function QuickSearchBar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 text-left shadow-card transition-colors hover:border-accent/40"
      >
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
        <span className="flex-1 text-sm text-muted-foreground">Search across your entire workspace…</span>
        <div className="hidden items-center gap-1.5 sm:flex">
          {CHIPS.map((c) => (
            <span key={c.label} className="flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-[11px] text-muted-foreground">
              <c.icon className="h-3 w-3" />
              {c.label}
            </span>
          ))}
        </div>
      </button>
      <GlobalSearch open={open} onOpenChange={setOpen} />
    </>
  );
}
