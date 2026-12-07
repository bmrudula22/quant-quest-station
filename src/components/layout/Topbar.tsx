import { Moon, Sun, Search, Sparkles, LogOut } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useTheme } from "@/store/theme";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { SearchPalette } from "@/components/SearchPalette";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useProgressSync } from "@/hooks/use-progress-sync";

export function Topbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const { user, loading, signOut } = useAuth();
  useProgressSync(user?.id, loading);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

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

  const handleSignOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await signOut();
    toast.success("Signed out");
    navigate({ to: "/auth", replace: true });
  };

  const initials = (user?.user_metadata?.full_name as string | undefined)
    ?.split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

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

          {!loading &&
            (user ? (
              <div className="flex items-center gap-1.5">
                <div
                  className="size-8 rounded-full overflow-hidden border border-border bg-secondary flex items-center justify-center"
                  title="Signed in"
                >
                  {user.user_metadata?.avatar_url ? (
                    <img
                      src={user.user_metadata.avatar_url as string}
                      alt={user.user_metadata?.full_name ?? "Profile"}
                      className="size-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="text-xs font-semibold text-foreground">{initials || "U"}</span>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleSignOut}
                  aria-label="Sign out"
                  title="Sign out"
                >
                  <LogOut className="size-4" />
                </Button>
              </div>
            ) : (
              <Button variant="outline" size="sm" asChild>
                <Link to="/auth">Sign in</Link>
              </Button>
            ))}

          <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
        </div>
      </header>
      <SearchPalette open={open} onOpenChange={setOpen} />
    </>
  );
}
