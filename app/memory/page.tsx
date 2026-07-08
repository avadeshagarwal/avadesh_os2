"use client";

import { useMemo, useState } from "react";
import { Plus, Search, Brain } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { GridSkeleton } from "@/components/shared/Skeletons";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MemoryCard } from "@/components/memory/MemoryCard";
import { MemoryFormDialog, MemoryFormValue } from "@/components/memory/MemoryFormDialog";
import { useMemories } from "@/lib/hooks/useEntities";
import { MemoryItem, MemoryImportance } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";

export default function MemoryPage() {
  const { memories, addMemory, removeMemory, hydrated } = useMemories();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [importance, setImportance] = useState<MemoryImportance | "all">("all");
  const [formOpen, setFormOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return memories
      .filter((m) => (category === "all" ? true : m.category === category))
      .filter((m) => (importance === "all" ? true : m.importance === importance))
      .filter(
        (m) =>
          !q ||
          m.title.toLowerCase().includes(q) ||
          m.summary.toLowerCase().includes(q) ||
          m.tags.some((t) => t.toLowerCase().includes(q))
      )
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [memories, query, category, importance]);

  const handleSubmit = (value: MemoryFormValue) => addMemory(value);
  const handleDelete = (m: MemoryItem) => {
    if (window.confirm(`Delete memory "${m.title}"?`)) removeMemory(m.id);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Core feature"
        title="Memory"
        description="Your long-term AI memory — a searchable record of what you've built, decided, and learned."
        action={
          <Button onClick={() => setFormOpen(true)}>
            <Plus className="h-4 w-4" /> Log memory
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search memories instantly…" className="pl-9" />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full sm:w-52"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={importance} onValueChange={(v) => setImportance(v as MemoryImportance | "all")}>
          <SelectTrigger className="w-full sm:w-44"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All importance</SelectItem>
            <SelectItem value="low">Low</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {!hydrated ? (
        <GridSkeleton count={6} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Brain}
          title={memories.length === 0 ? "No memories yet" : "No matching memories"}
          description={memories.length === 0 ? "Your long-term memory will appear here as you work." : "Try a different search or filter."}
          action={memories.length === 0 ? <Button onClick={() => setFormOpen(true)}><Plus className="h-4 w-4" /> Log memory</Button> : undefined}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((m) => (
            <MemoryCard key={m.id} memory={m} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <MemoryFormDialog open={formOpen} onOpenChange={setFormOpen} onSubmit={handleSubmit} />
    </div>
  );
}
