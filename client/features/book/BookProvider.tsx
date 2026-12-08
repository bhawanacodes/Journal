import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  BOOK_KEY,
  defaultBook,
  persistBook,
  readBook,
  type BookState,
} from "./edition";

type ChangeBook = (book: BookState) => BookState;

const BookContext = createContext<{
  book: BookState;
  storageError: boolean;
  commit: (change: ChangeBook) => boolean;
} | null>(null);

function loadBook() {
  try {
    return { book: readBook(window.localStorage), storageError: false };
  } catch {
    return { book: defaultBook(), storageError: true };
  }
}

export function BookProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(loadBook);
  const commit = useCallback((change: ChangeBook) => {
    try {
      const book = persistBook(window.localStorage, change);
      setState({ book, storageError: false });
      return true;
    } catch {
      setState((current) => ({ ...current, storageError: true }));
      return false;
    }
  }, []);

  useEffect(() => {
    const refresh = (event: StorageEvent) => {
      if (event.key !== BOOK_KEY && event.key !== null) return;
      try {
        const book = readBook(window.localStorage);
        setState({ book, storageError: false });
      } catch {
        setState((current) => ({ ...current, storageError: true }));
      }
    };
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);

  return (
    <BookContext.Provider value={{ ...state, commit }}>
      {children}
    </BookContext.Provider>
  );
}

export function useBook() {
  const context = useContext(BookContext);
  if (!context) throw new Error("BookProvider is missing");
  const reader = context.book.readers.find(
    ({ id }) => id === context.book.activeReaderId,
  )!;
  return { ...context, reader };
}
