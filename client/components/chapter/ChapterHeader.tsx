import type { Chapter } from "@/data/chapters";

export default function ChapterHeader({
  chapter,
  night,
}: {
  chapter: Chapter;
  night: boolean;
}) {
  return (
    <header
      className={`pt-[56px] ${night ? "text-left" : "text-center max-md:pt-8"}`}
    >
      <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.88px] text-umber">
        {chapter.label}
      </p>
      <h1
        className={`pt-3 font-display font-normal ${night ? "text-[26px] leading-tight text-[rgb(var(--c-ede6dc))] md:text-[32px]" : "text-[40px] leading-[50px] tracking-[-0.4px] text-ink max-md:text-[28px] max-md:leading-9 max-md:text-[rgb(var(--c-ede7dc))]"}`}
      >
        {chapter.title}
      </h1>
    </header>
  );
}
