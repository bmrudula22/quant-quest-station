import { createFileRoute, Link } from "@tanstack/react-router";
import { useBookmarks } from "@/store/bookmarks";
import { Bookmark as BookmarkIcon, Trash2 } from "lucide-react";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    meta: [
      { title: "Favorites — Data Analyst Pocket Cheat Sheet" },
      { name: "description", content: "Your bookmarked cheat sheets, sections and interview questions." },
      { property: "og:title", content: "Favorites — Data Analyst Pocket Cheat Sheet" },
      { property: "og:description", content: "Your bookmarked cheat sheets, sections and interview questions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Favorites,
});

function Favorites() {
  const items = useBookmarks((s) => s.items);
  const toggle = useBookmarks((s) => s.toggle);

  const groups = {
    topic: items.filter((i) => i.kind === "topic"),
    section: items.filter((i) => i.kind === "section"),
    interview: items.filter((i) => i.kind === "interview"),
    quiz: items.filter((i) => i.kind === "quiz"),
  };

  return (
    <div className="px-4 lg:px-8 py-6 lg:py-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold">Favorites</h1>
        <p className="text-sm text-muted-foreground mt-1">{items.length} saved item{items.length === 1 ? "" : "s"}</p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-10 text-center">
          <BookmarkIcon className="size-8 mx-auto text-muted-foreground" />
          <p className="mt-3 text-sm text-muted-foreground">
            Bookmark anything by clicking the bookmark icon on a card, section, or interview question.
          </p>
          <Link to="/cheatsheets" className="inline-block mt-4 text-sm text-primary hover:underline">
            Browse cheat sheets →
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groups).map(([kind, list]) =>
            list.length === 0 ? null : (
              <section key={kind}>
                <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-2 capitalize">{kind}s</h2>
                <div className="space-y-2">
                  {list.map((b, i) => {
                    const path =
                      b.kind === "interview"
                        ? `/interview/${b.topicId}`
                        : `/cheatsheets/${b.topicId}`;
                    return (
                      <div
                        key={i}
                        className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-card hover-lift"
                      >
                        <Link to={path} className="flex-1 min-w-0">
                          <div className="font-medium truncate">{b.title}</div>
                          {b.subtitle && <div className="text-xs text-muted-foreground truncate">{b.subtitle}</div>}
                        </Link>
                        <button
                          onClick={() => toggle({ kind: b.kind, topicId: b.topicId, itemId: b.itemId, title: b.title, subtitle: b.subtitle })}
                          className="size-8 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                          title="Remove"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            )
          )}
        </div>
      )}
    </div>
  );
}
