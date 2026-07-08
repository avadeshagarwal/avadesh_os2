"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Search,
  FolderKanban,
  CheckSquare,
  StickyNote,
  Lightbulb,
  FileText,
  Brain,
  CornerDownLeft,
} from "lucide-react";
import { useProjects, useTasks, useNotes, useMemories, useIdeas, useDocuments } from "@/lib/hooks/useEntities";
import { SearchResult } from "@/lib/types";
import { cn } from "@/lib/utils";

const KIND_ICON = {
  project: FolderKanban,
  task: CheckSquare,
  note: StickyNote,
  idea: Lightbulb,
  document: FileText,
  memory: Brain,
} as const;

const KIND_LABEL: Record<SearchResult["kind"], string> = {
  project: "Projects",
  task: "Tasks",
  note: "Notes",
  idea: "Ideas",
  document: "Documents",
  memory: "Memory",
};

export function GlobalSearch({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { projects } = useProjects();
  const { tasks } = useTasks();
  const { notes } = useNotes();
  const { memories } = useMemories();
  const { ideas } = useIdeas();
  const { documents } = useDocuments();

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const out: SearchResult[] = [];

    projects.forEach((p) => {
      if (p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) {
        out.push({ id: p.id, kind: "project", title: p.name, subtitle: p.category, href: "/projects" });
      }
    });
    tasks.forEach((t) => {
      if (t.title.toLowerCase().includes(q)) {
        out.push({ id: t.id, kind: "task", title: t.title, subtitle: t.status.replace("-", " "), href: "/tasks" });
      }
    });
    notes.forEach((n) => {
      if (n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.tags.some((t) => t.toLowerCase().includes(q))) {
        out.push({ id: n.id, kind: "note", title: n.title, subtitle: n.category, href: "/notes" });
      }
    });
    memories.forEach((m) => {
      if (m.title.toLowerCase().includes(q) || m.summary.toLowerCase().includes(q) || m.tags.some((t) => t.toLowerCase().includes(q))) {
        out.push({ id: m.id, kind: "memory", title: m.title, subtitle: m.category, href: "/memory" });
      }
    });
    ideas.forEach((i) => {
      if (i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)) {
        out.push({ id: i.id, kind: "idea", title: i.title, subtitle: i.category, href: "/ideas" });
      }
    });
    documents.forEach((d) => {
      if (d.name.toLowerCase().includes(q) || d.summary.toLowerCase().includes(q)) {
        out.push({ id: d.id, kind: "document", title: d.name, subtitle: d.category, href: "/documents" });
      }
    });

    return out.slice(0, 40);
  }, [query, projects, tasks, notes, memories, ideas, documents]);

  const grouped = useMemo(() => {
    const map = new Map<SearchResult["kind"], SearchResult[]>();
    results.forEach((r) => {
      if (!map.has(r.kind)) map.set(r.kind, []);
      map.get(r.kind)!.push(r);
    });
    return map;
  }, [results]);

  const goTo = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl gap-0 p-0 top-[20%] translate-y-0">
        <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, tasks, notes, memory, ideas, documents…"
            className="h-auto border-0 bg-transparent p-0 shadow-none focus-visible:ring-0"
          />
          <kbd className="hidden sm:inline-block rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {query.trim() === "" && (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              Start typing to search everything in your workspace.
            </p>
          )}
          {query.trim() !== "" && results.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground"> No results for &quot;{query}&quot;.</p>
          )}
          {Array.from(grouped.entries()).map(([kind, items]) => {
            const Icon = KIND_ICON[kind];
            return (
              <div key={kind} className="mb-1">
                <p className="px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  {KIND_LABEL[kind]}
                </p>
                {items.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => goTo(r.href)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-muted"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="flex-1 truncate">{r.title}</span>
                    <span className="shrink-0 truncate text-xs text-muted-foreground">{r.subtitle}</span>
                    <CornerDownLeft className="h-3 w-3 shrink-0 text-muted-foreground/50" />
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
