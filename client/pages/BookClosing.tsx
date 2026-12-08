import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { bookJournalPath, closing } from "@/features/book/edition";

export default function BookClosing() {
  return (
    <article className="book-page">
      <p className="book-kicker font-ui">Closing</p>
      <h1 className="book-heading mt-3 font-display">{closing.title}</h1>
      <div className="book-prose mt-7 space-y-5 font-body">
        {closing.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <section
        aria-labelledby="closing-reflection"
        className="mt-10 border-t border-sand pt-6 sm:mt-14"
      >
        <h2
          id="closing-reflection"
          className="font-display text-2xl leading-snug italic text-ink"
        >
          {closing.prompt}
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            className="book-button book-button-primary"
            to={bookJournalPath(closing.id)}
          >
            Write in journal{" "}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link className="book-button book-button-secondary" to="/book">
            Return to contents
          </Link>
        </div>
      </section>
    </article>
  );
}
