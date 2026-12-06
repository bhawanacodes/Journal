import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";

export default function OpeningNoteFooter() {
  return (
    <>
      <footer className="mt-[48px] flex flex-col justify-between gap-6 border border-[rgb(var(--c-dcc1b9)/0.4)] p-6 sm:flex-row sm:items-end sm:p-0 sm:pt-[33px]">
        <div>
          <p className="font-body text-[15px] leading-6 text-umber">
            With care,
          </p>
          <p className="font-['Caveat'] text-[48px] leading-[48px] tracking-[1.2px] text-oxblood">
            {site.author}
          </p>
          <p className="font-ui text-[11px] text-[rgb(var(--c-89726c))]">
            Sample author
          </p>
        </div>
        <div className="text-right font-ui text-[11px] text-umber">
          <p>Sample edition</p>
          <p className="text-[rgb(var(--c-89726c))]">A quiet place to pause</p>
        </div>
      </footer>
      <div className="mt-[64px] border-t border-[rgb(var(--c-dcc1b9)/0.6)] pt-[65px] text-center">
        <p className="font-body text-[15px] leading-6 text-umber">
          Take your time. We can begin when you are ready.
        </p>
        <Link
          to="/read/chapter-3"
          className="mt-7 inline-flex h-[46px] items-center gap-3 rounded-[4px] bg-terracotta px-6 font-ui text-[13px] text-vellum transition-colors hover:bg-oxblood"
        >
          Read the sample chapter
          <ArrowRight aria-hidden="true" className="h-3 w-3" />
        </Link>
      </div>
    </>
  );
}
