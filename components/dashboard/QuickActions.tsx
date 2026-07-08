"use client";

import { FolderPlus, ListChecks, StickyNote, Lightbulb, MessageSquare } from "lucide-react";
import { Card } from "@/components/ui/card";

const ACTIONS = [
  { key: "project", icon: FolderPlus, label: "New project" },
  { key: "task", icon: ListChecks, label: "New task" },
  { key: "note", icon: StickyNote, label: "New note" },
  { key: "idea", icon: Lightbulb, label: "New idea" },
  { key: "chat", icon: MessageSquare, label: "Ask AI" },
] as const;

export type QuickActionKey = (typeof ACTIONS)[number]["key"];

export function QuickActions({ onAction }: { onAction: (key: QuickActionKey) => void }) {
  return (
    <Card className="p-2">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {ACTIONS.map((a) => (
          <button
            key={a.key}
            onClick={() => onAction(a.key)}
            className="flex flex-col items-center gap-2 rounded-xl px-3 py-3.5 text-center transition-colors hover:bg-muted"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <a.icon className="h-4 w-4" />
            </span>
            <span className="text-xs font-medium text-foreground">{a.label}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}
