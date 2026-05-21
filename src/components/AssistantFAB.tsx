import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Sparkles, X, Send, MessagesSquare, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { matchAssistant, suggestedPrompts } from "@/data/assistant";
import { cn } from "@/lib/utils";

interface Msg {
  role: "user" | "assistant";
  content: string;
  links?: { label: string; to: string }[];
}

const STORE_KEY = "dapcs:assistant";

function loadHistory(): Msg[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as Msg[]) : [];
  } catch {
    return [];
  }
}

function saveHistory(msgs: Msg[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORE_KEY, JSON.stringify(msgs));
}

function renderMarkdown(text: string) {
  // very small inline formatter: **bold**, `code`, ```blocks```
  const blocks = text.split(/```[\w]*\n([\s\S]*?)```/g);
  return blocks.map((b, i) => {
    if (i % 2 === 1) {
      return (
        <pre key={i} className="my-2 p-3 rounded-lg bg-muted text-xs font-mono overflow-x-auto">
          <code>{b}</code>
        </pre>
      );
    }
    const lines = b.split("\n");
    return (
      <div key={i} className="space-y-1.5">
        {lines.map((line, j) => {
          const formatted = line
            .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
            .replace(/`([^`]+)`/g, '<code class="px-1 py-0.5 rounded bg-muted text-[0.85em] font-mono">$1</code>');
          if (!line.trim()) return <div key={j} className="h-1" />;
          return (
            <p
              key={j}
              className="text-sm leading-relaxed"
              dangerouslySetInnerHTML={{ __html: formatted }}
            />
          );
        })}
      </div>
    );
  });
}

export function AssistantFAB() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMsgs(loadHistory());
  }, []);

  useEffect(() => {
    saveHistory(msgs);
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    });
  }, [msgs]);

  const ask = (text: string) => {
    const q = text.trim();
    if (!q) return;
    const userMsg: Msg = { role: "user", content: q };
    const match = matchAssistant(q);
    const reply: Msg = match
      ? { role: "assistant", content: match.answer, links: match.links }
      : {
          role: "assistant",
          content:
            "I don't have a scripted answer for that yet. Try one of the suggested prompts, or open the global search (⌘K) to look across cheat sheets.",
        };
    setMsgs((m) => [...m, userMsg, reply]);
    setInput("");
  };

  const clear = () => {
    setMsgs([]);
    saveHistory([]);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open AI assistant"
        className={cn(
          "fixed z-40 right-4 bottom-20 lg:bottom-6 size-14 rounded-full bg-gradient-primary text-primary-foreground",
          "shadow-elegant flex items-center justify-center hover-lift animate-scale-in",
        )}
      >
        <Sparkles className="size-6" />
        <span className="absolute -top-1 -right-1 size-3 rounded-full bg-success border-2 border-background" />
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col gap-0">
          <SheetHeader className="px-5 py-4 border-b border-border flex-row items-center gap-3 space-y-0">
            <div className="size-9 rounded-xl bg-gradient-primary flex items-center justify-center">
              <Sparkles className="size-4 text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <SheetTitle className="text-base">Learning Assistant</SheetTitle>
              <p className="text-xs text-muted-foreground">Ask about SQL, Python, Pandas, Excel…</p>
            </div>
            {msgs.length > 0 && (
              <button
                onClick={clear}
                className="text-muted-foreground hover:text-destructive transition-colors"
                aria-label="Clear conversation"
              >
                <Trash2 className="size-4" />
              </button>
            )}
          </SheetHeader>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {msgs.length === 0 && (
              <div className="space-y-4 animate-fade-in">
                <div className="rounded-2xl bg-gradient-primary text-primary-foreground p-4">
                  <MessagesSquare className="size-5" />
                  <p className="mt-2 text-sm leading-relaxed">
                    Hi! I'm your learning assistant. I can explain concepts, point you to the right cheat sheet,
                    or help you decide what to study next.
                  </p>
                </div>
                <div>
                  <div className="text-xs font-medium text-muted-foreground mb-2">Try asking</div>
                  <div className="flex flex-wrap gap-2">
                    {suggestedPrompts.map((p) => (
                      <button
                        key={p}
                        onClick={() => ask(p)}
                        className="text-xs px-3 py-1.5 rounded-full border border-border bg-card hover:bg-accent hover:border-primary/40 transition-colors"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {msgs.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "flex animate-fade-in",
                  m.role === "user" ? "justify-end" : "justify-start",
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-2.5",
                    m.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-muted text-foreground rounded-bl-md",
                  )}
                >
                  {m.role === "assistant" ? (
                    <>
                      {renderMarkdown(m.content)}
                      {m.links && m.links.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {m.links.map((l) => (
                            <Link
                              key={l.to}
                              to={l.to}
                              onClick={() => setOpen(false)}
                              className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                            >
                              {l.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="text-sm">{m.content}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="border-t border-border p-3 flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything…"
              className="flex-1 h-10 px-3 rounded-lg border border-border bg-secondary/50 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="size-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-50 hover:opacity-90 transition-opacity"
            >
              <Send className="size-4" />
            </button>
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
}
