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
import { Task, TaskStatus, Priority } from "@/lib/types";
import { useProjects } from "@/lib/hooks/useEntities";

export interface TaskFormValue {
  title: string;
  notes?: string;
  status: TaskStatus;
  priority: Priority;
  deadline?: string;
  projectId?: string;
}

const EMPTY: TaskFormValue = { title: "", notes: "", status: "todo", priority: "medium", deadline: "", projectId: undefined };

export function TaskFormDialog({
  open,
  onOpenChange,
  onSubmit,
  initial,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSubmit: (value: TaskFormValue) => void;
  initial?: Task | null;
}) {
  const { projects } = useProjects();
  const [value, setValue] = useState<TaskFormValue>(EMPTY);

  useEffect(() => {
    if (open) {
      setValue(
        initial
          ? {
              title: initial.title,
              notes: initial.notes ?? "",
              status: initial.status,
              priority: initial.priority,
              deadline: initial.deadline ? initial.deadline.slice(0, 10) : "",
              projectId: initial.projectId,
            }
          : EMPTY
      );
    }
  }, [open, initial]);

  const canSubmit = value.title.trim().length > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initial ? "Edit task" : "New task"}</DialogTitle>
          <DialogDescription>{initial ? "Update this task's details." : "Add a task to your list."}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="task-title">Title</Label>
            <Input
              id="task-title"
              autoFocus
              value={value.title}
              onChange={(e) => setValue((v) => ({ ...v, title: e.target.value }))}
              placeholder="e.g. Finalize ITR filing pricing tiers"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="task-notes">Notes</Label>
            <Textarea
              id="task-notes"
              value={value.notes}
              onChange={(e) => setValue((v) => ({ ...v, notes: e.target.value }))}
              placeholder="Optional context"
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select value={value.status} onValueChange={(v) => setValue((s) => ({ ...s, status: v as TaskStatus }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="todo">To do</SelectItem>
                  <SelectItem value="in-progress">In progress</SelectItem>
                  <SelectItem value="done">Done</SelectItem>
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
              <Label htmlFor="task-deadline">Deadline</Label>
              <Input
                id="task-deadline"
                type="date"
                value={value.deadline}
                onChange={(e) => setValue((v) => ({ ...v, deadline: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Project</Label>
              <Select
                value={value.projectId ?? "none"}
                onValueChange={(v) => setValue((s) => ({ ...s, projectId: v === "none" ? undefined : v }))}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No project</SelectItem>
                  {projects.map((p) => (
                    <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button
            disabled={!canSubmit}
            onClick={() => {
              onSubmit({ ...value, deadline: value.deadline ? new Date(value.deadline).toISOString() : undefined });
              onOpenChange(false);
            }}
          >
            {initial ? "Save changes" : "Add task"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
