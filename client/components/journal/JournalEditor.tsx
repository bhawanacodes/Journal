import { useState } from "react";
import type { JournalPrompt } from "@/data/prompts";
import { useBook } from "@/features/book/BookProvider";
import { MAX_JOURNAL_LENGTH, updateReader } from "@/features/book/edition";

export default function JournalEditor({ prompt }: { prompt: JournalPrompt }) {
  const { reader, commit, storageError } = useBook();
  const [unsaved, setUnsaved] = useState<string | null>(null);
  const text = unsaved ?? reader.drafts[prompt.id] ?? "";

  function saveDraft(text: string) {
    const saved = commit((book) =>
      updateReader(book, reader.id, (current) => ({
        ...current,
        drafts: { ...current.drafts, [prompt.id]: text },
      })),
    );
    setUnsaved(saved ? null : text);
  }

  return (
    <section
      aria-labelledby="journal-prompt"
      className="rounded-lg border border-sand bg-linen p-4 sm:p-6"
    >
      <p className="font-ui text-xs font-semibold text-umber">
        {prompt.chapter} reflection
      </p>
      <h2
        id="journal-prompt"
        className="mt-1 mb-4 font-display text-xl leading-snug text-ink sm:text-2xl"
      >
        <label htmlFor="journal-entry">{prompt.title}</label>
      </h2>
      <textarea
        id="journal-entry"
        rows={6}
        maxLength={MAX_JOURNAL_LENGTH}
        value={text}
        onChange={(event) => saveDraft(event.target.value)}
        aria-describedby="journal-privacy journal-count"
        placeholder="Write whatever feels right today."
        className="journal-paper block w-full resize-y rounded-md border border-sand px-3 py-4 font-body text-[17px] text-ink placeholder:text-umber sm:px-4"
      />
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-ui text-xs leading-relaxed text-umber">
        <p className="flex flex-wrap gap-x-3">
          <span id="journal-privacy">
            Drafts are kept in this browser for {reader.name}.
          </span>
          <span role="status" className="font-semibold text-ink">
            {unsaved !== null || storageError
              ? "Draft storage is unavailable."
              : text && "Draft saved"}
          </span>
        </p>
        <p id="journal-count" className="tabular-nums">
          {text.length.toLocaleString("en")}/
          {MAX_JOURNAL_LENGTH.toLocaleString("en")} characters
        </p>
      </div>
    </section>
  );
}
