import { Moon, Sun, Search, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useTheme } from "@/store/theme";
import { useEffect, useState } from "react";
import { SearchPalette } from "@/components/SearchPalette";
import { Button } from "@/components/ui/button";

export function Topbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="flex items-center gap-3 px-4 lg:px-8 h-14">
          <Link to="/" className="lg:hidden flex items-center gap-2">
            <div className="size-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Sparkles className="size-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-sm">DA Cheat Sheet</span>
          </Link>

          <button
            onClick={() => setOpen(true)}
            className="ml-auto lg:ml-0 flex-1 max-w-xl flex items-center gap-2 px-3 h-9 rounded-lg border border-border bg-secondary/50 text-sm text-muted-foreground hover:bg-secondary transition-colors"
          >
            <Search className="size-4" />
            <span className="hidden sm:inline">Search topics, formulas, code…</span>
            <span className="sm:hidden">Search</span>
            <kbd className="ml-auto hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono rounded border border-border bg-background">
              ⌘K
            </kbd>
          </button>

          <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
        </div>
      </header>
      <SearchPalette open={open} onOpenChange={setOpen} />
    </>
  );
}
