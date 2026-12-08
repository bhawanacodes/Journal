import { useState, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import ChapterBody from "@/components/chapter/ChapterBody";
import ChapterFigure from "@/components/chapter/ChapterFigure";
import { bookArtwork, type ArtworkId, type Chapter } from "@/data/chapters";
import { cn } from "@/lib/utils";
import { useBook } from "./BookProvider";
import {
  chapterOverrides,
  resolveChapter,
  updateReader,
  type ChapterContent,
} from "./edition";

type ChapterFields = Omit<ChapterContent, "paragraphs"> & {
  body: string;
  note: string;
};
type SaveState =
  "idle" | "saving" | "saved" | "failed" | "restored" | "invalid";

const messages: Record<SaveState, string> = {
  idle: "",
  saving: "Saving…",
  saved: "Saved in this browser.",
  failed: "Changes could not be saved. Your edits are still in this form.",
  restored: "Original chapter restored.",
  invalid: "Enter a title and a reflection prompt.",
};

function chapterFields(chapter: Chapter, note: string): ChapterFields {
  return {
    title: chapter.title,
    body: chapter.paragraphs.join("\n\n"),
    artwork: chapter.artwork,
    caption: chapter.caption,
    prompt: chapter.prompt,
    note,
  };
}

function fieldsToContent(fields: ChapterFields): ChapterContent {
  return {
    title: fields.title.trim(),
    paragraphs: fields.body
      .split(/\r?\n[^\S\r\n]*\r?\n/)
      .map((part) => part.trim())
      .filter(Boolean),
    artwork: fields.artwork,
    caption: fields.caption.trim(),
    prompt: fields.prompt.trim(),
  };
}

export default function ChapterEditForm({ original }: { original: Chapter }) {
  const { reader, commit } = useBook();
  const [fields, setFields] = useState(() =>
    chapterFields(
      resolveChapter(original, reader),
      reader.notes[original.id] ?? "",
    ),
  );
  const [status, setStatus] = useState<SaveState>("idle");
  const [previewOpen, setPreviewOpen] = useState(false);
  const isSaving = status === "saving";
  const content = fieldsToContent(fields);
  const preview = { ...original, ...content };

  function updateField<K extends keyof ChapterFields>(
    field: K,
    value: ChapterFields[K],
  ) {
    setFields((current) => ({ ...current, [field]: value }));
    setStatus("idle");
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!content.title || !content.prompt) {
      setStatus("invalid");
      return;
    }
    setStatus("saving");
    window.setTimeout(() => {
      const saved = commit((book) =>
        updateReader(book, reader.id, (current) => {
          const overrides = { ...current.overrides };
          const changed = chapterOverrides(original, content);
          if (Object.keys(changed).length) overrides[original.id] = changed;
          else delete overrides[original.id];
          return {
            ...current,
            overrides,
            notes: { ...current.notes, [original.id]: fields.note },
          };
        }),
      );
      setStatus(saved ? "saved" : "failed");
    }, 0);
  }

  function restore() {
    if (
      !window.confirm(
        "Restore the original title, body, illustration, caption, and reflection prompt? Your personal chapter note and journal drafts will be kept.",
      )
    )
      return;
    const restored = commit((book) =>
      updateReader(book, reader.id, (current) => {
        const overrides = { ...current.overrides };
        delete overrides[original.id];
        return { ...current, overrides };
      }),
    );
    if (restored) setFields((current) => chapterFields(original, current.note));
    setStatus(restored ? "restored" : "failed");
  }

  return (
    <div className="mt-5">
      <button
        className="book-button book-button-secondary mb-4 lg:hidden"
        type="button"
        aria-expanded={previewOpen}
        aria-controls="chapter-edit-preview"
        onClick={() => setPreviewOpen((open) => !open)}
      >
        {previewOpen ? "Hide preview" : "Show preview"}
        <ChevronDown
          className={cn("size-4", previewOpen && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-8">
        <form
          className="order-2 min-w-0 lg:order-1"
          onSubmit={save}
          aria-busy={isSaving}
        >
          <fieldset disabled={isSaving} className="min-w-0 space-y-4">
            <label className="book-field">
              <span>Title</span>
              <input
                className="book-input"
                required
                value={fields.title}
                onChange={(event) => updateField("title", event.target.value)}
              />
            </label>
            <label className="book-field">
              <span>Body paragraphs</span>
              <span className="font-normal text-umber">
                Leave a blank line between paragraphs.
              </span>
              <textarea
                className="book-input resize-y font-body"
                rows={8}
                value={fields.body}
                onChange={(event) => updateField("body", event.target.value)}
              />
            </label>
            <label className="book-field">
              <span>Illustration</span>
              <select
                className="book-input"
                value={fields.artwork ?? ""}
                onChange={(event) =>
                  updateField(
                    "artwork",
                    (event.target.value || null) as ArtworkId | null,
                  )
                }
              >
                <option value="">No illustration</option>
                {Object.entries(bookArtwork).map(([id, artwork]) => (
                  <option key={id} value={id}>
                    {artwork.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="book-field">
              <span>Caption</span>
              <input
                className="book-input"
                value={fields.caption}
                onChange={(event) => updateField("caption", event.target.value)}
              />
            </label>
            <label className="book-field">
              <span>Reflection prompt</span>
              <textarea
                className="book-input resize-y"
                required
                rows={2}
                value={fields.prompt}
                onChange={(event) => updateField("prompt", event.target.value)}
              />
            </label>
            <label className="book-field">
              <span>
                Personal chapter note{" "}
                <span className="font-normal text-umber">(optional)</span>
              </span>
              <textarea
                className="book-input resize-y font-body"
                rows={3}
                value={fields.note}
                onChange={(event) => updateField("note", event.target.value)}
              />
            </label>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                className="book-button book-button-primary disabled:opacity-60"
                type="submit"
              >
                {isSaving ? "Saving…" : "Save changes"}
              </button>
              <button
                className="book-button book-button-secondary disabled:opacity-50"
                type="button"
                disabled={!reader.overrides[original.id]}
                onClick={restore}
              >
                Restore original chapter
              </button>
            </div>
          </fieldset>
          <p className="mt-2 min-h-5 font-ui text-sm text-umber" role="status">
            {messages[status]}
          </p>
        </form>
        <aside
          id="chapter-edit-preview"
          aria-label="Chapter preview"
          className={cn(
            "order-1 min-w-0 border border-sand bg-paper p-4 lg:order-2 lg:block lg:p-5",
            !previewOpen && "hidden",
          )}
        >
          <p className="book-kicker font-ui">Preview</p>
          <h3 className="mt-2 font-display text-2xl leading-snug">
            {preview.title || original.title}
          </h3>
          <div className="my-4">
            <ChapterBody chapter={preview} />
          </div>
          <ChapterFigure chapter={preview} />
          <p className="mt-4 border-t border-sand pt-3 font-display text-lg italic">
            {preview.prompt}
          </p>
          {fields.note.trim() && (
            <p className="mt-4 border-t border-sand pt-3 text-sm whitespace-pre-wrap">
              <span className="mb-1 block font-ui text-xs font-semibold text-umber">
                Personal chapter note
              </span>
              {fields.note}
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
