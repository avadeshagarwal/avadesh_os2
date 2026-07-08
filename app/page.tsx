"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { GreetingHeader } from "@/components/dashboard/GreetingHeader";
import { QuickSearchBar } from "@/components/dashboard/QuickSearchBar";
import { QuickActions, QuickActionKey } from "@/components/dashboard/QuickActions";
import { PriorityList } from "@/components/dashboard/PriorityList";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { UpcomingTasks } from "@/components/dashboard/UpcomingTasks";
import { ProjectProgress } from "@/components/dashboard/ProjectProgress";
import { RecentNotes } from "@/components/dashboard/RecentNotes";
import { RecentMemories } from "@/components/dashboard/RecentMemories";
import { AISuggestions } from "@/components/dashboard/AISuggestions";
import { ProjectFormDialog, ProjectFormValue } from "@/components/projects/ProjectFormDialog";
import { TaskFormDialog, TaskFormValue } from "@/components/tasks/TaskFormDialog";
import { NoteFormDialog, NoteFormValue } from "@/components/notes/NoteFormDialog";
import { IdeaFormDialog, IdeaFormValue } from "@/components/ideas/IdeaFormDialog";
import { useProjects, useTasks, useNotes, useIdeas } from "@/lib/hooks/useEntities";

export default function DashboardPage() {
  const router = useRouter();
  const { addProject } = useProjects();
  const { addTask } = useTasks();
  const { addNote } = useNotes();
  const { addIdea } = useIdeas();

  const [projectOpen, setProjectOpen] = useState(false);
  const [taskOpen, setTaskOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [ideaOpen, setIdeaOpen] = useState(false);

  const handleQuickAction = (key: QuickActionKey) => {
    if (key === "project") setProjectOpen(true);
    if (key === "task") setTaskOpen(true);
    if (key === "note") setNoteOpen(true);
    if (key === "idea") setIdeaOpen(true);
    if (key === "chat") router.push("/chat");
  };

  return (
    <div className="space-y-6">
      <GreetingHeader />
      <QuickSearchBar />
      <QuickActions onAction={handleQuickAction} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <ProjectProgress />
          <AISuggestions />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <RecentNotes />
            <RecentMemories />
          </div>
        </div>
        <div className="space-y-6">
          <PriorityList />
          <UpcomingTasks />
          <RecentActivity />
        </div>
      </div>

      <ProjectFormDialog
        open={projectOpen}
        onOpenChange={setProjectOpen}
        onSubmit={(v: ProjectFormValue) => addProject(v)}
      />
      <TaskFormDialog open={taskOpen} onOpenChange={setTaskOpen} onSubmit={(v: TaskFormValue) => addTask(v)} />
      <NoteFormDialog open={noteOpen} onOpenChange={setNoteOpen} onSubmit={(v: NoteFormValue) => addNote(v)} />
      <IdeaFormDialog open={ideaOpen} onOpenChange={setIdeaOpen} onSubmit={(v: IdeaFormValue) => addIdea(v)} />
    </div>
  );
}
