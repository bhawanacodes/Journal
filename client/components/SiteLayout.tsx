import { site } from "@/data/site";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { BookOpen, HelpCircle, Library, PenLine } from "lucide-react";
import { cn } from "@/lib/utils";

const NIGHT_MODE_KEY = "night-mode";
const navItems = [
  { label: "Read", to: "/read/chapter-3" },
  { label: "Stories", to: "/stories" },
  { label: "Journal", to: "/journal" },
];
const mobileNavItems = [
  { label: "Read", to: "/read/chapter-3", icon: BookOpen },
  { label: "Stories", to: "/stories", icon: Library },
  { label: "Journal", to: "/journal", icon: PenLine },
  { label: "Help", to: "/help", icon: HelpCircle },
];
export type SiteOutletContext = { night: boolean };
function isRouteActive(pathname: string, to: string) {
  return (
    pathname.startsWith(to) || (to === "/read/chapter-3" && pathname === "/")
  );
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
    <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-[rgb(var(--c-dcc1b9)/0.4)] bg-vellum px-6 py-4 md:h-[67px] md:flex-nowrap md:px-12 md:py-0">
      <Link
        to="/"
        className="flex items-center gap-2 font-display text-[22px] font-medium italic leading-8 tracking-[-0.55px] text-oxblood"
      >
        <img
          src="/images/logo-quill.svg"
          alt=""
          className="h-[16.43px] w-[13.72px]"
        />
        {site.title}
      </Link>
      <nav className="order-3 flex w-full items-center gap-8 md:order-none md:w-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={() =>
              cn(
                "font-ui text-[13px] font-medium leading-[18px] tracking-[0.78px] transition-colors",
                isRouteActive(pathname, item.to)
                  ? "text-oxblood hover:text-oxblood"
                  : "text-umber hover:text-oxblood",
              )
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="flex items-center">
        <Link
          to="/help"
          className="inline-flex h-[34px] items-center justify-center rounded-[12px] border border-[rgb(var(--c-a0472b)/0.5)] px-4 font-ui text-sm leading-5 text-terracotta transition-colors hover:bg-[rgb(var(--c-a0472b)/0.05)]"
        >
          Help
        </Link>
        <button
          type="button"
          aria-label="Night mode"
          aria-pressed={nightEnabled}
          onClick={onToggleNight}
          className="ml-3 flex h-[27.68px] w-[27.68px] items-center justify-center rounded-[12px] transition-colors hover:bg-parchment"
        >
          <img
            src="/images/icon-moon.svg"
            alt=""
            className="h-[15.68px] w-[15.68px]"
          />
        </button>
      </div>
    </header>
  );
}
function SiteFooter() {
  return (
    <footer className="flex min-h-[89px] items-center justify-center border-t border-[rgb(var(--c-dcc1b9)/0.3)] bg-linen px-6 py-6 text-center md:h-[89px] md:py-0">
      <p className="font-body text-[15px] leading-6 tracking-[0.15px] text-[rgb(var(--c-785744)/0.7)]">
        {site.footer}
        <span className="hidden md:inline">
          {" · "}
          <Link to="/stories" className="hover:underline">
            Stories
          </Link>
          {" · "}
          <Link to="/journal" className="hover:underline">
            Journal
          </Link>
          {" · "}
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
      className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-[rgb(var(--c-dcc1b9)/0.4)] bg-vellum px-4 py-2 shadow-[0_-2px_14px_rgba(0,0,0,0.2)] backdrop-blur-md md:hidden"
    >
      {mobileNavItems.map(({ label, to, icon: Icon }) => {
        const isActive = isRouteActive(pathname, to);
        return (
          <Link
            key={to}
            to={to}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex min-h-[44px] min-w-[56px] flex-col items-center justify-center gap-1 py-1.5 font-ui text-[11px] tracking-[0.88px] transition-colors active:scale-95",
              isActive
                ? "font-medium text-oxblood"
                : "text-umber hover:text-oxblood",
            )}
          >
            <Icon aria-hidden="true" className="h-[23px] w-[23px]" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
export default function SiteLayout() {
  const [nightEnabled, setNightEnabled] = useState(readNightMode);
  useEffect(() => {
    saveNightMode(nightEnabled);
    document.documentElement.classList.toggle("dark", nightEnabled);
    document.title = site.title;
  }, [nightEnabled]);
  return (
    <div className="flex min-h-screen flex-col bg-vellum text-ink max-md:pb-24">
      <SiteHeader
        nightEnabled={nightEnabled}
        onToggleNight={() => setNightEnabled((value) => !value)}
      />
      <main className="flex flex-1 flex-col">
        <Outlet context={{ night: nightEnabled } satisfies SiteOutletContext} />
      </main>
      <SiteFooter />
      <MobileBottomNav />
    </div>
  );
}
