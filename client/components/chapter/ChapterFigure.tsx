import { bookArtwork, type Chapter } from "@/data/chapters";

export default function ChapterFigure({ chapter }: { chapter: Chapter }) {
  if (!chapter.artwork) return null;
  const artwork = bookArtwork[chapter.artwork];

  return (
    <figure className="book-artwork min-w-0">
      <img
        src={artwork.src}
        alt={artwork.alt}
        width={artwork.width}
        height={artwork.height}
        className="block h-auto w-full rounded-sm"
      />
      {chapter.caption && (
        <figcaption className="mt-3 border-t border-sand pt-2 font-body text-sm leading-relaxed italic text-umber">
          {chapter.caption}
        </figcaption>
      )}
    </figure>
  );
}
