"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, X, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { gallery } from "@/lib/wedding";

function Placeholder({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-cream to-jasmine text-maroon/40">
      <Heart className="h-8 w-8" strokeWidth={1.25} />
      <span className="mt-2 px-2 text-center text-[10px] font-medium">
        {label}
      </span>
    </div>
  );
}

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  // Track images that fail to load (e.g. file not added yet) → show placeholder.
  const [broken, setBroken] = useState<Set<number>>(new Set());
  const markBroken = (i: number) =>
    setBroken((prev) => new Set(prev).add(i));
  const isOk = (i: number) => gallery[i].src && !broken.has(i);

  const close = () => setOpen(null);
  const prev = () =>
    setOpen((i) => (i === null ? null : (i - 1 + gallery.length) % gallery.length));
  const next = () =>
    setOpen((i) => (i === null ? null : (i + 1) % gallery.length));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section id="gallery" className="relative px-5 py-16">
      <SectionTitle
        eyebrow="Moments together"
        title="Our Gallery"
        telugu="మా జ్ఞాపకాలు"
      />

      <div className="mx-auto grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
        {gallery.map((item, i) => (
          <Reveal key={i} delay={(i % 3) * 0.08}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${item.alt}`}
              className="group relative aspect-square w-full overflow-hidden rounded-2xl border border-gold/40 shadow-glass transition-transform duration-200 active:scale-[0.97]"
            >
              {isOk(i) ? (
                <Image
                  src={item.src as string}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 45vw, 180px"
                  style={{ objectPosition: item.pos ?? "50% 30%" }}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={() => markBroken(i)}
                />
              ) : (
                <Placeholder label={item.alt} />
              )}
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </button>
          </Reveal>
        ))}
      </div>

      <p className="mx-auto mt-6 max-w-xs text-center text-xs text-ink/50">
        Tap any photo to view it in full.
      </p>

      {/* Lightbox */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-maroon-deep/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-jasmine/90 text-maroon"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-jasmine/90 text-maroon shadow-soft"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next photo"
              className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-jasmine/90 text-maroon shadow-soft"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={open}
              className="relative flex max-h-[82vh] w-full max-w-md items-center justify-center overflow-hidden rounded-3xl border-2 border-gold/50 shadow-soft"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {isOk(open) ? (
                // Show the full, uncropped photo regardless of orientation.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={gallery[open].src as string}
                  alt={gallery[open].alt}
                  className="max-h-[82vh] w-auto max-w-full object-contain"
                  onError={() => markBroken(open)}
                />
              ) : (
                <div className="aspect-[3/4] w-full max-w-sm bg-jasmine">
                  <Placeholder label={gallery[open].alt} />
                </div>
              )}
              {gallery[open].alt && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-deep/80 to-transparent px-4 pb-3 pt-8 text-center text-xs font-medium text-jasmine">
                  {gallery[open].alt}
                </span>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
