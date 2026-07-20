import Reveal from "./Reveal";
import Ganesha from "./decor/Ganesha";
import { couple } from "@/lib/wedding";

export default function Invitation() {
  return (
    <section className="relative px-5 py-16">
      <Reveal className="mx-auto max-w-xl text-center">
        <Ganesha className="mx-auto mb-5 h-16 w-16 text-marigold-deep" />
        <p className="mb-6 font-serif text-lg italic leading-relaxed text-ink/80">
          With the blessings of the Almighty and our elders, we joyfully invite
          you to share in the celebration of our wedding.
        </p>

        <div className="divider-gold mx-auto my-8 w-2/3" />

        <div className="grid gap-8 sm:grid-cols-2">
          {/* Groom */}
          <div className="text-center">
            <p className="eyebrow mb-2 text-[10px] font-semibold text-marigold-deep">
              The Groom
            </p>
            <p className="font-script text-4xl text-gold-foil">
              {couple.groom.name}
            </p>
            <p className="mt-1 font-telugu text-lg text-maroon">
              {couple.groom.nameTelugu}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              {couple.groom.parents}
            </p>
          </div>

          {/* Bride */}
          <div className="text-center">
            <p className="eyebrow mb-2 text-[10px] font-semibold text-marigold-deep">
              The Bride
            </p>
            <p className="font-script text-4xl text-gold-foil">
              {couple.bride.name}
            </p>
            <p className="mt-1 font-telugu text-lg text-maroon">
              {couple.bride.nameTelugu}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              {couple.bride.parents}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
