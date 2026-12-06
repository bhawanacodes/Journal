import { useOutletContext } from "react-router-dom";
import type { SiteOutletContext } from "@/components/SiteLayout";
import ChapterBody from "@/components/chapter/ChapterBody";
import ChapterFigure from "@/components/chapter/ChapterFigure";
import ChapterHeader from "@/components/chapter/ChapterHeader";
import ChapterNavigation from "@/components/chapter/ChapterNavigation";
import { chapters } from "@/data/chapters";

export default function ChapterThree() {
  const { night } = useOutletContext<SiteOutletContext>();
  const chapter = chapters[2];
  const mobileTheme = night
    ? ""
    : "max-md:bg-[rgb(var(--c-151311))] max-md:px-5 max-md:pt-6";
  const articleWidth = night
    ? "max-w-[65ch]"
    : "max-w-[578px] max-md:max-w-[65ch]";
  return (
    <section
      className={`flex flex-1 justify-center px-6 pb-16 pt-12 ${mobileTheme}`}
    >
      <article className={`flex w-full flex-col ${articleWidth}`}>
        <div
          className={`flex items-center justify-between font-ui text-[10px] font-semibold uppercase leading-4 tracking-[0.88px] ${night ? "text-[rgb(var(--c-a38c82))]" : "text-umber max-md:text-[rgb(var(--c-b8afa0))]"}`}
        >
          <p>Part 1 / Quiet Rooms</p>
          <p>Sample chapter</p>
        </div>
        <ChapterHeader chapter={chapter} night={night} />
        <ChapterBody chapter={chapter} night={night} />
        <ChapterFigure chapter={chapter} night={night} />
        <blockquote
          className={`my-8 border-l-2 pl-6 font-display text-[20px] italic leading-[1.6] ${night ? "border-[rgb(var(--c-d97745))] bg-[rgb(var(--c-211f1d)/0.6)] py-4 text-[rgb(var(--c-ffb59a))]" : "border-[rgb(var(--c-a0472b))] text-oxblood max-md:border-[rgb(var(--c-55433b)/0.4)] max-md:bg-[rgb(var(--c-211f1d)/0.4)] max-md:py-4 max-md:text-[rgb(var(--c-ede7dc))]"}`}
        >
          {chapter.prompt}
        </blockquote>
        <ChapterNavigation night={night} />
      </article>
    </section>
  );
}
