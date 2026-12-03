import { useCallback, useEffect, useRef } from "react";
import type { RefObject } from "react";

interface VisibleLoopOptions {
  enabled: boolean;
}

/**
 * Runs a requestAnimationFrame loop that calls `frame(dt)` with the
 * elapsed seconds since the last tick. The loop only ticks while the
 * element is visible on screen and `enabled` is true; `frame` returns
 * false when there is nothing left to animate, which parks the loop
 * until `wake()` is called again.
 */
export function useVisibleLoop(
  ref: RefObject<HTMLElement | null>,
  frame: (dt: number) => boolean,
  { enabled }: VisibleLoopOptions,
) {
  const frameRef = useRef(frame);
  frameRef.current = frame;
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  const rafRef = useRef(0);
  const lastRef = useRef(0);
  const runningRef = useRef(false);
  const visibleRef = useRef(true);

  const tick = useCallback((now: number) => {
    const dt = Math.min(Math.max((now - lastRef.current) / 1000, 0), 0.05);
    lastRef.current = now;
    let busy = false;
    try {
      busy = frameRef.current(dt);
    } catch {
      busy = false;
    }
    if (busy && enabledRef.current && visibleRef.current) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      runningRef.current = false;
    }
  }, []);

  const wake = useCallback(() => {
    if (runningRef.current || !enabledRef.current) return;
    runningRef.current = true;
    lastRef.current = performance.now();
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  // Pause off-screen, resume when scrolled back into view.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) wake();
      },
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, wake]);

  // (Re)start when the loop becomes enabled.
  useEffect(() => {
    if (enabled) wake();
  }, [enabled, wake]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return { wake };
}
