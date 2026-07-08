"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PriorityBadge } from "@/components/shared/StatusBadges";
import { Target } from "lucide-react";
import { useTasks } from "@/lib/hooks/useEntities";
import { EmptyState } from "@/components/shared/EmptyState";
import { formatDateShort } from "@/lib/utils";

const WEIGHT: Record<string, number> = { urgent: 3, high: 2, medium: 1, low: 0 };

export function PriorityList() {
  const { tasks } = useTasks();

  const top3 = useMemo(() => {
    return [...tasks]
      .filter((t) => t.status !== "done")
      .sort((a, b) => {
        const w = WEIGHT[b.priority] - WEIGHT[a.priority];
        if (w !== 0) return w;
        const da = a.deadline ? new Date(a.deadline).getTime() : Infinity;
        const db = b.deadline ? new Date(b.deadline).getTime() : Infinity;
        return da - db;
      })
      .slice(0, 3);
  }, [tasks]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-4 w-4 text-accent" /> Top 3 priorities
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2.5">
        {top3.length === 0 && (
          <EmptyState icon={Target} title="Nothing urgent" description="You're clear of high-priority work." className="py-8" />
        )}
        {top3.map((t, i) => (
          <div key={t.id} className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 font-mono text-xs font-semibold text-accent">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{t.title}</p>
              {t.deadline && <p className="text-xs text-muted-foreground">Due {formatDateShort(t.deadline)}</p>}
            </div>
            <PriorityBadge priority={t.priority} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
