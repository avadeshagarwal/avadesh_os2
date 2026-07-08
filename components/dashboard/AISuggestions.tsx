"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

const SUGGESTIONS = [
  {
    title: "Close out the agency one-pager",
    detail: "It's the only urgent, due-today task blocking your outreach list.",
    cta: "Open Tasks",
    href: "/tasks",
  },
  {
    title: "Turn your OTC compliance notes into a checklist",
    detail: "Two related notes on FIU-IND and KYC could become one actionable doc.",
    cta: "Open Notes",
    href: "/notes",
  },
  {
    title: "Revisit 'Live rate widget' idea",
    detail: "Scored 88 potential — your highest-rated idea still sitting in validated.",
    cta: "Open Ideas",
    href: "/ideas",
  },
];

export function AISuggestions() {
  return (
    <Card className="border-accent/25 bg-gradient-to-br from-accent/[0.06] to-transparent">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent" /> AI suggestions
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-3">
        {SUGGESTIONS.map((s) => (
          <div key={s.title} className="flex flex-col rounded-xl border border-border bg-surface p-4">
            <p className="text-sm font-medium">{s.title}</p>
            <p className="mt-1.5 flex-1 text-xs text-muted-foreground">{s.detail}</p>
            <Button variant="ghost" size="sm" asChild className="mt-3 justify-start px-0 text-accent hover:bg-transparent hover:underline">
              <Link href={s.href}>
                {s.cta} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
