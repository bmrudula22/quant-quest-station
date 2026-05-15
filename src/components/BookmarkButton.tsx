import { Bookmark, BookmarkCheck } from "lucide-react";
import { useBookmarks, type Bookmark as BM, type BookmarkKind } from "@/store/bookmarks";
import { cn } from "@/lib/utils";

interface Props {
  kind: BookmarkKind;
  topicId: string;
  itemId?: string;
  title: string;
  subtitle?: string;
  className?: string;
  size?: "sm" | "md";
}

export function BookmarkButton({ kind, topicId, itemId, title, subtitle, className, size = "md" }: Props) {
  const has = useBookmarks((s) => s.has(kind, topicId, itemId));
  const toggle = useBookmarks((s) => s.toggle);
  const Icon = has ? BookmarkCheck : Bookmark;
  const sizes = size === "sm" ? "size-7" : "size-9";
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const b: Omit<BM, "addedAt"> = { kind, topicId, itemId, title, subtitle };
        toggle(b);
      }}
      aria-pressed={has}
      title={has ? "Remove bookmark" : "Add bookmark"}
      className={cn(
        "inline-flex items-center justify-center rounded-lg transition-colors",
        sizes,
        has ? "text-primary bg-primary/10 hover:bg-primary/15" : "text-muted-foreground hover:text-foreground hover:bg-secondary",
        className,
      )}
    >
      <Icon className={size === "sm" ? "size-3.5" : "size-4"} />
    </button>
  );
}
