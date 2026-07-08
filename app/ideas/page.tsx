"use client";

import { useMemo, useState } from "react";
import { Plus, Search, Lightbulb } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { GridSkeleton } from "@/components/shared/Skeletons";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IdeaCard } from "@/components/ideas/IdeaCard";
import { IdeaFormDialog, IdeaFormValue } from "@/components/ideas/IdeaFormDialog";
import { useIdeas } from "@/lib/hooks/useEntities";
import { Idea, IdeaStatus } from "@/lib/types";

export default function IdeasPage() {
  const { ideas, addIdea, removeIdea, hydrated } = useIdeas();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<IdeaStatus | "all">("all");
  const [formOpen, setFormOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ideas
      .filter((i) => (status === "all" ? true : i.status === status))
      .filter((i) => !q || i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q))
      .sort((a, b) => b.potentialScore - a.potentialScore);
  }, [ideas, query, status]);

  const handleSubmit = (value: IdeaFormValue) => addIdea(value);
  const handleDelete = (i: Idea) => {
    if (window.confirm(`Delete idea "${i.title}"?`)) removeIdea(i.id);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Workspace"
        title="Ideas"
        description="A low-friction inbox for anything worth revisiting — ranked by potential."
        action={
          <Button onClick={() => setFormOpen(true)}>
            <Plus className="h-4 w-4" /> New idea
          </Button>
        }
      />

      <Tabs value={status} onValueChange={(v) => setStatus(v as IdeaStatus | "all")}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="inbox">Inbox</TabsTrigger>
          <TabsTrigger value="exploring">Exploring</TabsTrigger>
          <TabsTrigger value="validated">Validated</TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search ideas…" className="pl-9 sm:max-w-md" />
      </div>

      {!hydrated ? (
        <GridSkeleton count={6} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Lightbulb}
          title={ideas.length === 0 ? "Idea inbox is empty" : "No matching ideas"}
          description={ideas.length === 0 ? "Capture your first idea — you can refine it later." : "Try a different search or status."}
          action={ideas.length === 0 ? <Button onClick={() => setFormOpen(true)}><Plus className="h-4 w-4" /> New idea</Button> : undefined}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((i) => (
            <IdeaCard key={i.id} idea={i} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <IdeaFormDialog open={formOpen} onOpenChange={setFormOpen} onSubmit={handleSubmit} />
    </div>
  );
}
