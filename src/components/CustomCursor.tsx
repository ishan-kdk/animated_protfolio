"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor (recreate-website-motion §4): solid dot ≈32px with subtle
 * amber glow rides nearly with the pointer; thin ring ≈108px trails with
 * time-based half-life easing. Fine-pointer only; hidden under reduced motion.
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const isVisibleRef = useRef(false);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    setIsMounted(true);
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

    if (prefersReducedMotion || !hasFinePointer) {
      return;
    }

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let ringX = 0;
    let ringY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
        currentX = targetX;
        currentY = targetY;
        ringX = targetX;
        ringY = targetY;
        cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
    };

    const animate = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = Math.min(timestamp - lastTimeRef.current, 100);
      lastTimeRef.current = timestamp;

      const cursorHalfLife = 50; // ms
      const ringHalfLife = 90; // ms

      const cursorFactor = 1 - Math.pow(0.5, dt / cursorHalfLife);
      const ringFactor = 1 - Math.pow(0.5, dt / ringHalfLife);

      currentX += (targetX - currentX) * cursorFactor;
      currentY += (targetY - currentY) * cursorFactor;
      ringX += (targetX - ringX) * ringFactor;
      ringY += (targetY - ringY) * ringFactor;

      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", handleMouseMove);
    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  if (!isMounted) return null;

  if (typeof window === "undefined") return null;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

  if (prefersReducedMotion || !hasFinePointer) {
    return null;
  }

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] transition-opacity duration-150"
        style={{
          width: "32px",
          height: "32px",
          marginLeft: "-16px",
          marginTop: "-16px",
          borderRadius: "9999px",
          background:
            "radial-gradient(circle, rgba(251,191,36,0.95) 0%, rgba(245,158,11,0.85) 100%)",
          boxShadow: "0 0 14px rgba(245,158,11,0.45)",
          opacity: isVisible ? 1 : 0,
          willChange: "transform",
        }}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] transition-opacity duration-150"
        style={{
          width: "108px",
          height: "108px",
          marginLeft: "-54px",
          marginTop: "-54px",
          borderRadius: "9999px",
          border: "1px solid rgba(251,191,36,0.5)",
          opacity: isVisible ? 1 : 0,
          willChange: "transform",
        }}
        aria-hidden="true"
      />
    </>
  );
}
