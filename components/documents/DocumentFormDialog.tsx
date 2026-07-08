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
import { DocKind, WorkspaceCategory } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";
import { UploadCloud } from "lucide-react";

export interface DocumentFormValue {
  name: string;
  kind: DocKind;
  summary: string;
  category: WorkspaceCategory;
  sizeKb: number;
}

const EMPTY: DocumentFormValue = { name: "", kind: "pdf", summary: "", category: "AI Operating System", sizeKb: 128 };

export function DocumentFormDialog({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSubmit: (value: DocumentFormValue) => void;
}) {
  const [value, setValue] = useState<DocumentFormValue>(EMPTY);

  useEffect(() => {
    if (open) setValue(EMPTY);
  }, [open]);

  const canSubmit = value.name.trim().length > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add document</DialogTitle>
          <DialogDescription className="flex items-center gap-1.5">
            <UploadCloud className="h-3.5 w-3.5" /> This MVP mocks uploads — no file leaves your browser.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="doc-name">File name</Label>
            <Input id="doc-name" autoFocus value={value.name} onChange={(e) => setValue((v) => ({ ...v, name: e.target.value }))} placeholder="e.g. Client Proposal.pdf" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="doc-summary">Summary</Label>
            <Textarea id="doc-summary" value={value.summary} onChange={(e) => setValue((v) => ({ ...v, summary: e.target.value }))} placeholder="What's in this document?" rows={3} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Select value={value.kind} onValueChange={(v) => setValue((s) => ({ ...s, kind: v as DocKind }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="image">Image</SelectItem>
                  <SelectItem value="word">Word</SelectItem>
                  <SelectItem value="presentation">Presentation</SelectItem>
                  <SelectItem value="sheet">Spreadsheet</SelectItem>
                </SelectContent>
              </Select>
            </div>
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
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button disabled={!canSubmit} onClick={() => { onSubmit(value); onOpenChange(false); }}>Add document</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
