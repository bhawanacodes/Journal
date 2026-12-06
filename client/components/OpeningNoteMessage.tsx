import { site } from "@/data/site";

export default function OpeningNoteMessage() {
  const note = site.openingNote;
  return (
    <div className="flex flex-col gap-y-[22px] pt-[60px]">
      <p className="font-body text-[20px] leading-[33px] text-ink">
        {note.introduction}
      </p>
      <p className="font-body text-[17px] leading-[34px] text-[rgb(var(--c-56423d))]">
        {note.grief}
      </p>
      <p className="rounded-r-[2px] border border-[rgb(var(--c-a0472b))] bg-[rgb(var(--c-f7f3eb)/0.7)] px-[34px] py-[27px] font-body text-[21px] leading-[34px] text-oxblood">
        {note.reminder}
      </p>
      <p className="font-body text-[17px] leading-[34px] text-[rgb(var(--c-56423d))]">
        {note.companion}
      </p>
      <div className="rounded-[2px] border border-[rgb(var(--c-dcc1b9)/0.5)] bg-[rgb(var(--c-f1ede6))] px-[25px] py-[29px]">
        <p className="font-ui text-[13px] font-semibold text-oxblood">
          {note.calloutTitle}
        </p>
        <p className="mt-[18px] font-body text-[15px] leading-6 text-[rgb(var(--c-56423d))]">
          {note.callout}
        </p>
      </div>
      <p className="font-body text-[17px] leading-[34px] text-[rgb(var(--c-56423d))]">
        {note.closing}
      </p>
    </div>
  );
}
