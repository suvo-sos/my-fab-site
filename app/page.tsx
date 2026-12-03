"use client";

import { useEffect, useMemo, useState } from "react";
import { CloudShader } from "@/components/ui/cloud-shader";
import WhisperText from "@/components/ui/whisper-text";
import { mulberry32 } from "@/components/ui/stroke-draw-type-utils/random";

const DAY = { top: "#3876ba", bottom: "#8cbfe8", cloud: "#fbf8f2" };
const NIGHT = { top: "#04081a", bottom: "#14213d", cloud: "#4d5f83" };

function hexToRgb(hex: string): [number, number, number] {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}

function lerpColor(a: string, b: string, t: number): string {
  const [ar, ag, ab] = hexToRgb(a);
  const [br, bg, bb] = hexToRgb(b);
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

export default function Home() {
  // 0 = day, name centred. 1 = night, name just below the top.
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(
        max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0,
      );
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
  }, []);

  // Fixed star positions (seeded, so server and client agree).
  const stars = useMemo(() => {
    const rand = mulberry32(7);
    return Array.from({ length: 70 }, () => ({
      left: rand() * 100,
      top: rand() * 100,
      size: 1 + rand() * 1.8,
      opacity: 0.4 + rand() * 0.6,
    }));
  }, []);

  const skyTop = lerpColor(DAY.top, NIGHT.top, progress);
  const skyBottom = lerpColor(DAY.bottom, NIGHT.bottom, progress);
  const cloud = lerpColor(DAY.cloud, NIGHT.cloud, progress);

  return (
    <div className="relative bg-black">
      {/* Sky: fixed behind everything, day fades to night with scroll. */}
      <div className="fixed inset-0">
        <CloudShader
          className="h-full w-full"
          skyTopColor={skyTop}
          skyBottomColor={skyBottom}
          cloudColor={cloud}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ opacity: progress }}
          aria-hidden="true"
        >
          {stars.map((s, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: s.size,
                height: s.size,
                opacity: s.opacity,
              }}
            />
          ))}
        </div>
      </div>

      {/* One short scroll (135vh tall) drives the whole transition. */}
      <main className="relative h-[135vh]">
        <div className="sticky top-0 flex h-screen items-center justify-center">
          <div
            className="will-change-transform"
            style={{ transform: `translateY(${-(progress * 43)}vh)` }}
          >
            <WhisperText
              text="Ankita Gorain"
              className="justify-center px-6 text-center text-5xl text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-7xl md:text-8xl"
              delay={100}
              duration={0.5}
              x={-20}
              y={0}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
