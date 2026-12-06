import type { Chapter } from "@/data/chapters";

export default function ChapterBody({
  chapter,
  night,
}: {
  chapter: Chapter;
  night: boolean;
}) {
  return (
    <div
      className={`flex flex-col ${night ? "gap-y-7 pt-8 text-[18px] leading-[1.7] text-[rgb(var(--c-ede6dc))]" : "gap-y-[26px] pt-[52px] font-body text-[17px] leading-[30px] tracking-[0.09px] text-[rgb(var(--c-56423d))] max-md:gap-y-6 max-md:pt-8 max-md:text-[18px] max-md:leading-[1.7] max-md:text-[rgb(var(--c-ede7dc))]"}`}
    >
      {chapter.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
