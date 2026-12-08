import { site } from "@/data/site";
import { useEffect, useLayoutEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { BookOpen, HelpCircle, Library, PenLine } from "lucide-react";
import { cn } from "@/lib/utils";

const NIGHT_MODE_KEY = "night-mode";
const navItems = [
  { label: "Book", to: "/book" },
  { label: "Stories", to: "/stories" },
  { label: "Journal", to: "/journal" },
  { label: "Help", to: "/help" },
];
const mobileNavItems = [
  { label: "Book", to: "/book", icon: BookOpen },
  { label: "Stories", to: "/stories", icon: Library },
  { label: "Journal", to: "/journal", icon: PenLine },
  { label: "Help", to: "/help", icon: HelpCircle },
];
function isRouteActive(pathname: string, to: string) {
  return to === "/book"
    ? /^\/(?:book|read)(?:\/|$)/.test(pathname)
    : pathname === to;
}
function readNightMode() {
  try {
    return window.localStorage.getItem(NIGHT_MODE_KEY) === "true";
  } catch {
    return false;
  }
}
function saveNightMode(enabled: boolean) {
  try {
    window.localStorage.setItem(NIGHT_MODE_KEY, String(enabled));
  } catch {
    /* Storage can be unavailable in private browsing. */
  }
}

function SiteHeader({
  nightEnabled,
  onToggleNight,
}: {
  nightEnabled: boolean;
  onToggleNight: () => void;
}) {
  const { pathname } = useLocation();
  return (
    <header className="print-screen-only flex min-h-16 items-center justify-between gap-4 border-b border-sand bg-vellum px-5 py-2 md:px-8 lg:px-12">
      <Link
        to="/"
        className="flex items-center gap-2 font-display text-[22px] font-medium italic leading-8 tracking-[-0.55px] text-oxblood focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
      >
        <img
          src="/images/logo-quill.svg"
          alt=""
          className="h-[16.43px] w-[13.72px] dark:brightness-200"
        />
        Paperback
      </Link>
      <nav
        aria-label="Main navigation"
        className="hidden items-center gap-7 md:flex"
      >
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            aria-current={isRouteActive(pathname, item.to) ? "page" : undefined}
            className={cn(
              "home-nav-link inline-flex min-h-11 items-center rounded-sm font-ui text-sm font-medium transition-colors hover:text-oxblood",
              isRouteActive(pathname, item.to) ? "text-oxblood" : "text-ink",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center">
        <button
          type="button"
          aria-label="Night mode"
          aria-pressed={nightEnabled}
          onClick={onToggleNight}
          className="flex size-11 items-center justify-center rounded-full hover:bg-parchment aria-pressed:bg-parchment md:ml-3"
        >
          <img
            src="/images/icon-moon.svg"
            alt=""
            className="h-[15.68px] w-[15.68px] dark:brightness-200"
          />
        </button>
      </div>
    </header>
  );
}
function SiteFooter() {
  return (
    <footer className="print-screen-only flex min-h-[89px] items-center justify-center border-t border-[rgb(var(--c-dcc1b9)/0.3)] bg-linen px-6 py-6 text-center md:h-[89px] md:py-0">
      <p className="footer-content font-ui text-sm leading-6 text-umber">
        {site.footer}
        <span className="footer-links">
          <Link to="/stories" className="hover:underline">
            Stories
          </Link>
          <Link to="/journal" className="hover:underline">
            Journal
          </Link>
          <Link to="/help" className="hover:underline">
            Help
          </Link>
        </span>
      </p>
    </footer>
  );
}
function MobileBottomNav() {
  const { pathname } = useLocation();
  return (
    <nav
      aria-label="Mobile navigation"
      className="print-screen-only fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-sand bg-vellum px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
    >
      {mobileNavItems.map(({ label, to, icon: Icon }) => {
        const isActive = isRouteActive(pathname, to);
        return (
          <Link
            key={to}
            to={to}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1 font-ui text-xs",
              isActive
                ? "bg-parchment font-semibold text-oxblood"
                : "text-umber hover:text-oxblood",
            )}
          >
            <Icon aria-hidden="true" className="size-5" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
export default function SiteLayout() {
  const { pathname } = useLocation();
  const [nightEnabled, setNightEnabled] = useState(readNightMode);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", nightEnabled);
    document.title = site.title;
  }, [nightEnabled]);
  useEffect(() => {
    saveNightMode(nightEnabled);
  }, [nightEnabled]);
  return (
    <div className="site-frame flex min-h-screen flex-col bg-vellum text-ink max-md:pb-[calc(3.75rem+env(safe-area-inset-bottom))]">
      <SiteHeader
        nightEnabled={nightEnabled}
        onToggleNight={() => setNightEnabled((value) => !value)}
      />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <SiteFooter />
      <MobileBottomNav />
    </div>
  );
}
