import { useEffect } from "react";
import { create } from "zustand";
import { supabase } from "@/integrations/supabase/client";
import { applyProgress, captureProgress, mergeProgress, snapshotSchema } from "@/lib/progress-snapshot";
import { useProgress } from "@/store/progress";
import { useRoadmap } from "@/store/roadmap";

export const useSyncStatus = create<{ status: "local" | "syncing" | "synced" | "error"; retry: () => void }>(() => ({
  status: "local", retry: () => {},
}));

function cached(key: string) {
  try { return snapshotSchema.parse(JSON.parse(localStorage.getItem(key) ?? "{}")); }
  catch { return snapshotSchema.parse({}); }
}

// Mounted once in Topbar, using its existing auth hook instead of another auth listener.
export function useProgressSync(userId: string | undefined, loading: boolean) {
  useEffect(() => {
    if (loading) return;
    let disposed = false;
    let applying = false;
    let busy = false;
    let dirty = false;
    let initialized = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const guestKey = "dapcs:guest-backup";
    const ownerKey = "dapcs:progress-owner";
    const oldOwner = localStorage.getItem(ownerKey);
    const key = userId ? `dapcs:account:${userId}` : guestKey;
    if (oldOwner !== (userId ?? "guest")) {
      if (oldOwner && oldOwner !== "guest") {
        localStorage.setItem(`dapcs:account:${oldOwner}`, JSON.stringify(captureProgress()));
        applyProgress(cached(key));
      } else if (userId) {
        // Claim guest achievements once, then keep guest and account saves isolated.
        const guest = captureProgress();
        applyProgress(mergeProgress(guest, cached(key)));
        localStorage.setItem(guestKey, JSON.stringify(snapshotSchema.parse({})));
      }
      localStorage.setItem(ownerKey, userId ?? "guest");
    }

    const saveLocal = () => localStorage.setItem(key, JSON.stringify(captureProgress()));
    const sync = async () => {
      if (!userId || disposed || busy) return;
      busy = true;
      useSyncStatus.setState({ status: "syncing" });
      try {
        if (!initialized) {
          const { data, error } = await supabase.from("learning_progress").select("snapshot").eq("user_id", userId).maybeSingle();
          if (error) throw error;
          if (disposed) return;
          const remote = snapshotSchema.parse(data?.snapshot ?? {});
          applying = true;
          applyProgress(mergeProgress(captureProgress(), remote));
          applying = false;
          initialized = true;
        }
        do {
          dirty = false;
          const snapshot = captureProgress();
          saveLocal();
          const { error } = await supabase.from("learning_progress").upsert({
            user_id: userId, snapshot, updated_at: new Date().toISOString(),
          });
          if (error) throw error;
        } while (dirty && !disposed);
        if (!disposed) useSyncStatus.setState({ status: "synced" });
      } catch {
        if (!disposed) useSyncStatus.setState({ status: "error" });
      } finally { busy = false; applying = false; }
    };
    const changed = () => {
      if (applying || disposed) return;
      saveLocal();
      if (!userId) return;
      dirty = true;
      useSyncStatus.setState({ status: "syncing" });
      clearTimeout(timer);
      timer = setTimeout(() => void sync(), 700);
    };
    saveLocal();
    const offProgress = useProgress.subscribe(changed);
    const offRoadmap = useRoadmap.subscribe(changed);
    useSyncStatus.setState({ status: userId ? "syncing" : "local", retry: () => void sync() });
    const reconnect = () => void sync();
    window.addEventListener("online", reconnect);
    void sync();
    return () => {
      disposed = true;
      clearTimeout(timer);
      offProgress(); offRoadmap();
      window.removeEventListener("online", reconnect);
    };
  }, [userId, loading]);
}