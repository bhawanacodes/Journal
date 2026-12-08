import { describe, expect, it } from "vitest";
import { chapters } from "@/data/chapters";
import {
  BOOK_KEY,
  closing,
  makeReader,
  persistBook,
  readBook,
  resolveChapter,
  updateReader,
} from "./edition";

function memoryStorage(entries: Record<string, string> = {}) {
  const values = new Map(Object.entries(entries));
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
  };
}

describe("local book editions", () => {
  it("imports both legacy draft formats for the initial reader and keeps later readers empty", () => {
    const storage = memoryStorage({
      "journal-entry": JSON.stringify("Chapter II legacy draft"),
      "journal-entry:chapter-3": JSON.stringify("Chapter III legacy draft"),
    });
    const initial = readBook(storage).readers[0];
    expect(initial.drafts).toEqual({
      "chapter-2": "Chapter II legacy draft",
      "chapter-3": "Chapter III legacy draft",
    });
    expect(storage.getItem(BOOK_KEY)).toBeNull();
    persistBook(storage, (book) => ({
      ...book,
      readers: [...book.readers, makeReader("other-reader", "Another Reader")],
    }));
    storage.setItem("journal-entry", JSON.stringify("Old key changed later"));
    const reloaded = readBook(storage);
    expect(reloaded.readers[0].drafts).toEqual(initial.drafts);
    expect(reloaded.readers[1].drafts).toEqual({});
  });

  it("keeps the legacy keys and saved edition recoverable after a failed write", () => {
    const storage = memoryStorage({
      "journal-entry": JSON.stringify("existing draft"),
    });
    const failingStorage = {
      ...storage,
      setItem: () => {
        throw new Error("Storage quota exceeded");
      },
    };
    expect(() =>
      persistBook(failingStorage, (book) =>
        updateReader(book, book.activeReaderId, (reader) => ({
          ...reader,
          drafts: { "chapter-2": "unsaved edit" },
        })),
      ),
    ).toThrow("Storage quota exceeded");
    expect(readBook(storage).readers[0].drafts["chapter-2"]).toBe(
      "existing draft",
    );
    expect(storage.getItem(BOOK_KEY)).toBeNull();
  });

  it("resolves reader edits without changing chapter identity, published data, or separate drafts", () => {
    const original = chapters[3];
    const first = makeReader("first", "First");
    const second = makeReader("second", "Second");
    first.overrides[original.id] = {
      title: "My last chapter",
      prompt: "My last prompt",
      paragraphs: [],
      artwork: null,
      caption: "",
    };
    first.drafts[original.id] = "last chapter draft";
    first.drafts[closing.id] = "closing draft";
    first.notes[original.id] = "personal note";
    expect(resolveChapter(original, first)).toMatchObject({
      id: original.id,
      title: "My last chapter",
      prompt: "My last prompt",
    });
    expect(resolveChapter(original, second)).toEqual(original);
    expect(first.drafts[original.id]).toBe("last chapter draft");
    expect(first.drafts[closing.id]).toBe("closing draft");
    expect(second.notes).toEqual({});
  });
});
