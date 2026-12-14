"use client";

import { motion, MotionConfig } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

/** One line of the headline, sliding up from behind a clipping mask. */
function MaskLine({ children, delay, className = "" }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function IntroHero() {
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="hero"
        className="relative max-w-[1150px] mx-auto px-6 md:px-12 pt-10 md:pt-28 pb-8 md:pb-20 md:min-h-[85svh] flex flex-col"
      >
        {/* Top meta row */}
        <motion.div
          {...fade(0.1)}
          className="flex items-center justify-between gap-4 whitespace-nowrap font-mono text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-white/45"
        >
          <span>Portfolio — {new Date().getFullYear()}</span>
        </motion.div>

        {/* Phones only: photo above the name (desktop shows it in the sidebar) */}
        <motion.div {...fade(0.15)} className="md:hidden mt-10 flex flex-col items-center gap-4">
          <div className="w-[230px] h-[230px] rounded-full overflow-hidden border border-white/10 bg-[#111]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/image(4).webp" alt="Muhammad Dzaki Abrar" className="w-full h-full object-cover object-top" />
          </div>
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] text-white/60 underline underline-offset-4 decoration-white/20 active:text-white"
          >
            <Download size={13} />
            Download CV
          </a>
        </motion.div>

        {/* Name */}
        <h1 className="mt-auto pt-10 md:pt-16 font-serif font-normal text-white leading-[0.9] tracking-[-0.02em] text-[19vw] sm:text-[15vw] md:text-[min(13.5vw,168px)]">
          <MaskLine delay={0.25}>Muhammad</MaskLine>
          <MaskLine delay={0.37} className="italic text-white/85 md:pl-[0.9em]">
            Dzaki Abrar
          </MaskLine>
        </h1>

        <motion.a
          {...fade(1)}
          href="#introduction"
          className="hidden md:inline-flex absolute bottom-6 right-12 items-center gap-2 font-mono text-[10.5px] tracking-[0.2em] uppercase text-white/35 hover:text-white/70 transition-colors"
        >
          Scroll <ArrowDown size={12} />
        </motion.a>
      </section>
    </MotionConfig>
  );
}
