import { Link } from "@tanstack/react-router";
import { CloudCheck, CloudOff, LoaderCircle } from "lucide-react";
import { useSyncStatus } from "@/hooks/use-progress-sync";
import { useProgress } from "@/store/progress";
import { Button } from "@/components/ui/button";

export function ProgressSaveStatus() {
  const signedIn = useProgress((s) => s.signedIn);
  const { status, retry } = useSyncStatus();
  if (!signedIn) return (
    <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
      <span>Saved in this browser</span><span aria-hidden="true">·</span>
      <Button asChild variant="link" className="h-auto p-0 text-xs"><Link to="/auth">Sign in to back up &amp; sync</Link></Button>
    </div>
  );
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground" role="status">
      {status === "synced" ? <CloudCheck className="size-4" /> : status === "syncing" ? <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" /> : <CloudOff className="size-4" />}
      <span>{status === "synced" ? "Progress backed up" : status === "syncing" ? "Saved locally · Syncing…" : "Saved locally · Sync unavailable"}</span>
      {status === "error" && <Button variant="link" onClick={retry} className="h-auto p-0 text-xs">Retry sync</Button>}
    </div>
  );
}