import { ChevronDown } from "lucide-react";
import { prompts } from "@/data/prompts";

export default function PromptList() {
  return (
    <div className="space-y-4">
      {prompts.map((prompt) => (
        <section
          key={prompt.chapter}
          className="overflow-hidden rounded-[8px] border border-[rgb(var(--c-dcc1b9)/0.5)] bg-[rgb(var(--c-f7f3eb))]"
        >
          <details className="group cursor-pointer">
            <summary className="flex list-none items-center justify-between p-6 sm:p-7">
              <div className="space-y-1 pr-4">
                <span className="font-ui text-[11px] font-semibold uppercase text-[rgb(var(--c-785744))]">
                  {prompt.chapter} · {prompt.count}
                </span>
                <h3 className="font-display text-[22px] font-medium leading-8 text-[rgb(var(--c-1c1c17))]">
                  {prompt.title}
                </h3>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgb(var(--c-dcc1b9)/0.6)] bg-[rgb(var(--c-fdf9f1))] text-[rgb(var(--c-785744))] group-open:rotate-180">
                <ChevronDown aria-hidden="true" className="h-[18px] w-[18px]" />
              </span>
            </summary>
            <div className="border-t border-[rgb(var(--c-dcc1b9)/0.3)] px-6 pb-6 pt-5 sm:px-7">
              <p className="font-body text-[17px] leading-[30px] text-[rgb(var(--c-56423d))]">
                {prompt.guidance}
              </p>
            </div>
          </details>
        </section>
      ))}
    </div>
  );
}
