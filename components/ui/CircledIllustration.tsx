import Image, { type StaticImageData } from "next/image";

import circle from "@/assets/shared/desktop/bg-pattern-small-circle.svg";

export type CircleRotation = "" | "rotate-90" | "-rotate-90";

type CircledIllustrationProps = {
  illustration: StaticImageData;
  rotation: CircleRotation;
};

export function CircledIllustration({ illustration, rotation }: CircledIllustrationProps) {
  return (
    <div className="relative isolate shrink-0">
      <Image src={circle} alt="" className={`absolute inset-0 -z-10 ${rotation}`} />
      <Image src={illustration} alt="" />
    </div>
  );
}
