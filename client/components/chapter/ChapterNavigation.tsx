import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Chapter } from "@/data/chapters";
import { spreadPath } from "@/features/book/edition";

const linkClass =
  "flex min-w-0 flex-col justify-center gap-1 rounded-sm py-2 hover:text-oxblood";
const directionClass =
  "flex items-center gap-1.5 font-ui text-xs font-medium text-umber";

export default function ChapterNavigation({
  previous,
  next,
}: {
  previous?: Chapter;
  next?: Chapter;
}) {
  return (
    <nav
      aria-label="Chapter navigation"
      className="mt-8 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-3 border-t border-sand pt-3 sm:gap-6"
    >
      {previous && (
        <Link to={spreadPath(previous.id)} className={linkClass}>
          <span className={directionClass}>
            <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
            Previous chapter
          </span>
          <span className="font-display text-sm leading-snug sm:text-base">
            {previous.title}
          </span>
        </Link>
      )}
      <Link
        to="/book"
        className="book-text-link col-start-2 row-start-1 flex min-h-11 items-center font-ui text-xs sm:text-sm"
      >
        Contents
      </Link>
      <Link
        to={next ? spreadPath(next.id) : "/book/closing"}
        className={`${linkClass} col-start-3 row-start-1 items-end text-right`}
      >
        <span className={directionClass}>
          {next ? "Next chapter" : "Next"}
          <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </span>
        <span className="font-display text-sm leading-snug sm:text-base">
          {next?.title ?? "Closing"}
        </span>
      </Link>
    </nav>
  );
}
