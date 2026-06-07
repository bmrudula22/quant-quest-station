import type { Section } from "@/lib/types";
import { CodeBlock } from "./CodeBlock";
import { useProgress } from "@/store/progress";
import { BookmarkButton } from "./BookmarkButton";
import { Check, Info, Lightbulb, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

const calloutStyle = {
  tip: { bg: "bg-success/10 border-success/30 dark:text-white", Icon: Lightbulb, color: "text-success" },
  info: { bg: "bg-primary/10 border-primary/30 dark:text-white", Icon: Info, color: "text-primary" },
  warn: { bg: "bg-warning/10 border-warning/30 dark:text-white", Icon: AlertTriangle, color: "text-warning" },
};

export function SectionRenderer({ topicId, section }: { topicId: string; section: Section }) {
  const isRead = useProgress((s) => s.isRead(topicId, section.id));
  const markRead = useProgress((s) => s.markRead);
  const unmarkRead = useProgress((s) => s.unmarkRead);

  return (
    <article id={section.id} className="scroll-mt-24 animate-fade-in">
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-lg font-semibold flex-1">{section.title}</h3>
        <button
          onClick={() => (isRead ? unmarkRead(topicId, section.id) : markRead(topicId, section.id))}
          className={cn(
            "inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border transition-colors",
            isRead
              ? "bg-success/10 text-success border-success/30"
              : "border-border text-muted-foreground hover:bg-secondary hover:text-foreground",
          )}
        >
          <Check className="size-3.5" />
          {isRead ? "Read" : "Mark read"}
        </button>
        <BookmarkButton
          kind="section"
          topicId={topicId}
          itemId={section.id}
          title={section.title}
          size="sm"
        />
      </div>

      {section.body && section.type !== "code" && (
        <p className="text-sm text-muted-foreground leading-relaxed mb-3">{section.body}</p>
      )}

      {section.type === "concept" && section.body && (
        <p className="text-base leading-relaxed">{section.body}</p>
      )}

      {section.type === "code" && (
        <>
          {section.body && <p className="text-sm text-muted-foreground mb-3">{section.body}</p>}
          <CodeBlock code={section.code ?? ""} language={section.language} output={section.output} />
        </>
      )}

      {section.type === "table" && section.headers && section.rows && (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60">
              <tr>
                {section.headers.map((h) => (
                  <th key={h} className="text-left px-4 py-2.5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, i) => (
                <tr key={i} className="border-t border-border">
                  {row.map((cell, j) => (
                    <td key={j} className="px-4 py-2.5 text-muted-foreground">
                      {j === 0 ? <span className="font-mono text-foreground text-[13px]">{cell}</span> : cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.type === "callout" && (() => {
        const v = section.variant ?? "info";
        const { bg, Icon, color } = calloutStyle[v];
        return (
          <div className={cn("rounded-xl border p-4 flex gap-3", bg)}>
            <Icon className={cn("size-5 shrink-0 mt-0.5", color)} />
            <p className="text-sm leading-relaxed">{section.body}</p>
          </div>
        );
      })()}

      {section.type === "formula" && (
        <div className="rounded-xl border border-border bg-secondary/40 px-6 py-5 text-center font-mono text-lg">
          {section.body}
        </div>
      )}
    </article>
  );
}
