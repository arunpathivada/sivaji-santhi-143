"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, MessageCircle, X } from "lucide-react";
import { contacts, whatsappNumber } from "@/lib/wedding";

export default function FloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            className="glass w-60 rounded-2xl p-3 shadow-soft"
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-widest text-marigold-deep">
              Contact the family
            </p>
            <div className="space-y-1.5">
              {contacts.map((c) => (
                <a
                  key={c.phone}
                  href={`tel:${c.phone.replace(/\s+/g, "")}`}
                  className="flex min-h-[44px] items-center gap-3 rounded-xl bg-white/60 px-3 text-sm font-medium text-maroon transition-colors active:bg-white"
                >
                  <Phone className="h-4 w-4 text-leaf" />
                  {c.phone}
                </a>
              ))}
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  "Congratulations on the wedding of Sivaji & Santhi! 🎉",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-3 rounded-xl bg-leaf px-3 text-sm font-semibold text-white transition-transform active:scale-95"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close contact options" : "Open contact options"}
        aria-expanded={open}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-maroon text-jasmine shadow-soft transition-transform duration-200 active:scale-90"
      >
        {!open && (
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-maroon/50" />
        )}
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span
              key="phone"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Phone className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
