"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, ArrowUpRight } from "lucide-react";
import { useMemories } from "@/lib/hooks/useEntities";
import { EmptyState } from "@/components/shared/EmptyState";
import { ImportanceDots } from "@/components/shared/StatusBadges";
import { formatDateShort } from "@/lib/utils";

export function RecentMemories() {
  const { memories } = useMemories();
  const recent = [...memories].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 4);

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-accent" /> Recent memories
        </CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/memory">
            View all <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-1">
        {recent.length === 0 ? (
          <EmptyState icon={Brain} title="No memories yet" description="Your long-term AI memory will appear here." className="py-8" />
        ) : (
          recent.map((m) => (
            <Link key={m.id} href="/memory" className="flex items-start gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted/60">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{m.title}</p>
                <p className="truncate text-xs text-muted-foreground">{m.summary}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1.5">
                <ImportanceDots importance={m.importance} />
                <span className="text-xs text-muted-foreground">{formatDateShort(m.date)}</span>
              </div>
            </Link>
          ))
        )}
      </CardContent>
    </Card>
  );
}
