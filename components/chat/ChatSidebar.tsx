"use client";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Conversation } from "@/lib/types";
import { cn, timeAgo } from "@/lib/utils";
import { MessageSquare, Plus, Trash2 } from "lucide-react";

export function ChatSidebar({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
}: {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
}) {
  const sorted = [...conversations].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

  return (
    <div className="flex h-full flex-col">
      <div className="p-3">
        <Button onClick={onNew} className="w-full justify-start" variant="secondary">
          <Plus className="h-4 w-4" /> New chat
        </Button>
      </div>
      <ScrollArea className="flex-1 px-3 pb-3">
        <div className="space-y-1">
          {sorted.length === 0 && (
            <p className="px-2 py-6 text-center text-xs text-muted-foreground">No conversations yet.</p>
          )}
          {sorted.map((c) => (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
              className={cn(
                "group flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left transition-colors",
                activeId === c.id ? "bg-accent/12 text-accent" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm">{c.title || "New conversation"}</span>
                <span className="block text-[11px] opacity-70">{timeAgo(c.updatedAt)}</span>
              </span>
              <span
                role="button"
                onClick={(e) => { e.stopPropagation(); onDelete(c.id); }}
                className="shrink-0 rounded p-1 opacity-0 transition-opacity hover:bg-destructive/15 hover:text-destructive group-hover:opacity-100"
              >
                <Trash2 className="h-3 w-3" />
              </span>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
