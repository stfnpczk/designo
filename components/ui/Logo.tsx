import Image from "next/image";
import Link from "next/link";

import logoDark from "@/assets/shared/desktop/logo-dark.png";
import logoLight from "@/assets/shared/desktop/logo-light.png";

type LogoProps = {
  tone: "dark" | "light";
  eager?: boolean;
};

export function Logo({ tone, eager = false }: LogoProps) {
  return (
    <Link href="/" aria-label="Designo home" className="block shrink-0">
      <Image
        src={tone === "dark" ? logoDark : logoLight}
        alt=""
        width={202}
        height={27}
        loading={eager ? "eager" : "lazy"}
      />
    </Link>
  );
}
