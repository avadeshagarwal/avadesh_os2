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
import { IdeaStatus, WorkspaceCategory } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";

export interface IdeaFormValue {
  title: string;
  description: string;
  potentialScore: number;
  status: IdeaStatus;
  category: WorkspaceCategory;
}

const EMPTY: IdeaFormValue = { title: "", description: "", potentialScore: 50, status: "inbox", category: "AI Operating System" };

export function IdeaFormDialog({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSubmit: (value: IdeaFormValue) => void;
}) {
  const [value, setValue] = useState<IdeaFormValue>(EMPTY);

  useEffect(() => {
    if (open) setValue(EMPTY);
  }, [open]);

  const canSubmit = value.title.trim().length > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New idea</DialogTitle>
          <DialogDescription>Drop it in the inbox — refine it later.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="idea-title">Title</Label>
            <Input id="idea-title" autoFocus value={value.title} onChange={(e) => setValue((v) => ({ ...v, title: e.target.value }))} placeholder="e.g. Free ITR eligibility checker" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="idea-desc">Description</Label>
            <Textarea id="idea-desc" value={value.description} onChange={(e) => setValue((v) => ({ ...v, description: e.target.value }))} placeholder="What's the idea?" rows={3} />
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
              <Label>Status</Label>
              <Select value={value.status} onValueChange={(v) => setValue((s) => ({ ...s, status: v as IdeaStatus }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="inbox">Inbox</SelectItem>
                  <SelectItem value="exploring">Exploring</SelectItem>
                  <SelectItem value="validated">Validated</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="idea-score">Potential score ({value.potentialScore})</Label>
            <input
              id="idea-score"
              type="range"
              min={0}
              max={100}
              step={1}
              value={value.potentialScore}
              onChange={(e) => setValue((v) => ({ ...v, potentialScore: Number(e.target.value) }))}
              className="h-9 w-full accent-[hsl(var(--accent))]"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button disabled={!canSubmit} onClick={() => { onSubmit(value); onOpenChange(false); }}>Add idea</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
