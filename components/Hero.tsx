"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Mandala from "./decor/Mandala";
import Toranam from "./decor/Toranam";
import { BrideAvatar, GroomAvatar } from "./decor/Avatars";
import { blessing, couple, displayDate } from "@/lib/wedding";

export default function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col items-center overflow-hidden px-5 pt-2 text-center">
      {/* Toranam garland across the very top */}
      <Toranam className="absolute inset-x-0 top-0 h-14 w-full text-marigold" />

      {/* Rotating mandala halo behind everything */}
      <Mandala className="pointer-events-none absolute left-1/2 top-[34%] h-[135vw] max-h-[560px] w-[135vw] max-w-[560px] -translate-x-1/2 -translate-y-1/2 animate-spin-slow text-gold/30" />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center pb-16 pt-16">
        <motion.p
          className="eyebrow mb-4 text-[11px] font-semibold text-marigold-deep"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Together with our families
        </motion.p>

        {/* Telugu blessing */}
        <motion.p
          className="mb-6 font-telugu text-base text-maroon/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          {blessing.telugu}
        </motion.p>

        {/* Avatars */}
        <motion.div
          className="mb-2 flex items-end justify-center gap-1"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.9, ease: "easeOut" }}
        >
          <div className="animate-floaty-slow">
            <GroomAvatar className="h-40 w-32 drop-shadow-[0_10px_20px_rgba(122,31,43,0.25)]" />
          </div>
          <div className="animate-floaty">
            <BrideAvatar className="h-44 w-32 drop-shadow-[0_10px_20px_rgba(122,31,43,0.25)]" />
          </div>
        </motion.div>

        {/* Names */}
        <motion.h1
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.9 }}
        >
          <span className="font-script text-6xl text-gold-foil sm:text-7xl">
            {couple.groom.name}
          </span>
          <span className="my-1 flex items-center gap-3 text-marigold">
            <span className="h-px w-8 bg-gold" />
            <span className="font-serif text-2xl italic text-maroon">&amp;</span>
            <span className="h-px w-8 bg-gold" />
          </span>
          <span className="font-script text-6xl text-gold-foil sm:text-7xl">
            {couple.bride.name}
          </span>
        </motion.h1>

        {/* Telugu names */}
        <motion.p
          className="mt-3 font-telugu text-xl text-maroon"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.9 }}
        >
          {couple.groom.nameTelugu} &amp; {couple.bride.nameTelugu}
        </motion.p>

        {/* Date pill */}
        <motion.div
          className="mt-7 inline-flex flex-col items-center rounded-2xl glass px-6 py-3 shadow-glass"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.9 }}
        >
          <span className="eyebrow text-[10px] font-semibold text-marigold-deep">
            {displayDate.weekday}
          </span>
          <span className="text-2xl font-semibold tracking-wide text-maroon">
            {displayDate.day} {displayDate.month} {displayDate.year}
          </span>
          <span className="font-telugu text-xs text-maroon/70">
            {displayDate.telugu}
          </span>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="relative z-10 mb-6 flex flex-col items-center text-maroon/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
      >
        <span className="text-[11px] eyebrow">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </motion.div>
    </section>
  );
}
