import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import JournalEditor from "@/components/journal/JournalEditor";
import JournalSupportNote from "@/components/journal/JournalSupportNote";
import PromptList from "@/components/journal/PromptList";
import { readerPrompts } from "@/data/prompts";
import { useBook } from "@/features/book/BookProvider";
import { closing, lastChapter, spreadPath } from "@/features/book/edition";

export default function Journal() {
  const { pathname, search, hash } = useLocation();
  const { reader } = useBook();
  const prompts = readerPrompts(reader);
  const fromBook = pathname.startsWith("/book/");
  const chapterId = new URLSearchParams(search).get("chapter");
  const selectedId =
    chapterId ?? (fromBook ? lastChapter(reader) : "chapter-2");
  const prompt = prompts.find(({ id }) => id === selectedId) ?? prompts[1];
  const isClosing = prompt.id === closing.id;

  useEffect(() => {
    if (hash === "#journal-entry") {
      document.getElementById("journal-entry")?.focus();
    }
  }, [hash, prompt.id, reader.id]);

  return (
    <section className="flex flex-1 justify-center px-5 pb-12 pt-7 sm:px-8 sm:pt-10">
      <div className={fromBook ? "w-full max-w-[810px]" : "w-full max-w-3xl"}>
        <header className="mb-5 sm:mb-6">
          {fromBook && (
            <div className="mb-3 flex flex-wrap items-center justify-between gap-x-5 font-ui text-sm">
              <Link
                className="book-text-link inline-flex min-h-11 items-center gap-2"
                to={isClosing ? "/book/closing" : spreadPath(prompt.id)}
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                {isClosing ? "Back to Closing" : `Back to ${prompt.chapter}`}
              </Link>
              <Link
                to="/book/readers"
                className="inline-flex min-h-11 items-center text-umber hover:text-oxblood"
              >
                Reader: {reader.name}
              </Link>
            </div>
          )}
          <h1 className="font-display text-[clamp(1.875rem,5vw,2.75rem)] leading-[1.18] text-balance text-ink">
            Night Journal &amp; Quiet Reflections
          </h1>
        </header>
        <JournalEditor key={`${reader.id}:${prompt.id}`} prompt={prompt} />
        <PromptList prompts={prompts} activeChapterId={prompt.id} />
        <JournalSupportNote />
      </div>
    </section>
  );
}
