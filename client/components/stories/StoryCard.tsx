import type { Story } from "@/data/stories";
import ReactionButton from "@/components/stories/ReactionButton";

export default function StoryCard({ story }: { story: Story }) {
  return (
    <article className="flex min-w-0 flex-col rounded-lg border border-sand bg-paper p-4 sm:p-5">
      <blockquote className="font-body text-[17px] leading-[1.7] text-ink sm:text-lg">
        {story.text}
      </blockquote>
      <p className="mt-3 mb-3 flex flex-wrap items-baseline gap-x-2 font-ui text-xs leading-relaxed text-umber">
        <span className="font-semibold">{story.reader}</span>
        <span aria-hidden="true">·</span>
        <time>{story.date}</time>
      </p>
      <div className="mt-auto flex flex-wrap gap-2 border-t border-sand pt-3">
        <ReactionButton
          emoji="💛"
          label="I feel this too"
          initialCount={story.feelCount}
        />
        <ReactionButton
          emoji="🕊️"
          label="Sending care"
          initialCount={story.careCount}
        />
      </div>
    </article>
  );
}
