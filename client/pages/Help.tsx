import { ExternalLink, Phone } from "lucide-react";
import { helplines } from "@/data/helplines";

const sectionHeadingClass =
  "font-display text-[22px] font-normal italic leading-8 tracking-[0.01em] text-[rgb(var(--c-1c1c17))]";
const cardTitleClass =
  "mb-1 font-display text-[22px] font-medium leading-8 tracking-[0.01em] text-[rgb(var(--c-1c1c17))]";
const cardDescriptionClass =
  "font-body text-[15px] leading-6 tracking-[0.01em] text-[rgb(var(--c-56423d))]";
const numberClass =
  "font-display text-[22px] font-semibold leading-8 tracking-tight text-[rgb(var(--c-1c1c17))]";
const actionClass =
  "inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[rgb(var(--c-813016))] px-5 py-2.5 font-ui text-[13px] font-medium text-[rgb(var(--c-813016))]";
function ContactButton() {
  return (
    <button
      type="button"
      disabled
      className={`${actionClass} cursor-not-allowed opacity-70`}
    >
      <Phone aria-hidden="true" className="h-[18px] w-[18px]" />
      Unavailable in this sample
    </button>
  );
}

export default function Help() {
  return (
    <section className="flex flex-1 justify-center px-6 py-10 md:px-12 lg:py-16">
      <div className="w-full max-w-7xl">
        <div className="mx-auto max-w-4xl space-y-12 py-4">
          <div className="mx-auto max-w-2xl space-y-4 pb-2 pt-4 text-center">
            <h1 className="font-display text-[38px] font-normal leading-[48px] text-[rgb(var(--c-813016))] md:text-[56px] md:leading-[68px]">
              You are not alone.
            </h1>
            <p className="font-body text-[17px] leading-[30px] text-[rgb(var(--c-56423d))] md:text-[20px] md:leading-[34px]">
              These are sample listings. Their contact details have not been
              added.
            </p>
          </div>
          <section className="space-y-6">
            <div className="border-b border-[rgb(var(--c-dcc1b9)/0.4)] pb-2">
              <h2 className={sectionHeadingClass}>Sample support listings</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {helplines.map((line) => (
                <article
                  key={line.name}
                  className="flex flex-col justify-between rounded border border-[rgb(var(--c-dcc1b9)/0.4)] bg-[rgb(var(--c-fdf9f1))] p-6"
                >
                  <div>
                    <h3 className={cardTitleClass}>{line.name}</h3>
                    <p className={`${cardDescriptionClass} mb-6`}>
                      {line.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-[rgb(var(--c-dcc1b9)/0.3)] pt-4">
                    <span className={numberClass}>{line.number}</span>
                    <ContactButton />
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="space-y-6 pt-2">
            <div className="border-b border-[rgb(var(--c-dcc1b9)/0.4)] pb-2">
              <h2 className={sectionHeadingClass}>
                More sample support listings
              </h2>
            </div>
            <p className={cardDescriptionClass}>
              This page does not provide live contact links. Replace these
              sample entries with verified local resources before launch.
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 font-ui text-[13px] text-[rgb(var(--c-813016))]"
            >
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
              Return to the book
            </a>
          </section>
        </div>
      </div>
    </section>
  );
}
