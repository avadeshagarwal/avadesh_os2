"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StickyNote, ArrowUpRight, Pin } from "lucide-react";
import { useNotes } from "@/lib/hooks/useEntities";
import { EmptyState } from "@/components/shared/EmptyState";
import { timeAgo } from "@/lib/utils";

export function RecentNotes() {
  const { notes } = useNotes();
  const recent = [...notes].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()).slice(0, 4);

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="flex items-center gap-2">
          <StickyNote className="h-4 w-4 text-accent" /> Recent notes
        </CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/notes">
            View all <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-1">
        {recent.length === 0 ? (
          <EmptyState icon={StickyNote} title="No notes yet" description="Capture your first note." className="py-8" />
        ) : (
          recent.map((n) => (
            <Link
              key={n.id}
              href="/notes"
              className="flex items-start gap-2 rounded-lg px-2 py-2 transition-colors hover:bg-muted/60"
            >
              {n.pinned && <Pin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{n.title}</p>
                <p className="truncate text-xs text-muted-foreground">{n.content}</p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">{timeAgo(n.updatedAt)}</span>
            </Link>
          ))
        )}
      </CardContent>
    </Card>
  );
}
