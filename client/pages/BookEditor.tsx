import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { bookArtwork, chapters } from "@/data/chapters";
import { useBook } from "@/features/book/BookProvider";
import ChapterEditForm from "@/features/book/ChapterEditForm";
import { chapterNumber, resolveChapter } from "@/features/book/edition";
import NotFound from "./NotFound";

export default function BookEditor() {
  const { chapterId } = useParams();
  const { reader } = useBook();
  const original = chapters.find(({ id }) => id === chapterId);
  if (chapterId && !original) return <NotFound />;

  return (
    <section className="book-page">
      <h1 className="book-heading font-display">Edit your edition</h1>
      <p className="mt-3 font-body text-base leading-relaxed text-umber">
        Your chapter edits and personal notes are saved in this browser for the
        active reader.
      </p>
      {original ? (
        <div className="mt-6 border-t border-sand pt-3">
          <Link
            to="/book/editor"
            className="book-text-link inline-flex min-h-11 items-center gap-2 font-ui text-sm"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> All chapters
          </Link>
          <h2 className="mt-3 font-display text-2xl leading-snug">
            {original.label}
          </h2>
          <ChapterEditForm
            key={`${reader.id}:${original.id}`}
            original={original}
          />
        </div>
      ) : (
        <ol className="mt-7 divide-y divide-sand border-y border-sand">
          {chapters.map((published, index) => {
            const chapter = resolveChapter(published, reader);
            const artwork = chapter.artwork && bookArtwork[chapter.artwork];
            return (
              <li
                key={chapter.id}
                className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 py-3 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:gap-4"
              >
                <span className="font-ui text-lg tabular-nums text-oxblood sm:text-xl">
                  {chapterNumber(index)}
                </span>
                <div className="flex min-w-0 items-center gap-3">
                  {artwork && (
                    <img
                      src={artwork.src}
                      alt=""
                      className="h-9 w-12 shrink-0 rounded-sm object-cover sm:h-11 sm:w-16"
                    />
                  )}
                  <span className="min-w-0 font-display text-lg leading-snug sm:text-xl">
                    {chapter.title}
                  </span>
                </div>
                <Link
                  className="book-button book-button-secondary"
                  to={`/book/editor/${chapter.id}`}
                  aria-label={`Edit ${chapter.title}`}
                >
                  Edit
                </Link>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
