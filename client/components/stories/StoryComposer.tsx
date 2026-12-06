import { useState } from "react";
import { X } from "lucide-react";

const MAX_STORY_LENGTH = 1000;

export default function StoryComposer({ onClose }: { onClose: () => void }) {
  const [draft, setDraft] = useState("");
  const [preview, setPreview] = useState("");
  const trimmedDraft = draft.trim();

  function previewStory() {
    setPreview(trimmedDraft);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[rgb(var(--c-31302b)/0.4)] p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl rounded-[8px] border border-[rgb(var(--c-dcc1b9)/0.5)] bg-linen p-6 shadow-xl sm:p-8">
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute right-5 top-5 p-1 text-[rgb(var(--c-785744))] transition-colors hover:text-[rgb(var(--c-813016))]"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
        <div className="mb-6">
          <span className="font-ui text-[11px] font-semibold uppercase leading-4 tracking-[0.08em] text-[rgb(var(--c-813016))]">
            Sample preview
          </span>
          <h2 className="mt-1 font-display text-[22px] font-medium leading-8 tracking-[0.01em] text-[rgb(var(--c-1c1c17))]">
            Share a few words
          </h2>
          <p className="mt-1 font-body text-[15px] leading-6 text-[rgb(var(--c-785744))]">
            Your story will appear here as a preview. It is not sent or saved.
          </p>
        </div>
        <label
          htmlFor="story-text"
          className="mb-2 block font-ui text-[11px] font-semibold uppercase leading-4 tracking-[0.05em] text-[rgb(var(--c-785744))]"
        >
          Your words
        </label>
        <textarea
          id="story-text"
          rows={4}
          maxLength={MAX_STORY_LENGTH}
          value={draft}
          onChange={(event) =>
            setDraft(event.target.value.slice(0, MAX_STORY_LENGTH))
          }
          placeholder="What would you like someone else to know?"
          className="w-full resize-none rounded-[4px] border border-[rgb(var(--c-dcc1b9)/0.6)] bg-vellum p-4 font-body text-[17px] leading-[30px] text-[rgb(var(--c-1c1c17))] placeholder:text-[rgb(var(--c-89726c))] focus:border-[rgb(var(--c-a0472b))] focus:outline-none"
        />
        <p className="mt-1 text-right font-ui text-[11px] text-[rgb(var(--c-785744))]">
          {draft.length}/{MAX_STORY_LENGTH} characters
        </p>
        {preview && (
          <p
            className="mt-4 rounded border border-[rgb(var(--c-dcc1b9)/0.4)] bg-vellum p-4 font-body text-[17px] leading-[30px] text-[rgb(var(--c-1c1c17))]"
            aria-live="polite"
          >
            {preview}
          </p>
        )}
        <div className="mt-6 flex flex-col items-center justify-end gap-3 border-t border-[rgb(var(--c-dcc1b9)/0.3)] pt-4 sm:flex-row">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-[4px] border border-[rgb(var(--c-dcc1b9))] px-5 py-2.5 font-ui text-[13px] text-[rgb(var(--c-785744))] sm:w-auto"
          >
            Close
          </button>
          <button
            type="button"
            onClick={previewStory}
            disabled={!trimmedDraft}
            className="w-full rounded-[4px] bg-[rgb(var(--c-a0472b))] px-6 py-2.5 font-ui text-[13px] text-white disabled:opacity-50 sm:w-auto"
          >
            Preview story
          </button>
        </div>
      </div>
    </div>
  );
}
