import { Badge } from "@/components/ui/badge";
import { IdeaStatus, MemoryImportance, Priority, ProjectStatus, TaskStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function PriorityBadge({ priority }: { priority: Priority }) {
  const map: Record<Priority, { label: string; variant: "muted" | "signal" | "default" | "destructive" }> = {
    low: { label: "Low", variant: "muted" },
    medium: { label: "Medium", variant: "signal" },
    high: { label: "High", variant: "default" },
    urgent: { label: "Urgent", variant: "destructive" },
  };
  const m = map[priority];
  return <Badge variant={m.variant}>{m.label}</Badge>;
}

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const map: Record<ProjectStatus, { label: string; variant: "muted" | "signal" | "default" | "success" }> = {
    planning: { label: "Planning", variant: "muted" },
    active: { label: "Active", variant: "success" },
    paused: { label: "Paused", variant: "signal" },
    completed: { label: "Completed", variant: "default" },
  };
  const m = map[status];
  return <Badge variant={m.variant}>{m.label}</Badge>;
}

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  const map: Record<TaskStatus, { label: string; variant: "muted" | "signal" | "success" }> = {
    todo: { label: "To do", variant: "muted" },
    "in-progress": { label: "In progress", variant: "signal" },
    done: { label: "Done", variant: "success" },
  };
  const m = map[status];
  return <Badge variant={m.variant}>{m.label}</Badge>;
}

export function IdeaStatusBadge({ status }: { status: IdeaStatus }) {
  const map: Record<IdeaStatus, { label: string; variant: "muted" | "signal" | "success" | "default" }> = {
    inbox: { label: "Inbox", variant: "muted" },
    exploring: { label: "Exploring", variant: "signal" },
    validated: { label: "Validated", variant: "success" },
    archived: { label: "Archived", variant: "default" },
  };
  const m = map[status];
  return <Badge variant={m.variant}>{m.label}</Badge>;
}

export function ImportanceDots({ importance }: { importance: MemoryImportance }) {
  const level = { low: 1, medium: 2, high: 3, critical: 4 }[importance];
  const color = {
    low: "bg-muted-foreground/40",
    medium: "bg-signal",
    high: "bg-accent",
    critical: "bg-destructive",
  }[importance];
  return (
    <div className="flex items-center gap-1" title={`Importance: ${importance}`}>
      {Array.from({ length: 4 }).map((_, i) => (
        <span key={i} className={cn("h-1.5 w-1.5 rounded-full", i < level ? color : "bg-muted")} />
      ))}
    </div>
  );
}
