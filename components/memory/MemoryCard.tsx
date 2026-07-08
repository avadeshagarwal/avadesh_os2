"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ImportanceDots } from "@/components/shared/StatusBadges";
import { MemoryItem } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { Brain, Trash2 } from "lucide-react";

export function MemoryCard({ memory, onDelete }: { memory: MemoryItem; onDelete: (m: MemoryItem) => void }) {
  return (
    <Card className="group relative flex flex-col overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-soft">
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/[0.07] blur-2xl" />
      <div className="flex items-start justify-between gap-2 p-5 pb-2">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
          <Brain className="h-4 w-4" />
        </div>
        <Button
          size="icon-sm"
          variant="ghost"
          onClick={() => onDelete(memory)}
          className="opacity-0 transition-opacity group-hover:opacity-100"
          aria-label="Delete memory"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>

      <div className="flex-1 px-5">
        <h3 className="font-display text-base font-semibold leading-snug">{memory.title}</h3>
        <p className="mt-1.5 line-clamp-3 text-sm text-muted-foreground">{memory.summary}</p>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5 px-5">
        {memory.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">#{tag}</span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border px-5 py-3">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono text-[10px]">{memory.category}</Badge>
          <ImportanceDots importance={memory.importance} />
        </div>
        <span className="text-xs text-muted-foreground">{formatDate(memory.date)}</span>
      </div>
    </Card>
  );
}
