"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { FolderKanban, ArrowUpRight } from "lucide-react";
import { useProjects } from "@/lib/hooks/useEntities";
import { EmptyState } from "@/components/shared/EmptyState";
import { ProjectStatusBadge } from "@/components/shared/StatusBadges";

export function ProjectProgress() {
  const { projects } = useProjects();
  const top = [...projects].sort((a, b) => b.progress - a.progress).slice(0, 4);

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="flex items-center gap-2">
          <FolderKanban className="h-4 w-4 text-accent" /> Project progress
        </CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/projects">
            View all <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {top.length === 0 ? (
          <EmptyState icon={FolderKanban} title="No projects yet" description="Create your first project to track progress." className="py-8" />
        ) : (
          top.map((p) => (
            <div key={p.id}>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="truncate text-sm font-medium">{p.name}</span>
                <div className="flex shrink-0 items-center gap-2">
                  <ProjectStatusBadge status={p.status} />
                  <span className="font-mono text-xs text-muted-foreground">{p.progress}%</span>
                </div>
              </div>
              <Progress value={p.progress} />
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
