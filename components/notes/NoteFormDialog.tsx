"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Note } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";

export interface NoteFormValue {
  title: string;
  content: string;
  tags: string[];
  category: Note["category"];
  pinned: boolean;
  favorite: boolean;
}

const EMPTY: NoteFormValue = { title: "", content: "", tags: [], category: "General", pinned: false, favorite: false };

export function NoteFormDialog({
  open,
  onOpenChange,
  onSubmit,
  initial,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSubmit: (value: NoteFormValue) => void;
  initial?: Note | null;
}) {
  const [value, setValue] = useState<NoteFormValue>(EMPTY);
  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    if (open) {
      setValue(
        initial
          ? {
              title: initial.title,
              content: initial.content,
              tags: initial.tags,
              category: initial.category,
              pinned: initial.pinned,
              favorite: initial.favorite,
            }
          : EMPTY
      );
      setTagInput("");
    }
  }, [open, initial]);

  const canSubmit = value.title.trim().length > 0;

  const addTag = () => {
    const tag = tagInput.trim().replace(/^#/, "");
    if (tag && !value.tags.includes(tag)) {
      setValue((v) => ({ ...v, tags: [...v.tags, tag] }));
    }
    setTagInput("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initial ? "Edit note" : "New note"}</DialogTitle>
          <DialogDescription>{initial ? "Update this note." : "Capture something worth remembering."}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="note-title">Title</Label>
            <Input id="note-title" autoFocus value={value.title} onChange={(e) => setValue((v) => ({ ...v, title: e.target.value }))} placeholder="e.g. Tax site — intake funnel notes" />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="note-content">Content</Label>
            <Textarea id="note-content" value={value.content} onChange={(e) => setValue((v) => ({ ...v, content: e.target.value }))} placeholder="Write your note…" rows={5} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Category</Label>
              <Select value={value.category} onValueChange={(v) => setValue((s) => ({ ...s, category: v as Note["category"] }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="General">General</SelectItem>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="note-tags">Tags</Label>
              <Input
                id="note-tags"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(); } }}
                onBlur={addTag}
                placeholder="Type + Enter"
              />
            </div>
          </div>

          {value.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {value.tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setValue((v) => ({ ...v, tags: v.tags.filter((t) => t !== tag) }))}
                  className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-destructive/15 hover:text-destructive"
                >
                  #{tag} ×
                </button>
              ))}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button disabled={!canSubmit} onClick={() => { onSubmit(value); onOpenChange(false); }}>
            {initial ? "Save changes" : "Create note"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
