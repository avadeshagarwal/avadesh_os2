"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, Send, Menu, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ChatSidebar } from "@/components/chat/ChatSidebar";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { SuggestedPrompts } from "@/components/chat/SuggestedPrompts";
import { useConversations, useProjects, useTasks, useIdeas, useNotes } from "@/lib/hooks/useEntities";
import { useSettings } from "@/lib/hooks/useSettings";
import { generateMockReply } from "@/lib/mock-ai";

export default function ChatPage() {
  const { conversations, createConversation, appendMessage, removeConversation, hydrated } = useConversations();
  const { projects } = useProjects();
  const { tasks } = useTasks();
  const { ideas } = useIdeas();
  const { notes } = useNotes();
  const { settings } = useSettings();

  const [activeId, setActiveId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hydrated && !activeId && conversations.length > 0) {
      setActiveId([...conversations].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())[0].id);
    }
  }, [hydrated, conversations, activeId]);

  const active = conversations.find((c) => c.id === activeId) ?? null;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [active?.messages.length, thinking]);

  const initials = settings.name.split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase();

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    let convId = activeId;
    if (!convId) {
      const conv = createConversation(trimmed.slice(0, 60));
      convId = conv.id;
      setActiveId(conv.id);
    }
    appendMessage(convId, "user", trimmed);
    setInput("");
    setThinking(true);

    setTimeout(() => {
      const reply = generateMockReply(trimmed, { projects, tasks, ideas, notes });
      appendMessage(convId!, "assistant", reply);
      setThinking(false);
    }, 700 + Math.random() * 500);
  };

  const handleNew = () => {
    setActiveId(null);
    setMobileOpen(false);
  };

  const handleSelect = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  const handleDelete = (id: string) => {
    removeConversation(id);
    if (activeId === id) setActiveId(null);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] -m-4 sm:-m-6 lg:-m-8 overflow-hidden rounded-none border-t border-border lg:rounded-2xl lg:border">
      <div className="hidden w-64 shrink-0 border-r border-border bg-surface lg:block">
        <ChatSidebar
          conversations={conversations}
          activeId={activeId}
          onSelect={handleSelect}
          onNew={handleNew}
          onDelete={handleDelete}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col bg-background">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3 lg:px-6">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-72">
              <ChatSidebar
                conversations={conversations}
                activeId={activeId}
                onSelect={handleSelect}
                onNew={handleNew}
                onDelete={handleDelete}
              />
            </SheetContent>
          </Sheet>
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/15 text-accent">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <p className="font-display text-sm font-semibold">{active?.title || "New conversation"}</p>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 lg:px-6">
          {!active || active.messages.length === 0 ? (
            <div className="mx-auto flex h-full max-w-xl flex-col items-center justify-center gap-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold">Ask Avadesh OS anything</h2>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Mock AI for this MVP — it reasons over your real local data (projects, tasks, ideas, notes).
                </p>
              </div>
              <SuggestedPrompts onSelect={send} />
            </div>
          ) : (
            <div className="mx-auto max-w-2xl space-y-5">
              {active.messages.map((m) => (
                <ChatMessage key={m.id} message={m} userInitials={initials} />
              ))}
              {thinking && (
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5 text-sm text-muted-foreground">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" /> Thinking…
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="border-t border-border p-4 lg:p-6">
          <div className="mx-auto flex max-w-2xl items-end gap-2 rounded-2xl border border-border bg-card p-2 shadow-card">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              placeholder="Message Avadesh OS…"
              rows={1}
              className="min-h-0 flex-1 resize-none border-0 bg-transparent px-2 py-1.5 shadow-none focus-visible:ring-0"
            />
            <Button size="icon" onClick={() => send(input)} disabled={!input.trim()} aria-label="Send message">
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <p className="mx-auto mt-2 max-w-2xl text-center text-[11px] text-muted-foreground">
            Responses are mocked locally for this MVP — see the architecture notes to wire up a real model.
          </p>
        </div>
      </div>
    </div>
  );
}
