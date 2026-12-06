import { useState } from "react";

const baseClass =
  "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 font-ui text-[11px] font-medium leading-4 tracking-[0.08em] transition-colors duration-200";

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
  const [count, setCount] = useState(initialCount);

  function toggleReaction() {
    setReacted((wasReacted) => {
      setCount((currentCount) => currentCount + (wasReacted ? -1 : 1));
      return !wasReacted;
    });
  }

  const stateClass = reacted
    ? "border-[rgb(var(--c-a0472b))] bg-[rgb(var(--c-fdd1b9))] text-[rgb(var(--c-813016))]"
    : "border-[rgb(var(--c-dcc1b9)/0.6)] bg-vellum text-[rgb(var(--c-785744))] hover:border-[rgb(var(--c-a0472b))] hover:text-[rgb(var(--c-813016))]";

  return (
    <button
      type="button"
      aria-pressed={reacted}
      onClick={toggleReaction}
      className={`${baseClass} ${stateClass}`}
    >
      <span aria-hidden="true">{emoji}</span>
      <span>{label}</span>
      <span aria-hidden="true" className="opacity-80">
        ·
      </span>
      <span className="font-semibold">{count}</span>
    </button>
  );
}
