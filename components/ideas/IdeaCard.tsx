"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IdeaStatusBadge } from "@/components/shared/StatusBadges";
import { Idea } from "@/lib/types";
import { formatDate, cn } from "@/lib/utils";
import { Lightbulb, Trash2, Gauge } from "lucide-react";

function scoreColor(score: number) {
  if (score >= 75) return "text-success";
  if (score >= 50) return "text-accent";
  return "text-muted-foreground";
}

export function IdeaCard({ idea, onDelete }: { idea: Idea; onDelete: (i: Idea) => void }) {
  return (
    <Card className="group flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex items-start justify-between gap-2 p-5 pb-2">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
          <Lightbulb className="h-4 w-4" />
        </div>
        <div className="flex items-center gap-2">
          <div className={cn("flex items-center gap-1 font-mono text-sm font-semibold", scoreColor(idea.potentialScore))}>
            <Gauge className="h-3.5 w-3.5" />
            {idea.potentialScore}
          </div>
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={() => onDelete(idea)}
            className="opacity-0 transition-opacity group-hover:opacity-100"
            aria-label="Delete idea"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div className="flex-1 px-5">
        <h3 className="font-display text-base font-semibold leading-snug">{idea.title}</h3>
        <p className="mt-1.5 line-clamp-3 text-sm text-muted-foreground">{idea.description}</p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border px-5 py-3">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono text-[10px]">{idea.category}</Badge>
          <IdeaStatusBadge status={idea.status} />
        </div>
        <span className="text-xs text-muted-foreground">{formatDate(idea.createdAt)}</span>
      </div>
    </Card>
  );
}
