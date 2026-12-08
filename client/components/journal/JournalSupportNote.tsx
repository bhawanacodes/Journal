import { Link } from "react-router-dom";

export default function JournalSupportNote() {
  return (
    <aside className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-sand pt-4">
      <div>
        <h2 className="font-display text-xl text-ink">A gentle reminder</h2>
        <p className="mt-1 font-body text-sm leading-relaxed text-umber">
          Pause whenever you need to. The Help page contains sample support
          listings.
        </p>
      </div>
      <Link to="/help" className="book-button book-button-secondary">
        Visit Help
      </Link>
    </aside>
  );
}
