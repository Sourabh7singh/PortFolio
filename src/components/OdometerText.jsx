"use client";

import { motion, useReducedMotion } from "framer-motion";

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = LOWER.toUpperCase();
const DIGITS = "0123456789";
const ROW = 1.15; // height of one rolling row, in em

// Deterministic strip (no Math.random) so server and client render the same HTML.
// Counts up through the alphabet and ends on the target character.
function buildStrip(char, steps) {
  const set = [LOWER, UPPER, DIGITS].find((s) => s.includes(char));
  if (!set) return [char];
  const n = set.length;
  const end = set.indexOf(char);
  return Array.from({ length: steps + 1 }, (_, k) => set[(((end - steps + k) % n) + n) % n]);
}

function Column({ char, steps, duration, delay }) {
  if (char === " ") return <span className="inline-block w-[0.28em]" />;

  const strip = buildStrip(char, steps);

  return (
    <span
      className="relative inline-block align-top"
      // clip vertically only, so wide letters passing through a narrow column aren't cut off at the sides
      style={{ height: `${ROW}em`, lineHeight: `${ROW}em`, clipPath: "inset(0 -0.5em 0 -0.5em)" }}
    >
      {/* invisible copy of the final letter sets the column width */}
      <span className="invisible">{char}</span>
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col text-center"
        initial={{ y: "0em" }}
        animate={{ y: `${-(strip.length - 1) * ROW}em` }}
        transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {strip.map((c, i) => (
          <span
            key={i}
            // clip each row vertically to its own box: heavy fonts like Arial Black draw glyphs taller than
            // the row, so without this the bottom of the letter above shows through as stray marks
            style={{ height: `${ROW}em`, clipPath: "inset(0 -0.5em 0 -0.5em)" }}
          >
            {c}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * <OdometerText parts={[{ text: "About " }, { text: "Me", className: "text-primary" }]} />
 */
export default function OdometerText({ parts, duration = 1.4, stagger = 0.07, baseSteps = 6 }) {
  const reduceMotion = useReducedMotion();
  const label = parts.map((p) => p.text).join("");

  if (reduceMotion) {
    return (
      <>
        {parts.map((p, i) => (
          <span key={i} className={p.className}>
            {p.text}
          </span>
        ))}
      </>
    );
  }

  let position = 0;

  return (
    <>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true">
        {parts.map((part, pi) => (
          <span key={pi} className={part.className}>
            {[...part.text].map((char) => {
              const i = position++;
              return (
                <Column
                  key={i}
                  char={char}
                  steps={baseSteps + (i % 4) * 2}
                  duration={duration}
                  delay={0.15 + i * stagger}
                />
              );
            })}
          </span>
        ))}
      </span>
    </>
  );
}