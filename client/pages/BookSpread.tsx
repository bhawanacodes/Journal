import { useEffect, useRef } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ChapterBody from "@/components/chapter/ChapterBody";
import ChapterFigure from "@/components/chapter/ChapterFigure";
import ChapterHeader from "@/components/chapter/ChapterHeader";
import ChapterNavigation from "@/components/chapter/ChapterNavigation";
import { chapters } from "@/data/chapters";
import { useBook } from "@/features/book/BookProvider";
import {
  bookJournalPath,
  chapterNumber,
  lastChapter,
  resolveChapter,
  spreadPath,
  updateReader,
} from "@/features/book/edition";
import { cn } from "@/lib/utils";
import NotFound from "./NotFound";

export default function BookSpread() {
  const { chapterId } = useParams();
  const navigate = useNavigate();
  const { reader, commit } = useBook();
  const index = chapters.findIndex(({ id }) => id === chapterId);
  const original = chapters[index];
  const visit = useRef<{ readerId: string; chapterId: string } | null>(null);
  const articleRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!original) return;
    const readerId = reader.id;
    const previous = visit.current;
    if (previous?.readerId === readerId && previous.chapterId === original.id)
      return;
    if (
      previous &&
      previous.readerId !== readerId &&
      lastChapter(reader) !== original.id
    ) {
      visit.current = null;
      navigate(spreadPath(lastChapter(reader)), { replace: true });
      return;
    }
    visit.current = { readerId, chapterId: original.id };
    commit((book) =>
      book.activeReaderId === readerId
        ? updateReader(book, readerId, (current) =>
            current.lastChapterId === original.id
              ? current
              : { ...current, lastChapterId: original.id },
          )
        : book,
    );
  }, [commit, navigate, original, reader]);

  useEffect(() => {
    if (!original) return;
    let frame = 0;

    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const article = articleRef.current;
        const progressBar = progressRef.current;
        if (!article || !progressBar) return;

        const articleTop = article.getBoundingClientRect().top + window.scrollY;
        const scrollableDistance = article.offsetHeight - window.innerHeight;
        const progress =
          scrollableDistance > 0
            ? (window.scrollY - articleTop) / scrollableDistance
            : 0;

        progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [original]);

  if (!chapterId)
    return <Navigate to={spreadPath(lastChapter(reader))} replace />;
  if (!original) return <NotFound />;

  const chapter = resolveChapter(original, reader);
  const before = chapters[index - 1];
  const after = chapters[index + 1];

  return (
    <article
      ref={articleRef}
      className={cn("book-page", chapter.artwork && "book-page-wide")}
    >
      <div
        ref={progressRef}
        className="reading-progress print-screen-only"
        aria-hidden="true"
      />
      <div
        className={cn(
          "grid gap-7 sm:gap-9",
          chapter.artwork && "book-spread-grid",
        )}
      >
        <div className="min-w-0">
          <ChapterHeader chapter={chapter} number={chapterNumber(index)} />
          <div className="mt-7 sm:mt-8">
            <ChapterBody chapter={chapter} />
          </div>
        </div>
        <ChapterFigure chapter={chapter} />
      </div>
      <section
        aria-labelledby="reflection-heading"
        className="mt-9 border-t border-sand pt-6 sm:mt-12"
      >
        <p className="book-kicker font-ui">Reflection</p>
        <h2
          id="reflection-heading"
          className="mt-2 font-display text-2xl leading-snug italic"
        >
          {chapter.prompt}
        </h2>
        <Link
          to={bookJournalPath(chapter.id)}
          className="book-button book-button-primary mt-4"
        >
          Write a reflection{" "}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </section>
      <ChapterNavigation
        previous={before && resolveChapter(before, reader)}
        next={after && resolveChapter(after, reader)}
      />
    </article>
  );
}
