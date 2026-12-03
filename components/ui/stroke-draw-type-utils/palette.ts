export type BjorkTone = "dark" | "light";

export interface BjorkPalette {
  /** Default outline / text colour. */
  text: string;
  /** Pen-tip glow colour. */
  accentInk: string;
}

export const BJORK_PALETTE: Record<BjorkTone, BjorkPalette> = {
  dark: {
    text: "#ffffff",
    accentInk: "#ffd166",
  },
  light: {
    text: "#111111",
    accentInk: "#ff5c8a",
  },
};
