import { cn } from "@/lib/utils";
import type { Difficulty } from "@/lib/types";

const styles: Record<Difficulty, string> = {
  beginner: "bg-difficulty-beginner/30 text-difficulty-beginner border-difficulty-beginner/50 font-bold",
  intermediate: "bg-difficulty-intermediate/30 text-difficulty-intermediate border-difficulty-intermediate/50 font-bold",
  advanced: "bg-difficulty-advanced/30 text-difficulty-advanced border-difficulty-advanced/50 font-bold",
};

export function DifficultyBadge({ level, className }: { level: Difficulty; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border capitalize",
        styles[level],
        className,
      )}
    >
      {level}
    </span>
  );
}
