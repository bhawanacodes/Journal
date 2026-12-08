import { useRef, useState } from "react";
import { ChevronDown, UserRound } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useBook } from "./BookProvider";
import { bookJournalPath, lastChapter } from "./edition";

export default function BookLayout() {
  const { pathname } = useLocation();
  const { reader, storageError } = useBook();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const sections = [
    {
      label: "Contents",
      to: "/book",
      active: pathname === "/book" || pathname === "/book/",
    },
    {
      label: "Spread",
      to: "/book/spread",
      active: /^\/(?:book\/spread|read)(?:\/|$)/.test(pathname),
    },
    {
      label: "Closing",
      to: "/book/closing",
      active: pathname.startsWith("/book/closing"),
    },
    {
      label: "Journal",
      to: bookJournalPath(lastChapter(reader)),
      active: pathname.startsWith("/book/journal"),
    },
    {
      label: "Editor",
      to: "/book/editor",
      active: pathname.startsWith("/book/editor"),
    },
    {
      label: "Print",
      to: "/book/print",
      active: pathname.startsWith("/book/print"),
    },
    {
      label: "Readers",
      to: "/book/readers",
      active: pathname.startsWith("/book/readers"),
    },
  ];
  const currentSection =
    sections.find(({ active }) => active)?.label ?? "Contents";
  const showReader = ["Spread", "Editor", "Print"].includes(currentSection);

  return (
    <>
      <div className="book-section-bar print-screen-only border-b border-sand">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-5 px-5 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:px-8">
          <nav
            aria-label="Book sections"
            className="min-w-0 flex-1 font-ui text-sm md:col-start-2"
            onKeyDown={(event) => {
              if (event.key === "Escape" && menuOpen) {
                setMenuOpen(false);
                menuButton.current?.focus();
              }
            }}
          >
            <button
              ref={menuButton}
              type="button"
              aria-controls="book-section-links"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="flex min-h-11 items-center gap-2 rounded-sm text-left md:hidden"
            >
              <span>
                Book sections{" "}
                <span className="font-semibold text-oxblood">
                  · {currentSection}
                </span>
              </span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-4 shrink-0 text-umber",
                  menuOpen && "rotate-180",
                )}
              />
            </button>
            <ul
              id="book-section-links"
              className={cn(
                "items-start gap-y-1 pb-3 md:flex md:flex-row md:items-center md:gap-x-5 md:pb-0 lg:gap-x-7",
                menuOpen ? "flex flex-col" : "hidden",
              )}
            >
              {sections.map(({ label, to, active }) => (
                <li key={label}>
                  <Link
                    to={to}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "book-section-link inline-flex min-h-11 items-center rounded-sm font-medium hover:text-oxblood",
                      active ? "text-oxblood" : "text-ink",
                    )}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {showReader && (
            <Link
              to="/book/readers"
              className="inline-flex min-h-11 max-w-[42%] items-center gap-1.5 self-start rounded-sm font-ui text-xs text-umber hover:text-oxblood md:col-start-3 md:w-max md:max-w-full md:justify-self-end"
            >
              <UserRound className="size-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0 md:truncate">Reader: {reader.name}</span>
            </Link>
          )}
        </div>
      </div>
      {storageError && (
        <p
          role="status"
          className="print-screen-only mx-auto max-w-[850px] px-5 pt-3 font-ui text-sm text-oxblood"
        >
          Book storage could not be updated. Check that this browser allows
          local storage and try again.
        </p>
      )}
      <Outlet />
    </>
  );
}
