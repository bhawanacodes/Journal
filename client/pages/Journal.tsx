import JournalEditor from "@/components/journal/JournalEditor";
import JournalSupportNote from "@/components/journal/JournalSupportNote";
import PromptList from "@/components/journal/PromptList";

export default function Journal() {
  return (
    <section className="flex flex-1 justify-center px-5 py-10 sm:px-8 lg:py-16">
      <div className="w-full max-w-4xl">
        <header className="mx-auto mb-14 max-w-[65ch] text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[rgb(var(--c-dcc1b9)/0.6)] bg-[rgb(var(--c-f7f3eb))] px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--c-a0472b))]" />
            <span className="font-ui text-[11px] font-semibold uppercase leading-4 tracking-[0.08em] text-[rgb(var(--c-785744))]">
              A quiet place to write
            </span>
          </div>
          <h1 className="mb-4 font-display text-[28px] font-normal leading-[38px] tracking-tight text-[rgb(var(--c-813016))] md:text-[40px] md:leading-[52px]">
            Night Journal &amp; Quiet Reflections
          </h1>
          <p className="font-body text-[17px] leading-[30px] text-[rgb(var(--c-56423d))]">
            Write a little for yourself. Your entry stays in this browser.
          </p>
          <div className="mx-auto mt-6 h-px w-16 bg-[rgb(var(--c-dcc1b9)/0.7)]" />
        </header>
        <div className="space-y-8">
          <JournalEditor />
          <PromptList />
        </div>
        <JournalSupportNote />
      </div>
    </section>
  );
}
