"use client";

import { useMemo, useState } from "react";
import { Plus, Search, FileText } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { GridSkeleton } from "@/components/shared/Skeletons";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DocumentCard } from "@/components/documents/DocumentCard";
import { DocumentFormDialog, DocumentFormValue } from "@/components/documents/DocumentFormDialog";
import { useDocuments } from "@/lib/hooks/useEntities";
import { DocumentItem, DocKind } from "@/lib/types";

export default function DocumentsPage() {
  const { documents, addDocument, removeDocument, hydrated } = useDocuments();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<DocKind | "all">("all");
  const [formOpen, setFormOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return documents
      .filter((d) => (kind === "all" ? true : d.kind === kind))
      .filter((d) => !q || d.name.toLowerCase().includes(q) || d.summary.toLowerCase().includes(q))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [documents, query, kind]);

  const handleSubmit = (value: DocumentFormValue) => addDocument(value);
  const handleDelete = (d: DocumentItem) => {
    if (window.confirm(`Delete "${d.name}"?`)) removeDocument(d.id);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Workspace"
        title="Documents"
        description="Every file connected to your work, with an AI-ready summary."
        action={
          <Button onClick={() => setFormOpen(true)}>
            <Plus className="h-4 w-4" /> Add document
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search documents…" className="pl-9" />
        </div>
        <Select value={kind} onValueChange={(v) => setKind(v as DocKind | "all")}>
          <SelectTrigger className="w-full sm:w-44"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="pdf">PDF</SelectItem>
            <SelectItem value="image">Image</SelectItem>
            <SelectItem value="word">Word</SelectItem>
            <SelectItem value="presentation">Presentation</SelectItem>
            <SelectItem value="sheet">Spreadsheet</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {!hydrated ? (
        <GridSkeleton count={6} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={FileText}
          title={documents.length === 0 ? "No documents yet" : "No matching documents"}
          description={documents.length === 0 ? "Add your first document to see it here." : "Try a different search or file type."}
          action={documents.length === 0 ? <Button onClick={() => setFormOpen(true)}><Plus className="h-4 w-4" /> Add document</Button> : undefined}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {filtered.map((d) => (
            <DocumentCard key={d.id} doc={d} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <DocumentFormDialog open={formOpen} onOpenChange={setFormOpen} onSubmit={handleSubmit} />
    </div>
  );
}
