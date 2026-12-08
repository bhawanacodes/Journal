import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { site } from "@/data/site";
import { stories } from "@/data/stories";

const featuredStory = stories[0];

export default function Index() {
  return (
    <div className="home-page flex flex-1 justify-center px-5 sm:px-8">
      <div className="home-content w-full">
        <section className="home-hero" aria-labelledby="home-title">
          <div className="min-w-0">
            <h1 id="home-title" className="home-title font-display text-ink">
              {site.title}
            </h1>
            <p className="mt-3 font-display text-xl leading-snug italic text-ink sm:text-2xl">
              {site.subtitle}
            </p>
            <p className="mt-5 max-w-[42ch] font-body text-base leading-relaxed text-umber sm:text-lg">
              Read a page, write a little, or simply take a quiet moment. There
              is no right pace and nothing to finish.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-8">
              <Link to="/book" className="book-button book-button-primary">
                Start reading
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link to="/journal" className="book-button book-button-secondary">
                Open your journal
              </Link>
            </div>
          </div>

          <figure className="min-w-0">
            <img
              src="/images/cover-illustration-clean.png"
              alt="A woman sitting quietly beside a sunlit window"
              width="346"
              height="226"
              className="home-image h-auto w-full rounded-lg"
            />
            <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 font-body text-sm leading-6 text-umber">
              <span>{site.openingNote.imageCaption}</span>
              <Link
                to="/her-story"
                className="book-text-link inline-flex min-h-11 items-center"
              >
                Read the opening note
              </Link>
            </figcaption>
          </figure>
        </section>

        <section
          aria-labelledby="story-preview-title"
          className="mt-8 grid items-center gap-x-10 gap-y-2 border-t border-sand pt-6 sm:mt-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:pt-8"
        >
          <div>
            <h2
              id="story-preview-title"
              className="font-display text-2xl text-ink"
            >
              Stories from quiet days
            </h2>
            <blockquote className="mt-3 max-w-[66ch] font-body text-base leading-relaxed text-ink sm:text-lg">
              {featuredStory.text}
            </blockquote>
            <p className="mt-2 font-ui text-sm text-umber">
              {featuredStory.reader}
            </p>
          </div>
          <Link
            to="/stories"
            className="book-text-link inline-flex min-h-11 items-center gap-2 justify-self-start font-ui text-sm font-semibold"
          >
            Browse stories
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
