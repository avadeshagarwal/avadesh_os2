"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarClock, ArrowUpRight } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useTasks } from "@/lib/hooks/useEntities";
import { formatDateShort, isOverdue } from "@/lib/utils";
import { EmptyState } from "@/components/shared/EmptyState";
import { cn } from "@/lib/utils";

export function UpcomingTasks() {
  const { tasks, toggleTaskStatus } = useTasks();

  const upcoming = useMemo(() => {
    return [...tasks]
      .filter((t) => t.status !== "done" && t.deadline)
      .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())
      .slice(0, 6);
  }, [tasks]);

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="flex items-center gap-2">
          <CalendarClock className="h-4 w-4 text-accent" /> Upcoming tasks
        </CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/tasks">
            View all <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-1.5">
        {upcoming.length === 0 ? (
          <EmptyState icon={CalendarClock} title="Nothing scheduled" description="Add a deadline to a task to see it here." className="py-8" />
        ) : (
          upcoming.map((t) => (
            <div key={t.id} className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted/60">
              <Checkbox checked={t.status === "done"} onCheckedChange={() => toggleTaskStatus(t.id)} />
              <span className="min-w-0 flex-1 truncate text-sm">{t.title}</span>
              <span
                className={cn(
                  "shrink-0 text-xs",
                  isOverdue(t.deadline) ? "font-medium text-destructive" : "text-muted-foreground"
                )}
              >
                {formatDateShort(t.deadline!)}
              </span>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
