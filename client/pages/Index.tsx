import { Link } from "react-router-dom";
import { site } from "@/data/site";

export default function Index() {
  return (
    <section className="flex flex-1 items-start justify-center px-4 pb-12 pt-12 md:pb-[127.75px] md:pt-[134px]">
      <article className="flex w-full max-w-[768px] flex-col items-center border border-[rgb(var(--c-dcc1b9)/0.4)] bg-paper px-6 py-[96px] sm:px-[80px]">
        <div className="w-full max-w-[448px] pb-10">
          <div className="relative aspect-[448/343.5] bg-[rgb(var(--c-faf6f0))] p-[3.3482%]">
            <div className="relative h-full w-full overflow-hidden rounded-[2px] bg-parchment">
              <img
                src="/images/cover-illustration.jpg"
                alt="A quiet room by a sunlit window"
                className="h-full w-full object-fill"
              />
              <div className="pointer-events-none absolute inset-0 rounded-[2px] border border-[rgb(var(--c-dcc1b9)/0.2)]" />
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-[2px] border border-[rgb(var(--c-dcc1b9)/0.3)]" />
          </div>
        </div>
        <h1 className="w-full pb-4 text-center font-display text-[44px] font-normal leading-[52px] tracking-[-0.02em] text-ink sm:text-[56px] sm:leading-[68px]">
          {site.title}
        </h1>
        <p className="w-full pb-3 text-center font-display text-[20px] italic leading-9 tracking-[0.01em] text-umber sm:text-[22px]">
          {site.subtitle}
        </p>
        <p className="pb-10 text-center font-body text-[17px] leading-[30px] tracking-[0.09px] text-[rgb(var(--c-231f1d)/0.8)]">
          by <span className="font-semibold text-ink">{site.author}</span>
        </p>
        <div className="flex flex-col items-center">
          <Link
            to="/read/chapter-3"
            className="inline-flex h-[42px] items-center rounded-[12px] bg-terracotta px-8 font-ui text-[13px] font-medium leading-[18px] tracking-[0.78px] text-white transition-colors hover:bg-oxblood focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
          >
            Begin
          </Link>
          <Link
            to="/her-story"
            className="mt-4 font-body text-[17px] leading-[30px] tracking-[0.09px] text-umber underline underline-offset-4 transition-colors hover:text-oxblood"
          >
            Read the opening note
          </Link>
        </div>
      </article>
    </section>
  );
}
