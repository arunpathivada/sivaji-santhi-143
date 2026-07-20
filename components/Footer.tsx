import Reveal from "./Reveal";
import Mandala from "./decor/Mandala";
import { blessing, couple } from "@/lib/wedding";

export default function Footer() {
  return (
    <footer className="relative mt-8 overflow-hidden bg-maroon px-5 py-16 text-center text-jasmine">
      <Mandala className="pointer-events-none absolute left-1/2 top-1/2 h-[130vw] max-h-[520px] w-[130vw] max-w-[520px] -translate-x-1/2 -translate-y-1/2 animate-spin-slower text-gold-light/10" />

      <Reveal className="relative z-10">
        <p className="font-telugu text-lg text-gold-light">{blessing.telugu}</p>
        <p className="mx-auto mt-1 max-w-[18rem] text-center text-xs uppercase tracking-[0.2em] text-jasmine/60">
          {blessing.english}
        </p>

        <h2 className="mt-8 font-script text-5xl text-gold-foil">
          {couple.groom.name} &amp; {couple.bride.name}
        </h2>
        <p className="mt-3 text-sm text-jasmine/80">
          We can’t wait to celebrate with you
        </p>

        <div className="mx-auto mt-8 flex items-center justify-center gap-2 text-gold-light/70">
          <span className="h-px w-10 bg-gold-light/40" />
          <span className="h-1.5 w-1.5 rotate-45 bg-marigold" />
          <span className="h-px w-10 bg-gold-light/40" />
        </div>

        <p className="mt-6 text-[11px] text-jasmine/50">
          With love, from both our families
        </p>
      </Reveal>
    </footer>
  );
}
