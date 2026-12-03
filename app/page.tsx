import { CloudShader } from "@/components/ui/cloud-shader";
import WhisperText from "@/components/ui/whisper-text";

export default function Home() {
  return (
    <CloudShader className="h-screen w-full">
      <WhisperText
        text="Ankita Gorain"
        className="justify-center px-6 text-center text-5xl text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-7xl md:text-8xl"
        delay={100}
        duration={0.5}
        x={-20}
        y={0}
      />
    </CloudShader>
  );
}
