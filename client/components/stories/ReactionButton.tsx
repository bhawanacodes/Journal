import { useState } from "react";
import { cn } from "@/lib/utils";

type ReactionButtonProps = {
  emoji: string;
  label: string;
  initialCount: number;
};

export default function ReactionButton({
  emoji,
  label,
  initialCount,
}: ReactionButtonProps) {
  const [reacted, setReacted] = useState(false);
  const count = initialCount + (reacted ? 1 : 0);

  return (
    <button
      type="button"
      aria-pressed={reacted}
      onClick={() => setReacted((previous) => !previous)}
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-ui text-xs leading-tight transition-colors",
        reacted
          ? "border-oxblood bg-[rgb(var(--c-fdd1b9))] text-oxblood"
          : "border-sand text-ink hover:border-oxblood",
      )}
    >
      <span aria-hidden="true">{emoji}</span>
      <span>{label}</span>
      <span className="font-semibold tabular-nums">{count}</span>
    </button>
  );
}
