import type { Story } from "@/data/stories";
import ReactionButton from "@/components/stories/ReactionButton";

export default function StoryCard({ story }: { story: Story }) {
  return (
    <article className="flex min-h-[300px] flex-col justify-between rounded-[8px] border border-[rgb(var(--c-dcc1b9)/0.4)] bg-linen p-8">
      <div>
        <div className="mb-5 flex items-center justify-between">
          <span className="font-ui text-[11px] font-semibold text-[rgb(var(--c-1c1c17))]">
            {story.reader}
          </span>
          <time className="font-ui text-[11px] font-semibold text-[rgb(var(--c-785744))]">
            {story.date}
          </time>
        </div>
        <blockquote className="mb-6 font-body text-[17px] leading-[30px] text-[rgb(var(--c-1c1c17))]">
          {story.text}
        </blockquote>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-[rgb(var(--c-dcc1b9)/0.3)] pt-4">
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
