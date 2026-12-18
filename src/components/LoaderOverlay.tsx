"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Master-clock offsets (seconds) from the recreate-website-motion timeline.
 * Exported so Navigation / Hero can key their entrance off the same clock.
 */
export const LOADER_COMPLETE_EVENT = "portfolio:loader-complete";
export const LOADER_DURATION_MS = 7250;

export const timeline = {
  navShell: 0,
  navContents: 0.75,
  portraitSharpen: 1.55,
  heroCopy: 1.75,
  social: 2.5,
  ctas: 2.75,
};

export function LoaderOverlay() {
  const [done, setDone] = useState(false);
  const finishedRef = useRef(false);
  const reduce = useReducedMotion();

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    (window as { __loaderDone?: boolean }).__loaderDone = true;
    window.dispatchEvent(new CustomEvent(LOADER_COMPLETE_EVENT));
    setDone(true);
  }, []);

  useEffect(() => {
    if (reduce) {
      finish();
      return;
    }
    const timer = setTimeout(finish, LOADER_DURATION_MS);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [reduce, finish]);

  if (done) return null;

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#07070b" }}
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 6.35, duration: 0.9, ease: "easeInOut" }}
      onAnimationComplete={() => {
        // if animation finished but timer hasn't fired yet (edge), finish anyway
      }}
    >
      {/* sparse grid */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(251,191,36,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(251,191,36,0.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      />

      {/* soft amber glow behind logo */}
      <motion.div
        aria-hidden="true"
        className="absolute w-[60vmin] h-[60vmin] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(245,158,11,0.16) 0%, rgba(245,158,11,0.05) 45%, transparent 70%)",
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      />

      {/* logo: two-phase stroke draw then gradient fill */}
      <svg
        viewBox="0 0 96 100"
        className="relative w-28 h-28 md:w-32 md:h-32"
        aria-hidden="true"
        style={{
          filter: "drop-shadow(0 0 10px rgba(245,158,11,0.35))",
        }}
      >
        <defs>
          <linearGradient id="loaderBoltFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fde68a" />
            <stop offset="0.55" stopColor="#fbbf24" />
            <stop offset="1" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* gradient fill layer */}
        <motion.path
          d="M52 8 L12 56 H48 L44 92 L84 40 H48 Z"
          fill="url(#loaderBoltFill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.55, duration: 0.55, ease: "easeOut" }}
        />

        {/* top arc stroke */}
        <motion.path
          d="M52 8 L12 56 H48"
          fill="none"
          stroke="rgba(253,230,138,0.9)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.65, duration: 0.5, ease: "easeInOut" }}
        />

        {/* body stroke */}
        <motion.path
          d="M48 56 L44 92 L84 40 H48"
          fill="none"
          stroke="rgba(251,191,36,0.9)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.15, duration: 1.45, ease: "easeInOut" }}
        />
      </svg>

      {/* wordmark: pale entrance with chromatic split, resolves to orange */}
      <div className="relative mt-8 select-none" aria-hidden="true">
        <motion.span
          className="absolute inset-0 flex justify-center font-bold tracking-[0.35em] text-2xl md:text-3xl"
          style={{ color: "rgba(255,59,48,0.85)" }}
          initial={{ opacity: 0, x: -3 }}
          animate={{ opacity: [0, 0.9, 0], x: -3 }}
          transition={{
            opacity: { delay: 4.45, duration: 0.65, times: [0, 0.3, 1] },
          }}
        >
          ISHAN
        </motion.span>
        <motion.span
          className="absolute inset-0 flex justify-center font-bold tracking-[0.35em] text-2xl md:text-3xl"
          style={{ color: "rgba(34,211,238,0.85)" }}
          initial={{ opacity: 0, x: 3 }}
          animate={{ opacity: [0, 0.9, 0], x: 3 }}
          transition={{
            opacity: { delay: 4.45, duration: 0.65, times: [0, 0.3, 1] },
          }}
        >
          ISHAN
        </motion.span>
        <motion.span
          className="relative flex justify-center font-bold tracking-[0.35em] text-2xl md:text-3xl"
          initial={{ opacity: 0, color: "#e5e7eb" }}
          animate={{ opacity: 1, color: "#fbbf24" }}
          transition={{
            opacity: { delay: 4.45, duration: 0.65, ease: "easeOut" },
            color: { delay: 5.1, duration: 0.4, ease: "easeOut" },
          }}
        >
          ISHAN
        </motion.span>
      </div>

      {/* descriptor */}
      <motion.p
        className="mt-3 text-sm md:text-base text-dark-400 tracking-wide"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 5.55, duration: 0.45, ease: "easeOut" }}
      >
        Full-Stack Developer &amp; Creative Technologist
      </motion.p>

      {/* broad angled light wipe */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-y-0 pointer-events-none"
        style={{
          width: "45%",
          left: "-50%",
          background:
            "linear-gradient(100deg, transparent 0%, rgba(251,191,36,0.10) 35%, rgba(255,255,255,0.22) 50%, rgba(251,191,36,0.10) 65%, transparent 100%)",
          transform: "skewX(-14deg)",
          mixBlendMode: "screen",
        }}
        initial={{ x: 0 }}
        animate={{ x: "340vw" }}
        transition={{ delay: 6.0, duration: 1.25, ease: "easeInOut" }}
      />

      {/* skip affordance for keyboard users */}
      <button
        type="button"
        onClick={finish}
        className="absolute bottom-6 right-6 px-3 py-1.5 text-xs text-dark-500 hover:text-gold-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gold-400/50"
      >
        Skip intro
      </button>
    </motion.div>
  );
}
