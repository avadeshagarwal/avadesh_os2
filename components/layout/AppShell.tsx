"use client";

import { SidebarNav } from "./Sidebar";
import { Topbar } from "./Topbar";
import { useSeed } from "@/lib/hooks/useSeed";
import { useSettings } from "@/lib/hooks/useSettings";

export function AppShell({ children }: { children: React.ReactNode }) {
  useSeed();
  useSettings(); // applies theme class to <html> as early as possible

  return (
    <div className="flex min-h-screen bg-background bg-noise">
      <aside className="hidden w-64 shrink-0 border-r border-border bg-surface lg:block">
        <div className="sticky top-0 h-screen">
          <SidebarNav />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-7xl animate-fade-in">{children}</div>
        </main>
      </div>
    </div>
  );
}
