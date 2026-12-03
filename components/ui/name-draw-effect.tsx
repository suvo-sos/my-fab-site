"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

// "Ankita Gorain" in the Apple hello style: the name draws itself on with a
// stroke, then fills in — same motion pattern as apple-hello-effect.
// The Apple component's paths are hardcoded for "hello" / "xin chào", so
// they can't spell this name; this component applies the same draw-on
// technique to the name set as SVG text in Instrument Serif.
const DRAW_LENGTH = 8000;

type Props = React.ComponentProps<typeof motion.svg> & {
  speed?: number;
  onAnimationComplete?: () => void;
};

export function NameDrawEffect({
  className,
  speed = 1,
  onAnimationComplete,
  ...props
}: Props) {
  const reduceMotion = useReducedMotion();
  const calc = (x: number) => x * speed;

  return (
    <motion.svg
      className={cn("h-auto w-full", className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 220"
      fill="none"
      role="img"
      aria-label="Ankita Gorain"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      <title>Ankita Gorain</title>
      <motion.text
        x="500"
        y="150"
        textAnchor="middle"
        textLength={880}
        lengthAdjust="spacingAndGlyphs"
        className="fill-white"
        style={{
          fontFamily: "var(--font-instrument-serif), Georgia, serif",
          fontSize: 118,
          stroke: "#ffffff",
          strokeWidth: 1.5,
          strokeDasharray: DRAW_LENGTH,
        }}
        initial={
          reduceMotion
            ? false
            : { strokeDashoffset: DRAW_LENGTH, fillOpacity: 0 }
        }
        animate={{ strokeDashoffset: 0, fillOpacity: 1 }}
        transition={{
          strokeDashoffset: {
            duration: calc(2.6),
            ease: "easeInOut",
          },
          fillOpacity: {
            duration: 0.9,
            delay: calc(2.2),
            ease: "easeInOut",
          },
        }}
        onAnimationComplete={onAnimationComplete}
      >
        Ankita Gorain
      </motion.text>
    </motion.svg>
  );
}

export default NameDrawEffect;
