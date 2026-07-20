import { MapPin, Navigation } from "lucide-react";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import Peacock from "./decor/Peacock";
import { mapsDirectionsUrl, mapsEmbedUrl, venue } from "@/lib/wedding";

export default function Venue() {
  return (
    <section id="venue" className="relative px-5 py-16">
      <Peacock className="pointer-events-none absolute right-2 top-4 h-40 w-28 opacity-20" />

      <SectionTitle eyebrow="Where to celebrate" title="Venue" telugu="వేదిక" />

      <Reveal className="mx-auto max-w-xl">
        <div className="glass overflow-hidden rounded-3xl shadow-glass">
          {/* Map */}
          <div className="relative aspect-[16/11] w-full bg-cream">
            <iframe
              title="Wedding venue location — Puthikapeta"
              src={mapsEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Details */}
          <div className="p-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gold-foil text-maroon shadow-gold">
              <MapPin className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <h3 className="text-xl font-semibold text-maroon">{venue.name}</h3>
            <p className="mt-2 font-telugu text-lg text-marigold-deep">
              {venue.villageTelugu}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink/80">
              {venue.village}, {venue.mandal}
              <br />
              {venue.district}, {venue.state}
            </p>

            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-jasmine shadow-soft transition-transform duration-200 active:scale-95"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
