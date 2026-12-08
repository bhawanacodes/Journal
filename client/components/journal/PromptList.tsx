import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import type { JournalPrompt } from "@/data/prompts";

export default function PromptList({
  prompts,
  activeChapterId,
}: {
  prompts: JournalPrompt[];
  activeChapterId: string;
}) {
  return (
    <section aria-labelledby="prompt-list-heading" className="mt-8">
      <h2
        id="prompt-list-heading"
        className="mb-3 font-display text-2xl text-ink"
      >
        Reflection prompts
      </h2>
      <div className="space-y-2">
        {prompts.map((prompt) => (
          <details
            key={prompt.id}
            className="group rounded-lg border border-sand bg-paper"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 py-3 hover:bg-linen focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden">
              <span className="min-w-0">
                <span className="block font-ui text-xs text-umber">
                  {prompt.chapter}
                  {prompt.sampleCount !== undefined &&
                    ` · ${prompt.sampleCount} reflections (sample count)`}
                </span>
                <span className="mt-0.5 block font-display text-base leading-snug text-ink sm:text-lg">
                  {prompt.title}
                </span>
              </span>
              <ChevronDown
                aria-hidden="true"
                className="size-5 shrink-0 text-umber group-open:rotate-180"
              />
            </summary>
            <div className="border-t border-sand px-4 pt-3 pb-2">
              <p className="pb-2 font-body text-base leading-relaxed text-ink">
                {prompt.guidance}
              </p>
              {prompt.id !== activeChapterId && (
                <Link
                  to={{
                    search: `?chapter=${prompt.id}`,
                    hash: "#journal-entry",
                  }}
                  className="book-text-link inline-flex min-h-11 items-center gap-1.5 font-ui text-sm"
                >
                  Write to this prompt
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
