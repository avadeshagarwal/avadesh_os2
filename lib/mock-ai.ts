import { Project, Task, Idea, Note } from "./types";

export interface WorkspaceSnapshot {
  projects: Project[];
  tasks: Task[];
  ideas: Idea[];
  notes: Note[];
}

const WEIGHT: Record<string, number> = { urgent: 3, high: 2, medium: 1, low: 0 };

function topPriorityTasks(tasks: Task[], n: number) {
  return [...tasks]
    .filter((t) => t.status !== "done")
    .sort((a, b) => WEIGHT[b.priority] - WEIGHT[a.priority])
    .slice(0, n);
}

export function generateMockReply(userMessage: string, snapshot: WorkspaceSnapshot): string {
  const msg = userMessage.toLowerCase();
  const { projects, tasks, ideas, notes } = snapshot;

  if (msg.includes("what should i work on") || msg.includes("today")) {
    const top = topPriorityTasks(tasks, 3);
    if (top.length === 0) {
      return "You don't have any open high-priority tasks right now. Good moment to review your Ideas inbox or push a project forward instead.";
    }
    const lines = top.map((t, i) => `${i + 1}. ${t.title} (${t.priority} priority${t.deadline ? `, due ${new Date(t.deadline).toLocaleDateString()}` : ""})`);
    return `Here's what I'd prioritize today:\n\n${lines.join("\n")}\n\nStart with #1 — it's both the highest priority and the one most likely to unblock other work.`;
  }

  if (msg.includes("summarize my projects") || msg.includes("summarise my projects")) {
    if (projects.length === 0) return "You don't have any projects yet — create one from the Projects page and I can summarize it here.";
    const active = projects.filter((p) => p.status === "active");
    const avg = Math.round(projects.reduce((s, p) => s + p.progress, 0) / projects.length);
    return `You're running ${projects.length} project${projects.length === 1 ? "" : "s"}, ${active.length} of them active. Average progress across everything is ${avg}%. The furthest along is "${[...projects].sort((a, b) => b.progress - a.progress)[0].name}" at ${[...projects].sort((a, b) => b.progress - a.progress)[0].progress}%.`;
  }

  if (msg.includes("unfinished") || msg.includes("show unfinished")) {
    const open = tasks.filter((t) => t.status !== "done");
    if (open.length === 0) return "Everything is marked done — nothing unfinished on the board right now.";
    const lines = open.slice(0, 6).map((t) => `• ${t.title} — ${t.status.replace("-", " ")}`);
    return `You have ${open.length} unfinished task${open.length === 1 ? "" : "s"}:\n\n${lines.join("\n")}${open.length > 6 ? `\n…and ${open.length - 6} more.` : ""}`;
  }

  if (msg.includes("generate today") || msg.includes("content")) {
    return "Here's a quick content plan for today: one X thread breaking down a recent research finding, one short-form video hook for YouTube, and a one-line personal-brand post recapping something you shipped this week. Want me to draft any of these?";
  }

  if (msg.includes("review my ideas") || msg.includes("ideas")) {
    if (ideas.length === 0) return "Your idea inbox is empty right now — capture something from the Ideas page and I'll help you review it.";
    const top = [...ideas].sort((a, b) => b.potentialScore - a.potentialScore).slice(0, 3);
    const lines = top.map((i) => `• ${i.title} — potential ${i.potentialScore}, status: ${i.status}`);
    return `Your highest-potential ideas right now:\n\n${lines.join("\n")}\n\nThe top one is worth a 30-minute validation pass this week.`;
  }

  if (msg.includes("note")) {
    return `You have ${notes.length} note${notes.length === 1 ? "" : "s"} saved, ${notes.filter((n) => n.pinned).length} of them pinned. Want me to pull up the most recent one?`;
  }

  return "Got it — noted. This is a mock AI response for the MVP; wire up a real model through the API to make this fully dynamic (see Settings → About for where that hook goes).";
}
