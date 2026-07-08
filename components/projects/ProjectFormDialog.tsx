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
import { Project, ProjectStatus, Priority, WorkspaceCategory } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";

export interface ProjectFormValue {
  name: string;
  description: string;
  status: ProjectStatus;
  priority: Priority;
  progress: number;
  category: WorkspaceCategory;
}

const EMPTY: ProjectFormValue = {
  name: "",
  description: "",
  status: "planning",
  priority: "medium",
  progress: 0,
  category: "AI Operating System",
};

export function ProjectFormDialog({
  open,
  onOpenChange,
  onSubmit,
  initial,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSubmit: (value: ProjectFormValue) => void;
  initial?: Project | null;
}) {
  const [value, setValue] = useState<ProjectFormValue>(EMPTY);

  useEffect(() => {
    if (open) {
      setValue(
        initial
          ? {
              name: initial.name,
              description: initial.description,
              status: initial.status,
              priority: initial.priority,
              progress: initial.progress,
              category: initial.category,
            }
          : EMPTY
      );
    }
  }, [open, initial]);

  const canSubmit = value.name.trim().length > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initial ? "Edit project" : "New project"}</DialogTitle>
          <DialogDescription>
            {initial ? "Update the details for this project." : "Add a new project to your workspace."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="project-name">Project name</Label>
            <Input
              id="project-name"
              value={value.name}
              onChange={(e) => setValue((v) => ({ ...v, name: e.target.value }))}
              placeholder="e.g. TaxEase India — Website"
              autoFocus
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="project-desc">Description</Label>
            <Textarea
              id="project-desc"
              value={value.description}
              onChange={(e) => setValue((v) => ({ ...v, description: e.target.value }))}
              placeholder="What is this project about?"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select value={value.status} onValueChange={(v) => setValue((s) => ({ ...s, status: v as ProjectStatus }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="planning">Planning</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Priority</Label>
              <Select value={value.priority} onValueChange={(v) => setValue((s) => ({ ...s, priority: v as Priority }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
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
              <Label htmlFor="project-progress">Progress ({value.progress}%)</Label>
              <input
                id="project-progress"
                type="range"
                min={0}
                max={100}
                step={5}
                value={value.progress}
                onChange={(e) => setValue((v) => ({ ...v, progress: Number(e.target.value) }))}
                className="h-9 w-full accent-[hsl(var(--accent))]"
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button disabled={!canSubmit} onClick={() => { onSubmit(value); onOpenChange(false); }}>
            {initial ? "Save changes" : "Create project"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
