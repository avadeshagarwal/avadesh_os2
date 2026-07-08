export const STORAGE_KEYS = {
  projects: "avadesh-os:projects",
  tasks: "avadesh-os:tasks",
  notes: "avadesh-os:notes",
  memories: "avadesh-os:memories",
  ideas: "avadesh-os:ideas",
  documents: "avadesh-os:documents",
  conversations: "avadesh-os:conversations",
  settings: "avadesh-os:settings",
  seeded: "avadesh-os:seeded-v1",
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or unavailable — fail silently for MVP
  }
}

export function exportAllData(): string {
  if (typeof window === "undefined") return "{}";
  const payload: Record<string, unknown> = {};
  Object.values(STORAGE_KEYS).forEach((key) => {
    const raw = window.localStorage.getItem(key);
    if (raw) payload[key] = JSON.parse(raw);
  });
  payload["exportedAt"] = new Date().toISOString();
  return JSON.stringify(payload, null, 2);
}

export function importAllData(json: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const payload = JSON.parse(json);
    Object.values(STORAGE_KEYS).forEach((key) => {
      if (payload[key] !== undefined) {
        window.localStorage.setItem(key, JSON.stringify(payload[key]));
      }
    });
    return true;
  } catch {
    return false;
  }
}

export function clearAllData(): void {
  if (typeof window === "undefined") return;
  Object.values(STORAGE_KEYS).forEach((key) => window.localStorage.removeItem(key));
}
