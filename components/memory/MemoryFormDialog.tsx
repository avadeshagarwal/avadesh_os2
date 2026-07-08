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
import { MemoryImportance, WorkspaceCategory } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";

export interface MemoryFormValue {
  title: string;
  summary: string;
  tags: string[];
  importance: MemoryImportance;
  category: WorkspaceCategory;
  date: string;
}

const EMPTY: MemoryFormValue = {
  title: "",
  summary: "",
  tags: [],
  importance: "medium",
  category: "AI Operating System",
  date: new Date().toISOString(),
};

export function MemoryFormDialog({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSubmit: (value: MemoryFormValue) => void;
}) {
  const [value, setValue] = useState<MemoryFormValue>(EMPTY);
  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    if (open) {
      setValue(EMPTY);
      setTagInput("");
    }
  }, [open]);

  const canSubmit = value.title.trim().length > 0 && value.summary.trim().length > 0;

  const addTag = () => {
    const tag = tagInput.trim().replace(/^#/, "");
    if (tag && !value.tags.includes(tag)) setValue((v) => ({ ...v, tags: [...v.tags, tag] }));
    setTagInput("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New memory</DialogTitle>
          <DialogDescription>Manually log something worth remembering long-term.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="mem-title">Title</Label>
            <Input id="mem-title" autoFocus value={value.title} onChange={(e) => setValue((v) => ({ ...v, title: e.target.value }))} placeholder="e.g. Built tax website" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mem-summary">Summary</Label>
            <Textarea id="mem-summary" value={value.summary} onChange={(e) => setValue((v) => ({ ...v, summary: e.target.value }))} placeholder="What happened, and why it matters" rows={3} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Category</Label>
              <Select value={value.category} onValueChange={(v) => setValue((s) => ({ ...s, category: v as WorkspaceCategory }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Importance</Label>
              <Select value={value.importance} onValueChange={(v) => setValue((s) => ({ ...s, importance: v as MemoryImportance }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mem-tags">Tags</Label>
            <Input
              id="mem-tags"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(); } }}
              onBlur={addTag}
              placeholder="Type + Enter"
            />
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
          <Button disabled={!canSubmit} onClick={() => { onSubmit(value); onOpenChange(false); }}>Save memory</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
