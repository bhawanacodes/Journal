import { useEffect, useState } from "react";
import { Flower2, History, Lock } from "lucide-react";
import { prompts } from "@/data/prompts";

const STORAGE_KEY = "journal-entry";
const MAX_JOURNAL_LENGTH = 3000;
const notebookStyle = {
  backgroundColor: "rgb(var(--c-fdfbf7))",
  backgroundImage:
    "repeating-linear-gradient(to bottom, transparent, transparent 31px, rgba(220, 193, 185, 0.45) 31px, rgba(220, 193, 185, 0.45) 32px)",
  backgroundAttachment: "local",
  lineHeight: "32px",
} as const;

function readJournalEntry() {
  try {
    const storedValue: unknown = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) ?? '""',
    );
    return typeof storedValue === "string"
      ? storedValue.slice(0, MAX_JOURNAL_LENGTH)
      : "";
  } catch {
    return "";
  }
}

function countWords(text: string) {
  const trimmedText = text.trim();
  return trimmedText ? trimmedText.split(/\s+/).length : 0;
}

export default function JournalEditor() {
  const [entry, setEntry] = useState(readJournalEntry);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entry.trim()));
    } catch {
      // Storage can be unavailable in private browsing.
    }
  }, [entry]);

  return (
    <section className="rounded-[8px] border border-[rgb(var(--c-dcc1b9)/0.7)] bg-[rgb(var(--c-f7f3eb))] p-6 shadow-sm sm:p-10">
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 font-ui text-[11px] font-semibold uppercase leading-4 tracking-[0.08em] text-[rgb(var(--c-813016))]">
            <Flower2 aria-hidden="true" className="h-3.5 w-3.5" />
            {prompts[1].chapter} Reflection
          </span>
          <span className="rounded border border-[rgb(var(--c-dcc1b9)/0.4)] bg-[rgb(var(--c-fdf9f1))] px-2.5 py-0.5 font-ui text-[11px] font-semibold text-[rgb(var(--c-785744))]">
            Private journal
          </span>
        </div>
        <h2 className="font-display text-[22px] font-medium leading-8 text-[rgb(var(--c-1c1c17))]">
          {prompts[1].title}
        </h2>
      </div>
      <div className="mb-6 flex items-center justify-between border-y border-[rgb(var(--c-dcc1b9)/0.3)] py-3">
        <span className="flex items-center gap-2 font-ui text-[11px] font-semibold text-[rgb(var(--c-785744))]">
          <Lock
            aria-hidden="true"
            className="h-4 w-4 text-[rgb(var(--c-813016))]"
          />
          Saved in this browser only
        </span>
        <span className="font-ui text-[11px] text-[rgb(var(--c-89726c))]">
          {countWords(entry)} words
        </span>
      </div>
      <div className="mb-2 overflow-hidden rounded-[4px] border border-[rgb(var(--c-dcc1b9)/0.6)] bg-[rgb(var(--c-fdf9f1))]">
        <label htmlFor="journal-entry" className="sr-only">
          Your reflection entry
        </label>
        <textarea
          id="journal-entry"
          rows={7}
          maxLength={MAX_JOURNAL_LENGTH}
          value={entry}
          onChange={(event) =>
            setEntry(event.target.value.slice(0, MAX_JOURNAL_LENGTH))
          }
          onBlur={() => setEntry((value) => value.trim())}
          style={notebookStyle}
          placeholder="Write whatever feels right today."
          className="w-full resize-y border-0 p-6 font-body text-[17px] leading-[32px] text-[rgb(var(--c-1c1c17))] outline-none placeholder:text-[rgb(var(--c-89726c)/0.7)] focus:ring-1 focus:ring-[rgb(var(--c-a0472b))]"
        />
      </div>
      <p className="mb-8 text-right font-ui text-[11px] text-[rgb(var(--c-785744))]">
        {entry.length}/{MAX_JOURNAL_LENGTH} characters
      </p>
      <div className="flex items-center gap-2 font-ui text-[11px] text-[rgb(var(--c-785744))]">
        <History
          aria-hidden="true"
          className="h-4 w-4 text-[rgb(var(--c-89726c))]"
        />
        <span>Draft saved locally</span>
      </div>
    </section>
  );
}
