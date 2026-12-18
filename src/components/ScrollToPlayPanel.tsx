"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Scroll-to-play expansion panel (recreate-website-motion §6).
 *
 * Real section with a sticky inner stage; scroll drives p = clamp((scrollY -
 * start) / (end - start), 0, 1) over a tall scroll runway. Stages:
 *   0.00–0.25  thin pill (92vw × 40px), prompt fades out
 *   0.25–0.80  pill grows to full viewport, radius shrinks
 *   0.65–1.00  staggered text reveal (eyebrow → white giant line → orange
 *              accent line → curved underline → paragraph)
 *   after completion, a single gray→accent color return ~1.5–2.0s later
 */

const EYEBROW = "The way I work";
const LINE_WHITE = "I build until it feels";
const LINE_ACCENT = "inevitable.";
const PARAGRAPH =
  "Every project starts with a question — what should this feel like? From there it's iteration: structure, motion, detail, until the whole thing holds together as one piece.";

type Reveal = { start: number; end: number };

const reveals: Record<string, Reveal> = {
  eyebrow: { start: 0.65, end: 0.74 },
  whiteLine: { start: 0.72, end: 0.84 },
  accentLine: { start: 0.8, end: 0.92 },
  underline: { start: 0.88, end: 1.0 },
  paragraph: { start: 0.82, end: 0.98 },
};

function stageProgress(p: number, { start, end }: Reveal) {
  if (p <= start) return 0;
  if (p >= end) return 1;
  return (p - start) / (end - start);
}

function interp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function blurFor(t: number) {
  if (t <= 0) return "blur(14px)";
  if (t >= 1) return "blur(0px)";
  return `blur(${interp(14, 0, t).toFixed(2)}px)`;
}

export function ScrollToPlayPanel() {
  const sectionRef = useRef<HTMLElement>(null);
  const accentRef = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(0);
  const reduce = useReducedMotion();

  // single gray→accent return after completion
  useEffect(() => {
    if (reduce) {
      if (accentRef.current) accentRef.current.style.color = "#fbbf24";
      return;
    }
    if (progress >= 1) {
      const timer = setTimeout(() => {
        if (accentRef.current) {
          accentRef.current.style.transition = "color 1.0s ease";
          accentRef.current.style.color = "#fbbf24";
        }
      }, 1750);
      return () => clearTimeout(timer);
    } else if (accentRef.current) {
      accentRef.current.style.transition = "none";
      accentRef.current.style.color = "#9ca3af";
    }
  }, [progress, reduce]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const runway = rect.height - window.innerHeight;
      if (runway <= 0) {
        setProgress(reduce ? 1 : 0);
        return;
      }
      const p = Math.min(1, Math.max(0, -rect.top / runway));
      setProgress(p);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduce]);

  if (reduce) {
    return (
      <section id="statement" ref={sectionRef} className="relative bg-dark-950">
        <div className="flex min-h-[100svh] items-center justify-center px-6 py-24">
          <div className="max-w-3xl text-center">
            <p className="text-sm tracking-[0.3em] uppercase text-gold-400 mb-6">
              {EYEBROW}
            </p>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight">
              <span className="text-dark-50">{LINE_WHITE} </span>
              <span ref={accentRef} className="text-gold-400">
                {LINE_ACCENT}
              </span>
            </h2>
            <p className="mt-8 text-lg text-dark-400 leading-relaxed">
              {PARAGRAPH}
            </p>
          </div>
        </div>
        <p className="sr-only">
          This panel expands as you scroll, revealing a statement about how I
          work.
        </p>
      </section>
    );
  }

  // ---- geometry-driven values ----
  const p = progress;
  const promptT = stageProgress(p, { start: 0.05, end: 0.25 });
  const sizeT = stageProgress(p, { start: 0.25, end: 0.8 });
  const easedSize = sizeT * sizeT * (3 - 2 * sizeT); // smoothstep

  const width = interp(92, 100, easedSize);
  const heightVh = interp(5.5, 100, easedSize); // 40px ≈ 5.5vh
  const radius = interp(9999, 0, easedSize);

  const eyebrowT = stageProgress(p, reveals.eyebrow);
  const whiteT = stageProgress(p, reveals.whiteLine);
  const accentT = stageProgress(p, reveals.accentLine);
  const underlineT = stageProgress(p, reveals.underline);
  const paraT = stageProgress(p, reveals.paragraph);

  return (
    <section
      id="statement"
      ref={sectionRef}
      className="relative"
      style={{ height: "280vh", background: "#020617" }}
      aria-label="Statement panel"
    >
      <div
        className="sticky top-0 flex items-center justify-center overflow-hidden"
        style={{ height: "100svh" }}
      >
        {/* expanding panel */}
        <div
          className="relative overflow-hidden"
          style={{
            width: `${width}vw`,
            height: `${heightVh}svh`,
            borderRadius: radius >= 9998 ? "9999px" : `${radius}px`,
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.0) 0%, rgba(30,41,59,0.35) 100%)",
            border: "1px solid rgba(251,191,36,0.25)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            willChange: "width, height, border-radius",
          }}
        >
          {/* inner text stack, revealed 0.65–1.00 */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
            <p
              className="text-sm tracking-[0.3em] uppercase text-gold-400"
              style={{
                opacity: eyebrowT,
                filter: blurFor(eyebrowT),
                transform: `translateY(${interp(14, 0, eyebrowT)}px)`,
              }}
            >
              {EYEBROW}
            </p>
            <h2 className="mt-6 text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
              <span
                className="block text-dark-50"
                style={{
                  opacity: whiteT,
                  filter: blurFor(whiteT),
                  transform: `translateY(${interp(18, 0, whiteT)}px)`,
                }}
              >
                {LINE_WHITE}
              </span>
              <span
                ref={accentRef}
                className="block"
                style={{
                  opacity: accentT,
                  filter: blurFor(accentT),
                  transform: `translateY(${interp(18, 0, accentT)}px)`,
                  color: "#9ca3af",
                }}
              >
                {LINE_ACCENT}
              </span>
            </h2>

            {/* curved underline under accent line */}
            <svg
              viewBox="0 0 220 24"
              className="mt-3 w-56 h-6"
              aria-hidden="true"
              style={{
                opacity: underlineT,
              }}
            >
              <path
                d="M6 12 Q 110 24 214 6"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="1"
                pathLength={1}
                strokeDashoffset={1 - underlineT}
              />
            </svg>

            <p
              className="mt-8 max-w-2xl text-base md:text-lg text-dark-400 leading-relaxed"
              style={{
                opacity: paraT,
                filter: blurFor(paraT),
                transform: `translateY(${interp(14, 0, paraT)}px)`,
              }}
            >
              {PARAGRAPH}
            </p>
          </div>
        </div>

        {/* scroll prompt, fades 0.05–0.25 */}
        <div
          className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-2 pointer-events-none"
          style={{ opacity: 1 - promptT }}
        >
          <span className="text-xs tracking-[0.25em] uppercase text-dark-500">
            Scroll to play
          </span>
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 text-gold-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              d="M12 4v14m0 0l-6-6m6 6l6-6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
