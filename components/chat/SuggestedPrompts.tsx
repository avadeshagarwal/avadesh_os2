"use client";

import { Sparkles, FolderKanban, ListTodo, PenLine, Lightbulb } from "lucide-react";

const PROMPTS = [
  { icon: ListTodo, text: "What should I work on today?" },
  { icon: FolderKanban, text: "Summarize my projects." },
  { icon: Sparkles, text: "Show unfinished work." },
  { icon: PenLine, text: "Generate today's content." },
  { icon: Lightbulb, text: "Review my ideas." },
];

export function SuggestedPrompts({ onSelect }: { onSelect: (text: string) => void }) {
  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {PROMPTS.map((p) => (
        <button
          key={p.text}
          onClick={() => onSelect(p.text)}
          className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3 text-left text-sm transition-colors hover:border-accent/40 hover:bg-muted/50"
        >
          <p.icon className="h-4 w-4 shrink-0 text-accent" />
          {p.text}
        </button>
      ))}
    </div>
  );
}
