import type { Chapter } from "@/data/chapters";

export default function ChapterFigure({
  chapter,
  night,
}: {
  chapter: Chapter;
  night: boolean;
}) {
  return (
    <figure
      className={`my-10 overflow-hidden border ${night ? "rounded border-[rgb(var(--c-373432))] bg-[rgb(var(--c-1d1b19))]" : "mt-[48px] border-[rgb(var(--c-dcc1b9)/0.6)] bg-linen p-3 max-md:border-[rgb(var(--c-55433b)/0.5)] max-md:bg-[rgb(var(--c-211f1d))]"}`}
    >
      <img
        src="/images/cover-illustration.jpg"
        alt="A quiet kitchen after a long day"
        className="aspect-[4/3] w-full object-cover"
      />
      <figcaption
        className={`p-4 text-center font-body text-[13px] italic leading-5 ${night ? "text-[rgb(var(--c-dbc1b6))]" : "text-[rgb(var(--c-89726c))] max-md:text-[rgb(var(--c-b8afa0))]"}`}
      >
        {chapter.caption}
      </figcaption>
    </figure>
  );
}
