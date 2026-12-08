import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

const MAX_STORY_LENGTH = 1000;

export default function StoryComposer() {
  const [draft, setDraft] = useState("");
  const [preview, setPreview] = useState("");
  const trimmedDraft = draft.trim();

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/45" />
      <Dialog.Content className="fixed top-1/2 left-1/2 z-[71] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-sand bg-linen p-5 text-ink shadow-xl sm:p-7">
        <Dialog.Close
          aria-label="Close story preview"
          className="absolute top-2 right-2 flex size-11 items-center justify-center rounded-md text-umber hover:bg-parchment hover:text-oxblood"
        >
          <X aria-hidden="true" className="size-5" />
        </Dialog.Close>
        <Dialog.Title className="pr-10 font-display text-2xl leading-snug">
          Share a few words
        </Dialog.Title>
        <Dialog.Description className="mt-2 font-body text-base leading-relaxed text-umber">
          Your story will appear here as a preview. It is not sent or saved.
        </Dialog.Description>
        <label
          htmlFor="story-text"
          className="mt-5 mb-2 block font-ui text-sm font-semibold"
        >
          Your words
        </label>
        <textarea
          id="story-text"
          rows={4}
          maxLength={MAX_STORY_LENGTH}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="What would you like someone else to know?"
          className="block w-full resize-y rounded-md border border-sand bg-paper p-3 font-body text-base leading-relaxed placeholder:text-umber"
        />
        <p className="mt-2 text-right font-ui text-xs text-umber">
          {draft.length}/{MAX_STORY_LENGTH} characters
        </p>
        <div aria-live="polite">
          {preview && (
            <p className="mt-3 rounded-md border border-sand bg-paper p-3 font-body text-base leading-relaxed whitespace-pre-wrap">
              {preview}
            </p>
          )}
        </div>
        <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-sand pt-4">
          <Dialog.Close className="book-button book-button-secondary">
            Close
          </Dialog.Close>
          <button
            type="button"
            onClick={() => setPreview(trimmedDraft)}
            disabled={!trimmedDraft}
            className="book-button book-button-primary disabled:opacity-50"
          >
            Preview story
          </button>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
