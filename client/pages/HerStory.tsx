import { site } from "@/data/site";
import OpeningNoteMessage from "@/components/OpeningNoteMessage";
import OpeningNoteFooter from "@/components/OpeningNoteFooter";

export default function HerStory() {
  return (
    <section className="relative flex flex-1 justify-center px-6 pb-16 pt-16">
      <article className="flex w-full max-w-[578px] flex-col">
        <div className="flex h-[39px] items-center justify-between border border-[rgb(var(--c-dcc1b9)/0.4)] px-3 font-ui text-[11px] font-semibold tracking-[0.88px]">
          <p className="text-umber">Opening note — A note for the reader</p>
          <span className="border border-[rgb(var(--c-dcc1b9)/0.5)] bg-linen px-3 py-1 text-umber">
            Sample edition
          </span>
        </div>
        <header className="pt-[79px]">
          <p className="font-body text-[15px] leading-6 text-umber">
            From {site.author}
          </p>
          <h1 className="pt-2 font-display text-[40px] font-normal leading-[50px] tracking-[-0.4px] text-ink">
            {site.openingNote.title}
          </h1>
          <p className="pt-[18px] font-ui text-[13px] text-umber">
            A few words to begin
          </p>
        </header>
        <figure className="mt-[41px] rounded-[2px] border border-[rgb(var(--c-dcc1b9)/0.6)] bg-linen px-[17px] pb-4 pt-[25px]">
          <div className="relative h-[340px] overflow-hidden border border-[rgb(var(--c-dcc1b9)/0.4)] bg-[rgb(var(--c-f1ede6))]">
            <img
              src="/images/cover-illustration.jpg"
              alt="A quiet table beside a window"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-[14px] font-body text-[15px] leading-6 text-[rgb(var(--c-56423d))]">
            {site.openingNote.imageCaption}
          </figcaption>
        </figure>
        <OpeningNoteMessage />
        <OpeningNoteFooter />
      </article>
    </section>
  );
}
