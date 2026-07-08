"use client";

import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { STORAGE_KEYS } from "@/lib/storage";
import { uid } from "@/lib/utils";
import {
  Conversation,
  DocumentItem,
  Idea,
  MemoryItem,
  Note,
  Project,
  Task,
} from "@/lib/types";

export function useProjects() {
  const [projects, setProjects, hydrated] = useLocalStorage<Project[]>(STORAGE_KEYS.projects, []);

  const addProject = useCallback(
    (data: Omit<Project, "id" | "createdAt" | "updatedAt">) => {
      const now = new Date().toISOString();
      const project: Project = { ...data, id: uid("proj"), createdAt: now, updatedAt: now };
      setProjects((prev) => [project, ...prev]);
      return project;
    },
    [setProjects]
  );

  const updateProject = useCallback(
    (id: string, patch: Partial<Project>) => {
      setProjects((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p))
      );
    },
    [setProjects]
  );

  const removeProject = useCallback(
    (id: string) => setProjects((prev) => prev.filter((p) => p.id !== id)),
    [setProjects]
  );

  return { projects, addProject, updateProject, removeProject, hydrated };
}

export function useTasks() {
  const [tasks, setTasks, hydrated] = useLocalStorage<Task[]>(STORAGE_KEYS.tasks, []);

  const addTask = useCallback(
    (data: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
      const now = new Date().toISOString();
      const task: Task = { ...data, id: uid("task"), createdAt: now, updatedAt: now };
      setTasks((prev) => [task, ...prev]);
      return task;
    },
    [setTasks]
  );

  const updateTask = useCallback(
    (id: string, patch: Partial<Task>) => {
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch, updatedAt: new Date().toISOString() } : t)));
    },
    [setTasks]
  );

  const removeTask = useCallback(
    (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id)),
    [setTasks]
  );

  const toggleTaskStatus = useCallback(
    (id: string) => {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id
            ? { ...t, status: t.status === "done" ? "todo" : "done", updatedAt: new Date().toISOString() }
            : t
        )
      );
    },
    [setTasks]
  );

  return { tasks, addTask, updateTask, removeTask, toggleTaskStatus, hydrated };
}

export function useNotes() {
  const [notes, setNotes, hydrated] = useLocalStorage<Note[]>(STORAGE_KEYS.notes, []);

  const addNote = useCallback(
    (data: Omit<Note, "id" | "createdAt" | "updatedAt">) => {
      const now = new Date().toISOString();
      const note: Note = { ...data, id: uid("note"), createdAt: now, updatedAt: now };
      setNotes((prev) => [note, ...prev]);
      return note;
    },
    [setNotes]
  );

  const updateNote = useCallback(
    (id: string, patch: Partial<Note>) => {
      setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n)));
    },
    [setNotes]
  );

  const removeNote = useCallback(
    (id: string) => setNotes((prev) => prev.filter((n) => n.id !== id)),
    [setNotes]
  );

  const togglePin = useCallback(
    (id: string) => setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))),
    [setNotes]
  );

  const toggleFavorite = useCallback(
    (id: string) => setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, favorite: !n.favorite } : n))),
    [setNotes]
  );

  return { notes, addNote, updateNote, removeNote, togglePin, toggleFavorite, hydrated };
}

export function useMemories() {
  const [memories, setMemories, hydrated] = useLocalStorage<MemoryItem[]>(STORAGE_KEYS.memories, []);

  const addMemory = useCallback(
    (data: Omit<MemoryItem, "id">) => {
      const memory: MemoryItem = { ...data, id: uid("mem") };
      setMemories((prev) => [memory, ...prev]);
      return memory;
    },
    [setMemories]
  );

  const removeMemory = useCallback(
    (id: string) => setMemories((prev) => prev.filter((m) => m.id !== id)),
    [setMemories]
  );

  return { memories, addMemory, removeMemory, hydrated };
}

export function useIdeas() {
  const [ideas, setIdeas, hydrated] = useLocalStorage<Idea[]>(STORAGE_KEYS.ideas, []);

  const addIdea = useCallback(
    (data: Omit<Idea, "id" | "createdAt">) => {
      const idea: Idea = { ...data, id: uid("idea"), createdAt: new Date().toISOString() };
      setIdeas((prev) => [idea, ...prev]);
      return idea;
    },
    [setIdeas]
  );

  const updateIdea = useCallback(
    (id: string, patch: Partial<Idea>) => {
      setIdeas((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
    },
    [setIdeas]
  );

  const removeIdea = useCallback(
    (id: string) => setIdeas((prev) => prev.filter((i) => i.id !== id)),
    [setIdeas]
  );

  return { ideas, addIdea, updateIdea, removeIdea, hydrated };
}

export function useDocuments() {
  const [documents, setDocuments, hydrated] = useLocalStorage<DocumentItem[]>(STORAGE_KEYS.documents, []);

  const addDocument = useCallback(
    (data: Omit<DocumentItem, "id" | "createdAt">) => {
      const doc: DocumentItem = { ...data, id: uid("doc"), createdAt: new Date().toISOString() };
      setDocuments((prev) => [doc, ...prev]);
      return doc;
    },
    [setDocuments]
  );

  const removeDocument = useCallback(
    (id: string) => setDocuments((prev) => prev.filter((d) => d.id !== id)),
    [setDocuments]
  );

  return { documents, addDocument, removeDocument, hydrated };
}

export function useConversations() {
  const [conversations, setConversations, hydrated] = useLocalStorage<Conversation[]>(
    STORAGE_KEYS.conversations,
    []
  );

  const createConversation = useCallback(
    (title: string) => {
      const now = new Date().toISOString();
      const conv: Conversation = { id: uid("conv"), title, messages: [], createdAt: now, updatedAt: now };
      setConversations((prev) => [conv, ...prev]);
      return conv;
    },
    [setConversations]
  );

  const appendMessage = useCallback(
    (conversationId: string, role: "user" | "assistant", content: string) => {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === conversationId
            ? {
                ...c,
                title: c.messages.length === 0 && role === "user" ? content.slice(0, 60) : c.title,
                messages: [...c.messages, { id: uid("msg"), role, content, createdAt: new Date().toISOString() }],
                updatedAt: new Date().toISOString(),
              }
            : c
        )
      );
    },
    [setConversations]
  );

  const removeConversation = useCallback(
    (id: string) => setConversations((prev) => prev.filter((c) => c.id !== id)),
    [setConversations]
  );

  return { conversations, createConversation, appendMessage, removeConversation, hydrated };
}
