import Reveal from "./Reveal";

export default function SectionTitle({
  eyebrow,
  title,
  telugu,
}: {
  eyebrow?: string;
  title: string;
  telugu?: string;
}) {
  return (
    <Reveal className="mx-auto mb-10 max-w-xl text-center">
      {eyebrow && (
        <p className="eyebrow mb-3 text-[11px] font-semibold text-marigold-deep">
          {eyebrow}
        </p>
      )}
      <h2 className="text-4xl font-semibold text-maroon">
        <span className="text-gold-foil">{title}</span>
      </h2>
      {telugu && (
        <p className="mt-2 font-telugu text-xl text-maroon/80">{telugu}</p>
      )}
      <div className="mx-auto mt-5 flex items-center justify-center gap-2">
        <span className="h-px w-12 bg-gold" />
        <span className="h-1.5 w-1.5 rotate-45 bg-marigold" />
        <span className="h-px w-12 bg-gold" />
      </div>
    </Reveal>
  );
}
