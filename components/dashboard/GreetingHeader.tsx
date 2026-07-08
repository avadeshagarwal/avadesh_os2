"use client";

import { useMemo } from "react";
import { greeting } from "@/lib/utils";
import { useSettings } from "@/lib/hooks/useSettings";
import { useTasks } from "@/lib/hooks/useEntities";

const PRIORITY_WEIGHT: Record<string, number> = { urgent: 3, high: 2, medium: 1, low: 0 };

export function GreetingHeader() {
  const { settings, hydrated } = useSettings();
  const { tasks } = useTasks();

  const todayFocus = useMemo(() => {
    const open = tasks.filter((t) => t.status !== "done");
    if (open.length === 0) return null;
    return [...open].sort((a, b) => {
      const w = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      if (w !== 0) return w;
      const da = a.deadline ? new Date(a.deadline).getTime() : Infinity;
      const db = b.deadline ? new Date(b.deadline).getTime() : Infinity;
      return da - db;
    })[0];
  }, [tasks]);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{today}</p>
          <h1 className="mt-1.5 font-display text-2xl font-semibold tracking-tight sm:text-3xl text-balance">
            {hydrated ? greeting(settings.name) : "Welcome back"}
          </h1>
          {todayFocus ? (
            <p className="mt-2.5 max-w-xl text-sm text-muted-foreground">
              Today&apos;s focus:{" "}
              <span className="font-medium text-foreground">{todayFocus.title}</span> — marked{" "}
              <span className="capitalize">{todayFocus.priority}</span> priority.
            </p>
          ) : (
            <p className="mt-2.5 max-w-xl text-sm text-muted-foreground">
              Nothing urgent on the board — a good day to move an idea forward.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
