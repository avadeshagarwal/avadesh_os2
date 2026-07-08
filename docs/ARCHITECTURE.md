# Avadesh OS — Architecture Notes

This MVP is intentionally local-first: no backend, no auth, no network calls. Everything below
documents the folder structure and the specific seams where v2 features can be added without
a rewrite.

## Folder structure

```
avadesh-os/
├── app/                        # Next.js App Router pages (one folder per route)
│   ├── layout.tsx               # Root layout: fonts, theme flash prevention, AppShell
│   ├── globals.css              # Design tokens (CSS variables) + Tailwind layers
│   ├── page.tsx                 # Dashboard
│   ├── projects/page.tsx
│   ├── tasks/page.tsx
│   ├── memory/page.tsx
│   ├── notes/page.tsx
│   ├── documents/page.tsx
│   ├── ideas/page.tsx
│   ├── chat/page.tsx
│   └── settings/page.tsx
├── components/
│   ├── ui/                      # shadcn/ui-style primitives (button, card, dialog, select…)
│   ├── layout/                  # Sidebar, Topbar, AppShell
│   ├── search/                  # GlobalSearch command palette
│   ├── dashboard/                # Dashboard-only widgets
│   ├── projects/ tasks/ notes/ memory/ ideas/ documents/ chat/
│   │                             # Feature components + form dialogs, one folder per entity
│   └── shared/                  # EmptyState, SectionHeader, Skeletons, status badges
├── lib/
│   ├── types.ts                  # Single source of truth for all entity shapes
│   ├── constants.ts              # Shared enums (workspace categories)
│   ├── storage.ts                # localStorage read/write/export/import/clear
│   ├── sample-data.ts             # Seed data for first run
│   ├── mock-ai.ts                 # Mock AI reply generator for the Chat page
│   ├── utils.ts                   # cn(), date formatting, greeting, etc.
│   └── hooks/
│       ├── useLocalStorage.ts      # Generic SSR-safe localStorage state hook
│       ├── useSeed.ts               # Seeds sample data on first run
│       ├── useSettings.ts           # Theme + profile settings, applies dark class
│       └── useEntities.ts           # useProjects/useTasks/useNotes/useMemories/useIdeas/
│                                     # useDocuments/useConversations — CRUD hooks per entity
└── docs/ARCHITECTURE.md          # This file
```

Everything reads and writes through `lib/hooks/useEntities.ts`, which wraps
`lib/hooks/useLocalStorage.ts`. That's the only place that touches persistence — swapping the
storage layer means editing one file, not every page.

## Where to plug in future features

### 1. Supabase (or any backend)
Replace the body of `lib/hooks/useLocalStorage.ts` with a data-fetching hook (e.g. a thin wrapper
around Supabase's client + `useEffect`/React Query). Because every entity hook in
`useEntities.ts` only depends on the `[value, update, hydrated]` tuple that
`useLocalStorage` returns, you can swap the implementation without touching any page or
component. Suggested path: add `lib/supabase/client.ts`, then create
`lib/hooks/useSupabaseTable.ts` with the same return signature and swap the import in
`useEntities.ts`.

### 2. Real AI (chat, suggestions, memory summarization)
`lib/mock-ai.ts` exports one function, `generateMockReply()`, called from `app/chat/page.tsx`.
Replace its internals with a call to your model provider (Claude, OpenAI, etc.) via a Next.js
Route Handler (`app/api/chat/route.ts`) so API keys never reach the client. The same pattern
extends the mock `AISuggestions` card on the dashboard and can auto-generate `MemoryItem`
entries from conversation history.

### 3. Vector search / semantic memory
The Memory page and Global Search currently do plain substring matching in
`components/search/GlobalSearch.tsx` and each page's `useMemo` filter. To add embeddings-based
search: store an `embedding: number[]` field on `MemoryItem`/`Note` in `lib/types.ts`, generate
embeddings server-side on create/update, and add a vector store (Supabase pgvector, Pinecone,
etc.) queried from a Route Handler. Swap the client-side `.filter()` calls for a fetch to that
endpoint.

### 4. Authentication
There's no auth in this MVP by design. To add it: introduce `middleware.ts` at the project root
for route protection, wrap `AppShell` in an auth provider (NextAuth, Clerk, or Supabase Auth),
and scope all `localStorage` keys (or Supabase rows) by `userId` instead of the single-user
`STORAGE_KEYS` constants in `lib/storage.ts`.

### 5. Multi-agent support
The Chat page's conversation model (`Conversation` / `ChatMessage` in `lib/types.ts`) already
supports multiple threads. To support multiple agents/roles: add an `agentId` field to
`Conversation`, define agent presets (e.g. "Research Agent", "Content Agent", "Ops Agent") in a
new `lib/agents.ts`, and route each conversation's messages to the matching backend agent/tool
chain from the same `app/api/chat/route.ts` handler suggested above.

## Design system

All colors are CSS variables defined in `app/globals.css` (`:root` for light, `.dark` for dark)
and mapped into Tailwind via `tailwind.config.ts`. Change the HSL values in one place to re-theme
the entire app. Fonts are loaded via `next/font/google` in `app/layout.tsx`: Space Grotesk for
display type, Inter for body copy, JetBrains Mono for metadata/labels.
