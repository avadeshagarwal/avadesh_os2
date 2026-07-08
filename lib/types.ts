export type ID = string;

export type Priority = "low" | "medium" | "high" | "urgent";
export type ProjectStatus = "planning" | "active" | "paused" | "completed";
export type TaskStatus = "todo" | "in-progress" | "done";
export type IdeaStatus = "inbox" | "exploring" | "validated" | "archived";
export type DocKind = "pdf" | "image" | "word" | "presentation" | "sheet";

export type WorkspaceCategory =
  | "Tax Website"
  | "Digital Marketing Agency"
  | "AI Operating System"
  | "Content Creation"
  | "Personal Brand"
  | "Habit Tracker"
  | "Crypto Research"
  | "Finance";

export interface Project {
  id: ID;
  name: string;
  description: string;
  status: ProjectStatus;
  priority: Priority;
  progress: number; // 0-100
  category: WorkspaceCategory;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: ID;
  title: string;
  notes?: string;
  status: TaskStatus;
  priority: Priority;
  deadline?: string;
  projectId?: ID;
  createdAt: string;
  updatedAt: string;
}

export interface Note {
  id: ID;
  title: string;
  content: string;
  tags: string[];
  category: WorkspaceCategory | "General";
  pinned: boolean;
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export type MemoryImportance = "low" | "medium" | "high" | "critical";

export interface MemoryItem {
  id: ID;
  title: string;
  summary: string;
  tags: string[];
  importance: MemoryImportance;
  category: WorkspaceCategory;
  date: string;
}

export interface Idea {
  id: ID;
  title: string;
  description: string;
  potentialScore: number; // 0-100
  status: IdeaStatus;
  category: WorkspaceCategory;
  createdAt: string;
}

export interface DocumentItem {
  id: ID;
  name: string;
  kind: DocKind;
  summary: string;
  category: WorkspaceCategory;
  sizeKb: number;
  createdAt: string;
}

export interface ChatMessage {
  id: ID;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

export interface Conversation {
  id: ID;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export type ThemeMode = "light" | "dark" | "system";

export interface UserSettings {
  name: string;
  role: string;
  theme: ThemeMode;
  accent: "amber" | "signal" | "success";
}

export interface SearchResult {
  id: ID;
  kind: "project" | "task" | "note" | "idea" | "document" | "memory";
  title: string;
  subtitle: string;
  href: string;
}
