import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { PenLine } from "lucide-react";
import { stories } from "@/data/stories";
import StoryCard from "@/components/stories/StoryCard";
import StoryComposer from "@/components/stories/StoryComposer";

export default function Stories() {
  const [isComposerOpen, setIsComposerOpen] = useState(false);

  return (
    <section className="flex flex-1 justify-center px-5 pb-12 pt-8 sm:px-8 sm:pt-12">
      <Dialog.Root open={isComposerOpen} onOpenChange={setIsComposerOpen}>
        <div className="w-full max-w-5xl">
          <header className="mb-6 flex flex-col items-start gap-4 md:mb-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="font-display text-[clamp(2rem,5vw,3rem)] leading-[1.15] text-balance text-ink">
                Stories from quiet days
              </h1>
              <p className="mt-3 max-w-[50ch] font-body text-base leading-relaxed text-umber">
                Sample stories about grief, care, and raising children through
                difficult days.
              </p>
            </div>
            <Dialog.Trigger className="book-button book-button-primary shrink-0">
              <PenLine aria-hidden="true" className="size-4" />
              Share your story
            </Dialog.Trigger>
          </header>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            {stories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </div>
        {isComposerOpen && <StoryComposer />}
      </Dialog.Root>
    </section>
  );
}
