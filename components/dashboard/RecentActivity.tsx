"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, FolderKanban, CheckSquare, StickyNote, Lightbulb } from "lucide-react";
import { useProjects, useTasks, useNotes, useIdeas } from "@/lib/hooks/useEntities";
import { timeAgo } from "@/lib/utils";
import { EmptyState } from "@/components/shared/EmptyState";

type Item = { id: string; icon: typeof FolderKanban; label: string; timestamp: string };

export function RecentActivity() {
  const { projects } = useProjects();
  const { tasks } = useTasks();
  const { notes } = useNotes();
  const { ideas } = useIdeas();

  const items = useMemo<Item[]>(() => {
    const out: Item[] = [];
    projects.forEach((p) => out.push({ id: p.id, icon: FolderKanban, label: `Updated project "${p.name}"`, timestamp: p.updatedAt }));
    tasks.forEach((t) => out.push({ id: t.id, icon: CheckSquare, label: `${t.status === "done" ? "Completed" : "Updated"} task "${t.title}"`, timestamp: t.updatedAt }));
    notes.forEach((n) => out.push({ id: n.id, icon: StickyNote, label: `Edited note "${n.title}"`, timestamp: n.updatedAt }));
    ideas.forEach((i) => out.push({ id: i.id, icon: Lightbulb, label: `Captured idea "${i.title}"`, timestamp: i.createdAt }));
    return out.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 8);
  }, [projects, tasks, notes, ideas]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-accent" /> Recent activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <EmptyState icon={Activity} title="No activity yet" description="Start creating to see your history here." className="py-8" />
        ) : (
          <ol className="relative space-y-4 pl-1">
            {items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li key={`${item.id}-${idx}`} className="relative flex gap-3">
                  <div className="relative flex flex-col items-center">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-muted">
                      <Icon className="h-3 w-3 text-muted-foreground" />
                    </span>
                    {idx < items.length - 1 && <span className="mt-1 h-full w-px flex-1 bg-border" />}
                  </div>
                  <div className="min-w-0 flex-1 pb-1">
                    <p className="truncate text-sm">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{timeAgo(item.timestamp)}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
