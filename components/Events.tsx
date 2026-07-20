import { CalendarDays, Clock, Gem, UtensilsCrossed } from "lucide-react";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { events } from "@/lib/wedding";

const ICONS: Record<string, typeof Gem> = {
  rings: Gem,
  dinner: UtensilsCrossed,
};

export default function Events() {
  return (
    <section id="events" className="relative px-5 py-16">
      <SectionTitle
        eyebrow="Join the celebration"
        title="Wedding Events"
        telugu="వివాహ కార్యక్రమాలు"
      />

      <div className="mx-auto grid max-w-xl gap-6">
        {events.map((ev, i) => {
          const Icon = ICONS[ev.icon] ?? Gem;
          return (
            <Reveal key={ev.key} delay={i * 0.1}>
              <div className="glass relative overflow-hidden rounded-3xl p-6 shadow-glass">
                {/* corner glow */}
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-marigold/20 blur-2xl" />

                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold-foil text-maroon shadow-gold">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-maroon">
                      {ev.title}
                    </h3>
                    <p className="font-telugu text-base text-marigold-deep">
                      {ev.titleTelugu}
                    </p>

                    <div className="mt-4 space-y-2 text-sm text-ink/80">
                      <p className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-gold-deep" />
                        {ev.date}
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gold-deep" />
                        {ev.time}
                      </p>
                    </div>

                    <p className="mt-4 rounded-xl bg-maroon/5 px-3 py-2 text-center text-sm font-medium text-maroon">
                      {ev.note}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
