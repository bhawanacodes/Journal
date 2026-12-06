import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ChapterNavigation({ night }: { night: boolean }) {
  return (
    <nav
      aria-label="Chapter navigation"
      className={`mt-12 flex items-center justify-between gap-4 border-y py-8 ${night ? "border-[rgb(var(--c-55433b)/0.4)]" : "border-[rgb(var(--c-dcc1b9)/0.6)] max-md:border-[rgb(var(--c-55433b)/0.4)]"}`}
    >
      <Link
        to="/read/chapter-2"
        className="inline-flex items-center gap-2 font-ui text-[12px] text-umber"
      >
        <ArrowLeft aria-hidden="true" className="h-3 w-3" />
        Chapter II
      </Link>
      <Link
        to="/read/chapter-4"
        className="inline-flex items-center gap-2 font-ui text-[12px] text-umber"
      >
        Chapter IV
        <ArrowRight aria-hidden="true" className="h-3 w-3" />
      </Link>
    </nav>
  );
}
