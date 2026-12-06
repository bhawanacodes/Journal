import { useState } from "react";
import { PenLine } from "lucide-react";
import { stories } from "@/data/stories";
import StoryCard from "@/components/stories/StoryCard";
import StoryComposer from "@/components/stories/StoryComposer";

export default function Stories() {
  const [isComposerOpen, setIsComposerOpen] = useState(false);

  return (
    <section className="flex flex-1 justify-center px-4 py-10 sm:px-6 lg:px-12 lg:py-16">
      <div className="w-full max-w-7xl">
        <header className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <h1 className="mb-3 font-display text-[28px] font-normal leading-[38px] tracking-tight text-[rgb(var(--c-1c1c17))] md:text-[40px] md:leading-[52px]">
            Stories from quiet days
          </h1>
          <p className="mx-auto max-w-xl font-body text-[17px] leading-[30px] text-[rgb(var(--c-785744))]">
            Sample stories about grief, care, and raising children through
            difficult days.
          </p>
        </header>
        <div className="mx-auto mb-14 max-w-4xl text-center">
          <button
            type="button"
            onClick={() => setIsComposerOpen(true)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-[4px] bg-[rgb(var(--c-a0472b))] px-6 py-3 font-ui text-[13px] font-medium text-white transition-colors hover:bg-[rgb(var(--c-813016))]"
          >
            <PenLine aria-hidden="true" className="h-[18px] w-[18px]" />
            <span>Share your story</span>
          </button>
        </div>
        <div className="mx-auto mb-20 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </div>
      {isComposerOpen && (
        <StoryComposer onClose={() => setIsComposerOpen(false)} />
      )}
    </section>
  );
}
