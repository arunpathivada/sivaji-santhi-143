"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { muhurthamISO } from "@/lib/wedding";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function diff(target: number): Parts {
  const total = Math.max(0, target - Date.now());
  return {
    days: Math.floor(total / 86400000),
    hours: Math.floor((total / 3600000) % 24),
    minutes: Math.floor((total / 60000) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="glass-maroon flex min-w-[68px] flex-col items-center rounded-2xl px-3 py-3 shadow-glass">
        <span className="font-serif text-3xl font-bold tabular-nums text-gold-light sm:text-4xl">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-2 text-[10px] font-semibold uppercase tracking-widest text-maroon/70">
        {label}
      </span>
    </div>
  );
}

export default function Countdown() {
  const target = new Date(muhurthamISO).getTime();
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    setParts(diff(target)); // set after mount → no hydration mismatch
    const id = setInterval(() => setParts(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const isPast = parts && target - Date.now() <= 0;

  return (
    <section className="relative px-5 py-16">
      <Reveal className="mx-auto max-w-xl text-center">
        <p className="eyebrow mb-3 text-[11px] font-semibold text-marigold-deep">
          Counting every moment
        </p>
        <h2 className="mb-8 text-3xl font-semibold text-maroon">
          <span className="text-gold-foil">Until We Say “I Do”</span>
        </h2>

        {isPast ? (
          <p className="font-script text-4xl text-gold-foil">
            Happily Married!
          </p>
        ) : (
          <div className="flex items-start justify-center gap-2 sm:gap-4">
            <Unit value={parts?.days ?? 0} label="Days" />
            <Unit value={parts?.hours ?? 0} label="Hours" />
            <Unit value={parts?.minutes ?? 0} label="Minutes" />
            <Unit value={parts?.seconds ?? 0} label="Seconds" />
          </div>
        )}
      </Reveal>
    </section>
  );
}
