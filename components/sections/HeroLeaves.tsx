"use client";

/**
 * Lightweight CSS/SVG leaf particles for the hero.
 * Intentionally avoids Three.js / R3F to protect mobile performance.
 * Lazy-loaded from Hero via next/dynamic.
 */
import { motion, useReducedMotion } from "framer-motion";

const leaves = [
  { left: "8%", delay: 0, duration: 11, size: 18 },
  { left: "22%", delay: 1.2, duration: 13, size: 14 },
  { left: "48%", delay: 0.4, duration: 12, size: 20 },
  { left: "67%", delay: 2, duration: 14, size: 16 },
  { left: "84%", delay: 0.8, duration: 10, size: 15 },
  { left: "35%", delay: 1.6, duration: 15, size: 12 },
];

export function HeroLeaves() {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {leaves.map((leaf, i) => (
        <motion.span
          key={i}
          className="absolute -top-8 text-accent/40"
          style={{ left: leaf.left, fontSize: leaf.size }}
          initial={{ y: -40, rotate: 0, opacity: 0 }}
          animate={{
            y: ["0vh", "110vh"],
            rotate: [0, 40, -20, 60],
            opacity: [0, 0.7, 0.7, 0],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.29C8.82 17.1 10.76 14.55 17 14V8zM17 6V2l-1.5 1.5L14 2v4c-5.91 0-10 3.59-10 9.5 0 .84.1 1.64.27 2.4C6.43 14.5 10.3 12 17 12V6z" />
          </svg>
        </motion.span>
      ))}
    </div>
  );
}
