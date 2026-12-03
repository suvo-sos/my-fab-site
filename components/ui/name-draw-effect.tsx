"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

// "Ankita Gorain" in the Apple hello style: the name writes itself on,
// word by word, with a hand-drawn stroke — same motion pattern as
// apple-hello-effect (staggered strokes, round caps, easeInOut).
// The Apple component's paths are hardcoded for "hello" / "xin chào",
// so they can't spell this name; this applies the same draw-on
// technique to the name set as SVG text in Homemade Apple, a
// handwritten script in the same spirit as the hello lettering.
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

  const wordProps = (delay: number) => ({
    initial: reduceMotion
      ? false
      : { strokeDashoffset: DRAW_LENGTH, fillOpacity: 0 },
    animate: { strokeDashoffset: 0, fillOpacity: 1 },
    transition: {
      strokeDashoffset: {
        duration: calc(2.2),
        delay: calc(delay),
        ease: "easeInOut" as const,
      },
      fillOpacity: {
        duration: 0.9,
        delay: calc(delay + 1.8),
        ease: "easeInOut" as const,
      },
    },
  });

  const textStyle: React.CSSProperties = {
    fontFamily: "var(--font-homemade-apple), cursive",
    fontSize: 105,
    stroke: "#ffffff",
    strokeWidth: 2.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeDasharray: DRAW_LENGTH,
  };

  return (
    <motion.svg
      className={cn("h-auto w-full", className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 240"
      fill="none"
      role="img"
      aria-label="Ankita Gorain"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      <title>Ankita Gorain</title>
      {/* Ankita — draws first */}
      <motion.text
        x="315"
        y="150"
        textAnchor="middle"
        textLength={300}
        lengthAdjust="spacingAndGlyphs"
        className="fill-white"
        style={textStyle}
        {...wordProps(0)}
      >
        Ankita
      </motion.text>
      {/* Gorain — draws second, like the next word being written */}
      <motion.text
        x="685"
        y="150"
        textAnchor="middle"
        textLength={320}
        lengthAdjust="spacingAndGlyphs"
        className="fill-white"
        style={textStyle}
        {...wordProps(1.5)}
        onAnimationComplete={onAnimationComplete}
      >
        Gorain
      </motion.text>
    </motion.svg>
  );
}

export default NameDrawEffect;
