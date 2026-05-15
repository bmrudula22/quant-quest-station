import { Link, useRouterState } from "@tanstack/react-router";
import { Home, BookOpen, Brain, Bookmark, BarChart3, MessagesSquare, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/cheatsheets", label: "Cheat Sheets", icon: BookOpen },
  { to: "/quiz", label: "Quiz", icon: Brain },
  { to: "/interview", label: "Interview", icon: MessagesSquare },
  { to: "/favorites", label: "Favorites", icon: Bookmark },
  { to: "/progress", label: "Progress", icon: BarChart3 },
] as const;

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-border bg-sidebar h-screen sticky top-0">
      <div className="px-6 py-5 flex items-center gap-2">
        <div className="size-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-elegant">
          <Sparkles className="size-5 text-primary-foreground" />
        </div>
        <div>
          <div className="text-sm font-semibold leading-tight">Pocket Cheat Sheet</div>
          <div className="text-xs text-muted-foreground">Data Analyst</div>
        </div>
      </div>

      <nav className="px-3 flex-1 overflow-y-auto">
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground px-3 mb-2">
          Learn
        </div>
        <ul className="space-y-1">
          {items.map((item) => {
            const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/60",
                  )}
                >
                  <item.icon className="size-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 m-3 rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
        <div className="text-xs uppercase tracking-wider opacity-90">Tip</div>
        <p className="text-sm mt-1 leading-snug">
          Press <kbd className="px-1.5 py-0.5 bg-white/20 rounded text-[11px] font-mono">⌘K</kbd> to search anything.
        </p>
      </div>
    </aside>
  );
}
