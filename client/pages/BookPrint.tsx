import { useState } from "react";
import { Printer } from "lucide-react";
import ChapterBody from "@/components/chapter/ChapterBody";
import ChapterFigure from "@/components/chapter/ChapterFigure";
import { chapters } from "@/data/chapters";
import { site } from "@/data/site";
import { useBook } from "@/features/book/BookProvider";
import {
  chapterNumber,
  closing,
  resolveChapter,
} from "@/features/book/edition";
import "@/features/book/print.css";

function WritingLines() {
  return (
    <div className="book-print-lines mt-4 space-y-2" aria-hidden="true">
      <div />
      <div />
      <div />
      <div />
    </div>
  );
}

export default function BookPrint() {
  const { reader } = useBook();
  const [includeNotes, setIncludeNotes] = useState(false);
  const [includeLines, setIncludeLines] = useState(true);

  return (
    <section className="book-page book-print-page">
      <header className="print-screen-only">
        <h1 className="book-heading font-display">Print your book</h1>
        <p className="mt-3 font-body text-base leading-relaxed text-umber">
          Preview your edition here. In the print dialog, choose a printer or
          Save as PDF.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-y border-sand py-3 font-ui text-sm">
          <div>
            <label className="flex min-h-11 cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={includeNotes}
                onChange={(event) => setIncludeNotes(event.target.checked)}
                className="size-4 shrink-0 accent-oxblood"
              />
              Include my chapter notes
            </label>
            <label className="flex min-h-11 cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={includeLines}
                onChange={(event) => setIncludeLines(event.target.checked)}
                className="size-4 shrink-0 accent-oxblood"
              />
              Leave blank lines for writing
            </label>
          </div>
          <button
            type="button"
            className="book-button book-button-primary"
            onClick={() => window.print()}
          >
            <Printer className="size-4" aria-hidden="true" />
            Print book
          </button>
        </div>
        <p className="mt-3 font-ui text-xs leading-relaxed text-umber">
          Chapter notes come from the Editor. Private Journal drafts stay in the
          Journal.
        </p>
      </header>

      <article
        className="book-print-document mt-7 border border-sand bg-paper p-5 sm:p-9"
        aria-label="Book print preview"
      >
        <h2 className="book-print-title font-display text-3xl sm:text-4xl">
          {site.title}
        </h2>
        {chapters.map((original, index) => {
          const chapter = resolveChapter(original, reader);
          const note = reader.notes[chapter.id];
          return (
            <section
              key={chapter.id}
              className="book-print-part mt-7 border-t border-sand pt-5 sm:mt-9 sm:pt-7"
            >
              <header className="book-print-heading mb-4">
                <p className="book-kicker font-ui">{chapterNumber(index)}</p>
                <h3 className="mt-1 font-display text-2xl leading-tight sm:text-3xl">
                  {chapter.title}
                </h3>
              </header>
              <ChapterBody chapter={chapter} />
              {chapter.artwork && (
                <div className="mt-5 max-w-sm">
                  <ChapterFigure chapter={chapter} />
                </div>
              )}
              <p className="book-print-prompt mt-5 font-display text-lg italic">
                {chapter.prompt}
              </p>
              {includeLines && <WritingLines />}
              {includeNotes && note?.trim() && (
                <div className="book-print-note mt-5 border-t border-sand pt-3">
                  <h4 className="font-ui text-xs font-semibold">
                    Personal chapter note
                  </h4>
                  <p className="mt-1 font-body text-base whitespace-pre-wrap">
                    {note}
                  </p>
                </div>
              )}
            </section>
          );
        })}
        <section className="book-print-part mt-7 border-t border-sand pt-5 sm:mt-9 sm:pt-7">
          <header className="book-print-heading mb-4">
            <p className="book-kicker font-ui">Closing</p>
            <h3 className="mt-1 font-display text-2xl leading-tight sm:text-3xl">
              {closing.title}
            </h3>
          </header>
          <div className="book-prose font-body">
            {closing.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="book-print-prompt mt-5 font-display text-lg italic">
            {closing.prompt}
          </p>
          {includeLines && <WritingLines />}
        </section>
      </article>
    </section>
  );
}
