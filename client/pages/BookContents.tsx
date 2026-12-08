import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { chapters } from "@/data/chapters";
import { useBook } from "@/features/book/BookProvider";
import {
  chapterNumber,
  resolveChapter,
  spreadPath,
} from "@/features/book/edition";

export default function BookContents() {
  const { reader } = useBook();

  return (
    <section className="book-page">
      <h1 className="book-heading font-display">Contents</h1>
      <ol className="mt-8 divide-y divide-sand border-y border-sand sm:mt-12">
        {chapters.map((original, index) => {
          const chapter = resolveChapter(original, reader);
          return (
            <li key={chapter.id}>
              <Link
                to={spreadPath(chapter.id)}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-1 py-5 hover:bg-linen focus-visible:-outline-offset-2 sm:gap-8 sm:py-7"
              >
                <span className="font-ui text-2xl font-medium tabular-nums text-oxblood sm:text-3xl">
                  {chapterNumber(index)}
                </span>
                <span className="font-display text-xl leading-snug text-ink sm:text-[1.75rem]">
                  {chapter.title}
                </span>
                <ArrowRight
                  className="size-4 text-umber sm:size-5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
