"use client";

import { useMemo, useState } from "react";
import { Plus, Search, StickyNote } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { GridSkeleton } from "@/components/shared/Skeletons";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NoteCard } from "@/components/notes/NoteCard";
import { NoteFormDialog, NoteFormValue } from "@/components/notes/NoteFormDialog";
import { useNotes } from "@/lib/hooks/useEntities";
import { Note } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";

type ViewFilter = "all" | "pinned" | "favorite";

export default function NotesPage() {
  const { notes, addNote, updateNote, removeNote, togglePin, toggleFavorite, hydrated } = useNotes();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [view, setView] = useState<ViewFilter>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Note | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes
      .filter((n) => (view === "pinned" ? n.pinned : view === "favorite" ? n.favorite : true))
      .filter((n) => (category === "all" ? true : n.category === category))
      .filter(
        (n) =>
          !q ||
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.tags.some((t) => t.toLowerCase().includes(q))
      )
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });
  }, [notes, query, category, view]);

  const handleSubmit = (value: NoteFormValue) => {
    if (editing) updateNote(editing.id, value);
    else addNote(value);
    setEditing(null);
  };

  const handleDelete = (n: Note) => {
    if (window.confirm(`Delete "${n.title}"?`)) removeNote(n.id);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Workspace"
        title="Notes"
        description="Freeform notes, organized by category and tag."
        action={
          <Button onClick={() => { setEditing(null); setFormOpen(true); }}>
            <Plus className="h-4 w-4" /> New note
          </Button>
        }
      />

      <Tabs value={view} onValueChange={(v) => setView(v as ViewFilter)}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pinned">Pinned</TabsTrigger>
          <TabsTrigger value="favorite">Favorites</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search notes and tags…" className="pl-9" />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full sm:w-52"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            <SelectItem value="General">General</SelectItem>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {!hydrated ? (
        <GridSkeleton count={6} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={StickyNote}
          title={notes.length === 0 ? "No notes yet" : "No matching notes"}
          description={notes.length === 0 ? "Capture your first note." : "Try a different search, tag, or filter."}
          action={notes.length === 0 ? <Button onClick={() => setFormOpen(true)}><Plus className="h-4 w-4" /> New note</Button> : undefined}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((n) => (
            <NoteCard
              key={n.id}
              note={n}
              onTogglePin={togglePin}
              onToggleFavorite={toggleFavorite}
              onEdit={(note) => { setEditing(note); setFormOpen(true); }}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <NoteFormDialog open={formOpen} onOpenChange={setFormOpen} onSubmit={handleSubmit} initial={editing} />
    </div>
  );
}
