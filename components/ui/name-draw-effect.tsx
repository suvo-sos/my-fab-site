"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

// "Ankita Gorain" in the Apple hello style: the name writes itself on,
// word by word — same staggered, word-by-word motion as
// apple-hello-effect. The letters stay solid the whole time (never a
// hollow outline): each word is revealed by a clip that sweeps
// left to right, like a pen writing across the page. A soft shadow
// keeps the white letters readable when a bright cloud drifts behind.
// The Apple component's paths are hardcoded for "hello" / "xin chào",
// so they can't spell this name; this applies the same write-on
// idea to the name set as SVG text in Homemade Apple, a handwritten
// script in the same spirit as the hello lettering.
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

  const textStyle: React.CSSProperties = {
    fontFamily: "var(--font-homemade-apple), cursive",
    fontSize: 105,
  };

  return (
    <motion.svg
      className={cn(
        "h-auto w-full drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]",
        className,
      )}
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
      <defs>
        <clipPath id="ankita-clip">
          <motion.rect
            x={165}
            y={0}
            width={300}
            height={240}
            initial={reduceMotion ? false : { width: 0 }}
            animate={{ width: 300 }}
            transition={{
              duration: calc(1.8),
              ease: "easeInOut",
            }}
          />
        </clipPath>
        <clipPath id="gorain-clip">
          <motion.rect
            x={525}
            y={0}
            width={320}
            height={240}
            initial={reduceMotion ? false : { width: 0 }}
            animate={{ width: 320 }}
            transition={{
              duration: calc(1.8),
              delay: calc(1.5),
              ease: "easeInOut",
            }}
            onAnimationComplete={onAnimationComplete}
          />
        </clipPath>
      </defs>
      {/* Ankita — writes on first */}
      <text
        x="315"
        y="150"
        textAnchor="middle"
        textLength={300}
        lengthAdjust="spacingAndGlyphs"
        className="fill-white"
        clipPath="url(#ankita-clip)"
        style={textStyle}
      >
        Ankita
      </text>
      {/* Gorain — writes on second */}
      <text
        x="685"
        y="150"
        textAnchor="middle"
        textLength={320}
        lengthAdjust="spacingAndGlyphs"
        className="fill-white"
        clipPath="url(#gorain-clip)"
        style={textStyle}
      >
        Gorain
      </text>
    </motion.svg>
  );
}

export default NameDrawEffect;
