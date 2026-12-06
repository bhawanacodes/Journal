import { Leaf } from "lucide-react";

export default function JournalSupportNote() {
  return (
    <aside className="mt-14 flex flex-col items-center gap-6 rounded-[8px] border border-[rgb(var(--c-dcc1b9)/0.8)] bg-[rgb(var(--c-fdf9f1))] p-6 sm:p-8 md:flex-row">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[rgb(var(--c-fdd1b9)/0.61)] text-[rgb(var(--c-795845))]">
        <Leaf aria-hidden="true" className="h-6 w-6" />
      </div>
      <div className="w-full flex-grow text-center md:text-left">
        <h2 className="font-display text-[22px] font-medium text-[rgb(var(--c-813016))]">
          A gentle reminder
        </h2>
        <p className="font-body text-[17px] leading-[30px] text-[rgb(var(--c-56423d))]">
          Pause whenever you need to. Sample support listings are available on
          the Help page.
        </p>
      </div>
      <button
        type="button"
        disabled
        className="cursor-not-allowed rounded border border-[rgb(var(--c-dcc1b9))] px-4 py-2 font-ui text-[13px] text-[rgb(var(--c-785744))] opacity-70"
      >
        Contact details not added
      </button>
    </aside>
  );
}
