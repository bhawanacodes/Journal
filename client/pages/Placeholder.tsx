type PlaceholderProps = {
  title: string;
};

export default function Placeholder({ title }: PlaceholderProps) {
  return (
    <section className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="w-full max-w-[560px] border border-[rgb(var(--c-dcc1b9)/0.4)] bg-paper px-8 py-14 text-center sm:px-14">
        <h1 className="font-display text-[40px] leading-[48px] text-ink">
          {title}
        </h1>
        <p className="mt-5 font-body text-[17px] leading-[30px] text-umber">
          This chapter is coming soon.
        </p>
      </div>
    </section>
  );
}
