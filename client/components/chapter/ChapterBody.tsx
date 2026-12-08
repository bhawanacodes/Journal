import type { Chapter } from "@/data/chapters";

export default function ChapterBody({ chapter }: { chapter: Chapter }) {
  return (
    <div className="book-prose space-y-5 font-body">
      {chapter.paragraphs.length ? (
        chapter.paragraphs.map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))
      ) : (
        <p className="text-umber">This chapter is coming soon.</p>
      )}
    </div>
  );
}
