import { bookArtwork, chapters, type Chapter } from "@/data/chapters";
import { site } from "@/data/site";

export const BOOK_KEY = "journal-book:v1";
const INITIAL_READER_ID = "initial-reader";
const LEGACY_DRAFT_KEY = "journal-entry";
export const MAX_JOURNAL_LENGTH = 3000;

export const closing = {
  id: "closing",
  title: "Until next time",
  paragraphs: [site.openingNote.closing],
  prompt: "What would you like to carry with you from these pages?",
};

export type ChapterContent = Pick<
  Chapter,
  "title" | "paragraphs" | "artwork" | "caption" | "prompt"
>;
export type ChapterOverride = Partial<ChapterContent>;

export type Reader = {
  id: string;
  name: string;
  lastChapterId: string | null;
  overrides: Record<string, ChapterOverride>;
  notes: Record<string, string>;
  drafts: Record<string, string>;
};

export type BookState = { activeReaderId: string; readers: Reader[] };
type StorageReader = Pick<Storage, "getItem">;
type BookStorage = Pick<Storage, "getItem" | "setItem">;

export function makeReader(id: string, name: string): Reader {
  return {
    id,
    name,
    lastChapterId: null,
    overrides: {},
    notes: {},
    drafts: {},
  };
}

export function defaultBook(): BookState {
  const reader = makeReader(INITIAL_READER_ID, "Reader");
  return { activeReaderId: reader.id, readers: [reader] };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function isText(value: unknown): value is string {
  return typeof value === "string";
}

function isOverride(value: unknown): value is ChapterOverride {
  return (
    isRecord(value) &&
    Object.entries(value).every(([field, item]) => {
      switch (field) {
        case "artwork":
          return (
            item === null ||
            (isText(item) &&
              Object.prototype.hasOwnProperty.call(bookArtwork, item))
          );
        case "paragraphs":
          return Array.isArray(item) && item.every(isText);
        case "title":
        case "caption":
        case "prompt":
          return isText(item);
        default:
          return false;
      }
    })
  );
}

function isReader(value: unknown): value is Reader {
  return (
    isRecord(value) &&
    isText(value.id) &&
    isText(value.name) &&
    value.name.trim().length > 0 &&
    (value.lastChapterId === null || isText(value.lastChapterId)) &&
    isRecord(value.overrides) &&
    Object.values(value.overrides).every(isOverride) &&
    isRecord(value.notes) &&
    Object.values(value.notes).every(isText) &&
    isRecord(value.drafts) &&
    Object.values(value.drafts).every(isText)
  );
}

function isBookState(value: unknown): value is BookState {
  return (
    isRecord(value) &&
    isText(value.activeReaderId) &&
    Array.isArray(value.readers) &&
    value.readers.every(isReader) &&
    value.readers.some((reader) => reader.id === value.activeReaderId)
  );
}

export function readBook(storage: StorageReader): BookState {
  const saved = storage.getItem(BOOK_KEY);
  if (saved !== null) {
    const book: unknown = JSON.parse(saved);
    if (!isBookState(book)) throw new Error("Invalid saved book");
    return book;
  }

  const book = defaultBook();
  const drafts = book.readers[0].drafts;
  for (const { id } of chapters) {
    // The original Chapter II key and later chapter keys both stored JSON strings.
    const key =
      id === "chapter-2" ? LEGACY_DRAFT_KEY : `${LEGACY_DRAFT_KEY}:${id}`;
    const raw = storage.getItem(key);
    if (raw === null) continue;
    try {
      const text: unknown = JSON.parse(raw);
      if (isText(text)) drafts[id] = text.slice(0, MAX_JOURNAL_LENGTH);
    } catch {
      // A malformed legacy draft can be skipped without changing its source key.
    }
  }
  return book;
}

export function persistBook(
  storage: BookStorage,
  change: (current: BookState) => BookState,
): BookState {
  const current = readBook(storage);
  const next = change(current);
  if (next !== current) storage.setItem(BOOK_KEY, JSON.stringify(next));
  return next;
}

export function updateReader(
  book: BookState,
  readerId: string,
  change: (reader: Reader) => Reader,
): BookState {
  const index = book.readers.findIndex(({ id }) => id === readerId);
  if (index === -1) throw new Error("Reader no longer exists");
  const reader = book.readers[index];
  const next = change(reader);
  if (reader === next) return book;
  return {
    ...book,
    readers: book.readers.map((item, i) => (i === index ? next : item)),
  };
}

export function resolveChapter(original: Chapter, reader: Reader): Chapter {
  return { ...original, ...reader.overrides[original.id] };
}

export function chapterOverrides(
  original: Chapter,
  edited: ChapterContent,
): ChapterOverride {
  const overrides: ChapterOverride = {};
  if (edited.title !== original.title) overrides.title = edited.title;
  if (edited.prompt !== original.prompt) overrides.prompt = edited.prompt;
  if (edited.artwork !== original.artwork) overrides.artwork = edited.artwork;
  if (edited.caption !== original.caption) overrides.caption = edited.caption;
  if (
    edited.paragraphs.length !== original.paragraphs.length ||
    edited.paragraphs.some(
      (paragraph, index) => paragraph !== original.paragraphs[index],
    )
  ) {
    overrides.paragraphs = edited.paragraphs;
  }
  return overrides;
}

export function lastChapter(reader: Reader): string {
  return (
    chapters.find(({ id }) => id === reader.lastChapterId)?.id ?? chapters[0].id
  );
}

export function chapterNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export function spreadPath(chapterId: string): string {
  return `/book/spread/${chapterId}`;
}

export function bookJournalPath(reflectionId: string): string {
  return `/book/journal?chapter=${encodeURIComponent(reflectionId)}`;
}
