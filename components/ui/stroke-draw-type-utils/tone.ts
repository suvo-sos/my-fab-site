import type { BjorkTone } from "./palette";

/** Resolve the tone: an explicit prop wins, otherwise follow the OS
 *  colour-scheme preference (dark on the server / when unknown). */
export function useBjorkTone(tone?: BjorkTone): BjorkTone {
  if (tone) return tone;
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }
  return "dark";
}
