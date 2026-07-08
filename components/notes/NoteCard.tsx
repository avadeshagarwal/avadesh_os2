"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Note } from "@/lib/types";
import { formatDateShort, cn } from "@/lib/utils";
import { Pin, Star, Pencil, Trash2 } from "lucide-react";

export function NoteCard({
  note,
  onTogglePin,
  onToggleFavorite,
  onEdit,
  onDelete,
}: {
  note: Note;
  onTogglePin: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onEdit: (n: Note) => void;
  onDelete: (n: Note) => void;
}) {
  return (
    <Card className="flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex items-start justify-between gap-2 p-5 pb-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            {note.pinned && <Pin className="h-3.5 w-3.5 shrink-0 text-accent" />}
            <h3 className="truncate font-display text-base font-semibold">{note.title}</h3>
          </div>
          <Badge variant="outline" className="mt-1.5 font-mono text-[10px]">{note.category}</Badge>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Button size="icon-sm" variant="ghost" onClick={() => onToggleFavorite(note.id)} aria-label="Favorite">
            <Star className={cn("h-3.5 w-3.5", note.favorite && "fill-accent text-accent")} />
          </Button>
          <Button size="icon-sm" variant="ghost" onClick={() => onTogglePin(note.id)} aria-label="Pin">
            <Pin className={cn("h-3.5 w-3.5", note.pinned && "fill-accent text-accent")} />
          </Button>
        </div>
      </div>

      <div className="flex-1 px-5">
        <p className="line-clamp-4 text-sm text-muted-foreground">{note.content}</p>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5 px-5">
        {note.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">#{tag}</span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border px-5 py-3">
        <span className="text-xs text-muted-foreground">Updated {formatDateShort(note.updatedAt)}</span>
        <div className="flex items-center gap-1">
          <Button size="icon-sm" variant="ghost" onClick={() => onEdit(note)} aria-label="Edit note">
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button size="icon-sm" variant="ghost" onClick={() => onDelete(note)} aria-label="Delete note">
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
