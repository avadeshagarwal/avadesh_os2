"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProjectStatusBadge, PriorityBadge } from "@/components/shared/StatusBadges";
import { Project } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { ExternalLink, Pencil, Trash2 } from "lucide-react";

export function ProjectCard({
  project,
  onOpen,
  onEdit,
  onDelete,
}: {
  project: Project;
  onOpen: (p: Project) => void;
  onEdit: (p: Project) => void;
  onDelete: (p: Project) => void;
}) {
  return (
    <Card className="flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-soft">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <Badge variant="outline" className="font-mono text-[10px]">{project.category}</Badge>
          <ProjectStatusBadge status={project.status} />
        </div>
        <h3 className="mt-1 font-display text-base font-semibold leading-snug text-balance">{project.name}</h3>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4 pt-0">
        <p className="line-clamp-2 flex-1 text-sm text-muted-foreground">{project.description}</p>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span className="font-mono">{project.progress}%</span>
          </div>
          <Progress value={project.progress} />
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <PriorityBadge priority={project.priority} />
          <span>Created {formatDate(project.createdAt)}</span>
        </div>

        <div className="flex items-center gap-2 border-t border-border pt-3">
          <Button size="sm" variant="secondary" className="flex-1" onClick={() => onOpen(project)}>
            <ExternalLink className="h-3.5 w-3.5" /> Open
          </Button>
          <Button size="icon-sm" variant="outline" onClick={() => onEdit(project)} aria-label="Edit project">
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button size="icon-sm" variant="outline" onClick={() => onDelete(project)} aria-label="Delete project">
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
