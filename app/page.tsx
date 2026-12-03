import { CloudShader } from "@/components/ui/cloud-shader";
import { StrokeDrawType } from "@/components/ui/stroke-draw-type";

export default function Home() {
  return (
    <CloudShader className="h-screen w-full">
      <StrokeDrawType
        text="Ankita Gorain"
        trigger="hover"
        fontFamily="var(--font-homemade-apple), cursive"
        fontSize={160}
        fontWeight={400}
        color="#ffffff"
        fillColor="#ffffff"
        accentColor="#ffd166"
        ariaLabel="Ankita Gorain"
        className="w-[min(92vw,880px)] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
      />
    </CloudShader>
  );
}
