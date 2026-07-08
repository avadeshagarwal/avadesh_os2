"use client";

import { useEffect } from "react";
import { STORAGE_KEYS, readStorage, writeStorage } from "@/lib/storage";
import {
  sampleConversations,
  sampleDocuments,
  sampleIdeas,
  sampleMemories,
  sampleNotes,
  sampleProjects,
  sampleTasks,
  defaultSettings,
} from "@/lib/sample-data";

/** Runs once on app mount: seeds sample data if this browser has never been seeded. */
export function useSeed() {
  useEffect(() => {
    const seeded = readStorage<boolean>(STORAGE_KEYS.seeded, false);
    if (seeded) return;

    writeStorage(STORAGE_KEYS.projects, sampleProjects);
    writeStorage(STORAGE_KEYS.tasks, sampleTasks);
    writeStorage(STORAGE_KEYS.notes, sampleNotes);
    writeStorage(STORAGE_KEYS.memories, sampleMemories);
    writeStorage(STORAGE_KEYS.ideas, sampleIdeas);
    writeStorage(STORAGE_KEYS.documents, sampleDocuments);
    writeStorage(STORAGE_KEYS.conversations, sampleConversations);
    writeStorage(STORAGE_KEYS.settings, defaultSettings);
    writeStorage(STORAGE_KEYS.seeded, true);

    window.dispatchEvent(new Event("avadesh-os:seeded"));
  }, []);
}
