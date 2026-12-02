import Image from "next/image";

import leaf from "@/assets/shared/desktop/bg-pattern-leaf.svg";

export function Leaf({ className }: { className: string }) {
  return (
    <Image src={leaf} alt="" className={`absolute -z-10 hidden max-w-none lg:block ${className}`} />
  );
}
