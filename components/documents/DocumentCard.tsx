"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DocumentItem } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { FileText, Image as ImageIcon, FileType2, Presentation, Sheet, Trash2 } from "lucide-react";

const KIND_META: Record<DocumentItem["kind"], { icon: typeof FileText; label: string; color: string }> = {
  pdf: { icon: FileText, label: "PDF", color: "text-destructive bg-destructive/10" },
  image: { icon: ImageIcon, label: "Image", color: "text-signal bg-signal/10" },
  word: { icon: FileType2, label: "Word", color: "text-accent bg-accent/10" },
  presentation: { icon: Presentation, label: "Slides", color: "text-success bg-success/10" },
  sheet: { icon: Sheet, label: "Sheet", color: "text-success bg-success/10" },
};

function formatSize(kb: number) {
  if (kb < 1024) return `${kb} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function DocumentCard({ doc, onDelete }: { doc: DocumentItem; onDelete: (d: DocumentItem) => void }) {
  const meta = KIND_META[doc.kind];
  const Icon = meta.icon;

  return (
    <Card className="group flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex items-center justify-center border-b border-border bg-muted/40 py-8">
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${meta.color}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>

      <div className="flex-1 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="min-w-0 truncate font-display text-sm font-semibold">{doc.name}</h3>
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={() => onDelete(doc)}
            className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
            aria-label="Delete document"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
        <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">{doc.summary}</p>
      </div>

      <div className="flex items-center justify-between border-t border-border px-5 py-3">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono text-[10px]">{meta.label}</Badge>
          <span className="text-xs text-muted-foreground">{formatSize(doc.sizeKb)}</span>
        </div>
        <span className="text-xs text-muted-foreground">{formatDate(doc.createdAt)}</span>
      </div>
    </Card>
  );
}
