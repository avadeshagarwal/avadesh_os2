"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ProjectStatusBadge, PriorityBadge, TaskStatusBadge } from "@/components/shared/StatusBadges";
import { Project } from "@/lib/types";
import { useTasks } from "@/lib/hooks/useEntities";
import { formatDate } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { CheckSquare } from "lucide-react";

export function ProjectDetailDialog({
  project,
  onOpenChange,
}: {
  project: Project | null;
  onOpenChange: (v: boolean) => void;
}) {
  const { tasks } = useTasks();
  const related = project ? tasks.filter((t) => t.projectId === project.id) : [];

  return (
    <Dialog open={!!project} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        {project && (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-mono text-[10px]">{project.category}</Badge>
                <ProjectStatusBadge status={project.status} />
                <PriorityBadge priority={project.priority} />
              </div>
              <DialogTitle className="mt-1">{project.name}</DialogTitle>
              <DialogDescription>{project.description}</DialogDescription>
            </DialogHeader>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
                <span>Progress</span>
                <span className="font-mono">{project.progress}%</span>
              </div>
              <Progress value={project.progress} />
            </div>

            <p className="text-xs text-muted-foreground">
              Created {formatDate(project.createdAt)} · Updated {formatDate(project.updatedAt)}
            </p>

            <Separator />

            <div>
              <p className="mb-2 flex items-center gap-1.5 text-sm font-medium">
                <CheckSquare className="h-4 w-4 text-accent" /> Linked tasks ({related.length})
              </p>
              {related.length === 0 ? (
                <p className="text-sm text-muted-foreground">No tasks linked to this project yet.</p>
              ) : (
                <div className="space-y-1.5">
                  {related.map((t) => (
                    <div key={t.id} className="flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2">
                      <span className="truncate text-sm">{t.title}</span>
                      <TaskStatusBadge status={t.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
