"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export function Header() {
  return (
    <header className="flex flex-col items-center text-center px-4 pt-14 pb-8 sm:pt-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: -12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-full sm:h-24 sm:w-24"
      >
        <span className="absolute inset-0 rounded-full bg-radial-glow blur-md" />
        <span className="absolute inset-0 rounded-full border border-gold/40" />
        <span className="absolute inset-[6px] rounded-full border border-gold/20" />
        <GraduationCap
          className="relative h-9 w-9 text-gold sm:h-11 sm:w-11"
          strokeWidth={1.5}
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, letterSpacing: "0.05em" }}
        animate={{ opacity: 1, letterSpacing: "0.35em" }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="mb-3 text-[11px] font-medium uppercase text-gold/70 sm:text-xs"
      >
        كلية الطب البشري
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-4xl leading-[1.3] sm:text-5xl md:text-6xl"
      >
        <span className="block text-white">فريم تخرج</span>
        <span className="gold-text block">طب المنوفية</span>
        <span className="block text-white">الدفعة ٤١</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="mt-6 max-w-md text-sm text-muted sm:text-base"
      >
        شارك صورتك واحتفظ بذكرى التخرج
      </motion.p>
    </header>
  );
}
