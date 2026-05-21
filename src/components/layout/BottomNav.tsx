import { Link, useRouterState } from "@tanstack/react-router";
import { Home, BookOpen, Brain, Bookmark, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/cheatsheets", label: "Sheets", icon: BookOpen },
  { to: "/quiz", label: "Quiz", icon: Brain },
  { to: "/favorites", label: "Saved", icon: Bookmark },
  { to: "/progress", label: "Me", icon: BarChart3 },
] as const;

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-card/95 backdrop-blur border-t border-border">
      <ul className="grid grid-cols-5">
        {items.map((item) => {
          const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] transition-all duration-200",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-b-full bg-gradient-primary" />
                )}
                <item.icon
                  className={cn(
                    "size-5 transition-transform duration-200",
                    active && "scale-110 -translate-y-0.5",
                  )}
                />
                <span className={cn("transition-all", active && "font-medium")}>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
