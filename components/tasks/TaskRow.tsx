"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { PriorityBadge, TaskStatusBadge } from "@/components/shared/StatusBadges";
import { Task } from "@/lib/types";
import { formatDateShort, isOverdue, cn } from "@/lib/utils";
import { Pencil, Trash2, FolderKanban } from "lucide-react";
import { useProjects } from "@/lib/hooks/useEntities";

export function TaskRow({
  task,
  onToggle,
  onEdit,
  onDelete,
}: {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (t: Task) => void;
  onDelete: (t: Task) => void;
}) {
  const { projects } = useProjects();
  const project = task.projectId ? projects.find((p) => p.id === task.projectId) : undefined;
  const done = task.status === "done";

  return (
    <div className="group flex items-center gap-3 rounded-xl border border-border bg-card p-3.5 transition-colors hover:border-accent/30">
      <Checkbox checked={done} onCheckedChange={() => onToggle(task.id)} className="shrink-0" />

      <div className="min-w-0 flex-1">
        <p className={cn("truncate text-sm font-medium", done && "text-muted-foreground line-through")}>{task.title}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {project && (
            <span className="flex items-center gap-1">
              <FolderKanban className="h-3 w-3" /> {project.name}
            </span>
          )}
          {task.deadline && (
            <span className={cn(isOverdue(task.deadline) && !done && "font-medium text-destructive")}>
              Due {formatDateShort(task.deadline)}
            </span>
          )}
        </div>
      </div>

      <div className="hidden shrink-0 items-center gap-2 sm:flex">
        <PriorityBadge priority={task.priority} />
        <TaskStatusBadge status={task.status} />
      </div>

      <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <Button size="icon-sm" variant="ghost" onClick={() => onEdit(task)} aria-label="Edit task">
          <Pencil className="h-3.5 w-3.5" />
        </Button>
        <Button size="icon-sm" variant="ghost" onClick={() => onDelete(task)} aria-label="Delete task">
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
