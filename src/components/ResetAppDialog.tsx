import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useProgress } from "@/store/progress";
import { useRoadmap } from "@/store/roadmap";
import { useBookmarks } from "@/store/bookmarks";
import { useFeedback } from "@/store/feedback";

export function resetAllAppData() {
  useProgress.getState().reset();
  useRoadmap.getState().reset();
  useBookmarks.getState().clear();
  useFeedback.getState().clear();
}

export function ResetAppDialog() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button className="inline-flex items-center gap-2 rounded-md border border-destructive/40 px-4 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors">
          <Trash2 className="size-4" /> Reset app
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Reset the whole app?</AlertDialogTitle>
          <AlertDialogDescription>
            This deletes everything saved in this browser: sections read, quiz scores, XP, streaks and badges,
            Quest Map stars, saved favorites and feedback history. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            onClick={() => { resetAllAppData(); toast.success("App reset", { description: "All saved data was deleted." }); }}
          >
            Delete everything
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
