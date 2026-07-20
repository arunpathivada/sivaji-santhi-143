"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Mandala from "./decor/Mandala";
import Ganesha from "./decor/Ganesha";
import { blessing } from "@/lib/wedding";

export default function Preloader() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), reduce ? 400 : 2600);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-maroon text-jasmine"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeInOut" } }}
        >
          <motion.div
            className="relative flex h-56 w-56 items-center justify-center text-gold-light"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <Mandala className="absolute inset-0 animate-spin-slower" />
            <Ganesha className="h-24 w-24 text-gold-light" />
          </motion.div>

          <motion.p
            className="mt-6 font-telugu text-lg tracking-wide text-gold-light"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {blessing.telugu}
          </motion.p>
          <motion.p
            className="mt-2 max-w-[18rem] text-center text-xs uppercase tracking-[0.2em] text-jasmine/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            {blessing.english}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
