import type { Chapter } from "@/data/chapters";

export default function ChapterHeader({
  chapter,
  number,
}: {
  chapter: Chapter;
  number: string;
}) {
  const words = chapter.paragraphs
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return (
    <header>
      <p className="font-ui text-[clamp(2.5rem,7vw,4.25rem)] leading-none font-medium tabular-nums text-oxblood">
        <span aria-hidden="true">{number}</span>
        <span className="sr-only">{chapter.label}</span>
      </p>
      <h1 className="book-heading mt-3 font-display">{chapter.title}</h1>
      {words > 0 && (
        <p className="mt-4 font-ui text-xs text-umber">
          {Math.ceil(words / 200)} min read
        </p>
      )}
    </header>
  );
}
