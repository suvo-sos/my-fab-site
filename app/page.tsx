import { CloudShader } from "@/components/ui/cloud-shader";
import { NameDrawEffect } from "@/components/ui/name-draw-effect";

export default function Home() {
  return (
    <CloudShader className="h-screen w-full">
      <NameDrawEffect className="w-[min(92vw,880px)]" />
    </CloudShader>
  );
}
