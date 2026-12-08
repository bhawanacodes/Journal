import { useRef, useState, type FormEvent, type MouseEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useBook } from "@/features/book/BookProvider";
import { makeReader, updateReader, type Reader } from "@/features/book/edition";

type ReaderForm = { readerId: string | null; name: string };

export default function BookReaders() {
  const { book, reader, commit } = useBook();
  const navigate = useNavigate();
  const [form, setForm] = useState<ReaderForm | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const opener = useRef<HTMLButtonElement>(null);
  const addButton = useRef<HTMLButtonElement>(null);
  const readers = [
    reader,
    ...book.readers.filter(({ id }) => id !== reader.id),
  ];

  function showForm(event: MouseEvent<HTMLButtonElement>, selected?: Reader) {
    opener.current = event.currentTarget;
    setError("");
    setMessage("");
    setForm({ readerId: selected?.id ?? null, name: selected?.name ?? "" });
  }

  function saveReader(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form) return;
    const name = form.name.trim();
    if (!name) {
      setError("Enter a display name.");
      return;
    }
    const { readerId } = form;
    const id =
      readerId ??
      Array.from(crypto.getRandomValues(new Uint32Array(4)), (part) =>
        part.toString(16).padStart(8, "0"),
      ).join("");
    const saved = commit((current) =>
      readerId
        ? updateReader(current, id, (profile) => ({ ...profile, name }))
        : { ...current, readers: [...current.readers, makeReader(id, name)] },
    );
    if (saved) {
      setForm(null);
      setMessage(readerId ? "Reader renamed." : "Reader added.");
    } else {
      setError("The reader could not be saved. Try again.");
    }
  }

  function openBook(selected: Reader) {
    const switched = commit((current) => {
      if (!current.readers.some(({ id }) => id === selected.id)) {
        throw new Error("Reader no longer exists");
      }
      return current.activeReaderId === selected.id
        ? current
        : { ...current, activeReaderId: selected.id };
    });
    if (switched) navigate("/book/spread");
    else setMessage("The reader could not be opened.");
  }

  function removeReader(selected: Reader) {
    if (
      !window.confirm(
        `Remove “${selected.name}”? This removes their reading place, chapter edits, chapter notes, and journal drafts from the book on this device.`,
      )
    )
      return;
    const removed = commit((current) => {
      const remaining = current.readers.filter(({ id }) => id !== selected.id);
      if (!remaining.length) throw new Error("At least one reader is required");
      return {
        readers: remaining,
        activeReaderId:
          current.activeReaderId === selected.id
            ? remaining[0].id
            : current.activeReaderId,
      };
    });
    setMessage(
      removed ? "Reader removed." : "The reader could not be removed.",
    );
    if (removed) addButton.current?.focus();
  }

  return (
    <section className="book-page">
      <h1 className="book-heading font-display">Readers on this device</h1>
      <p className="mt-3 max-w-[62ch] font-body text-base leading-relaxed text-umber">
        Reader profiles give people sharing this browser their own reading
        place, edition, and journal. Anyone using this browser can switch
        profiles.
      </p>
      <button
        ref={addButton}
        type="button"
        className="book-button book-button-primary mt-5"
        onClick={showForm}
      >
        <Plus className="size-4" aria-hidden="true" /> Add reader
      </button>
      <ul className="mt-6 divide-y divide-sand border-y border-sand">
        {readers.map((profile) => (
          <li
            key={profile.id}
            className="flex flex-wrap items-center justify-between gap-3 py-4 sm:gap-5"
          >
            <div className="flex min-w-0 flex-1 basis-48 items-center gap-3">
              <span
                aria-hidden="true"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-sand bg-linen font-display text-lg text-oxblood"
              >
                {Array.from(profile.name)[0].toLocaleUpperCase()}
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-xl leading-tight">
                  {profile.name}
                </h2>
                {profile.id === reader.id && (
                  <p className="mt-0.5 font-ui text-xs font-semibold text-oxblood">
                    Reading now
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 font-ui text-sm">
              <button
                type="button"
                className="book-button book-button-secondary"
                onClick={() => openBook(profile)}
                aria-label={`Open book for ${profile.name}`}
              >
                Open book
              </button>
              <button
                type="button"
                className="min-h-11 rounded-sm px-2 text-umber hover:text-oxblood"
                onClick={(event) => showForm(event, profile)}
                aria-label={`Rename ${profile.name}`}
              >
                Rename
              </button>
              <button
                type="button"
                className="min-h-11 rounded-sm px-2 text-umber hover:enabled:text-oxblood disabled:opacity-50"
                disabled={readers.length === 1}
                aria-label={`Remove ${profile.name}`}
                aria-describedby={
                  readers.length === 1 ? "reader-minimum" : undefined
                }
                onClick={() => removeReader(profile)}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      {readers.length === 1 && (
        <p id="reader-minimum" className="mt-3 font-ui text-xs text-umber">
          Keep at least one reader on this device.
        </p>
      )}
      <p className="mt-3 font-ui text-sm text-umber" role="status">
        {message}
      </p>

      <Dialog.Root
        open={!!form}
        onOpenChange={(open) => {
          if (!open) setForm(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/45" />
          <Dialog.Content
            className="book-dialog"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              (opener.current?.isConnected
                ? opener.current
                : addButton.current
              )?.focus();
            }}
          >
            <Dialog.Title className="font-display text-2xl">
              {form?.readerId ? "Rename reader" : "Add reader"}
            </Dialog.Title>
            <Dialog.Description className="mt-2 font-body text-sm leading-relaxed text-umber">
              This name appears alongside the reader’s local edition.
            </Dialog.Description>
            {form && (
              <form className="mt-4" onSubmit={saveReader}>
                <label className="book-field">
                  <span>Display name</span>
                  <input
                    className="book-input"
                    value={form.name}
                    required
                    maxLength={48}
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                  />
                </label>
                {error && (
                  <p className="mt-2 font-ui text-sm text-oxblood" role="alert">
                    {error}
                  </p>
                )}
                <div className="mt-5 flex flex-wrap justify-end gap-2">
                  <Dialog.Close
                    type="button"
                    className="book-button book-button-secondary"
                  >
                    Cancel
                  </Dialog.Close>
                  <button
                    type="submit"
                    className="book-button book-button-primary"
                  >
                    Save reader
                  </button>
                </div>
              </form>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
