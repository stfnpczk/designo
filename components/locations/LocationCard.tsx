import Image from "next/image";

import threeCircles from "@/assets/shared/desktop/bg-pattern-three-circles.svg";
import { ContactLinks } from "@/components/ContactLinks";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import type { Location } from "@/data/locations";

type LocationCardProps = {
  location: Location;
  mapSide: "left" | "right";
  priority?: boolean;
};

export function LocationCard({ location, mapSide, priority = false }: LocationCardProps) {
  const { id, country, office, address, phone, tel, email, map } = location;
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`grid scroll-mt-6 md:container-page md:gap-6 md:px-[calc((100vw-48rem)*0.25)] lg:gap-7.5 lg:px-0 ${
        mapSide === "left" ? "lg:grid-cols-[21.875rem_1fr]" : "lg:grid-cols-[1fr_21.875rem]"
      }`}
    >
      <div
        className={`relative h-80 overflow-hidden md:min-h-81.5 md:rounded-card ${mapSide === "right" ? "lg:order-last" : ""}`}
      >
        <ResponsiveImage
          sources={{ mobile: map.desktop, tablet: map.tablet, desktop: map.desktop }}
          alt={`Map showing the location of the ${office}`}
          sizes="(min-width: 64rem) 350px, (min-width: 48rem) calc(50vw + 19rem), 100vw"
          tabletFrom="30rem"
          priority={priority}
        />
      </div>

      <div className="relative isolate overflow-hidden bg-pale-peach px-6 py-20 text-center md:flex md:min-h-81.5 md:flex-col md:justify-center md:rounded-card md:px-18.75 md:py-0 md:text-left lg:px-[clamp(1.5rem,calc(1.5rem+(100vw-64rem)*71/416),var(--spacing-card-inset))]">
        <Image
          src={threeCircles}
          alt=""
          className="absolute top-0 left-0 -z-10 max-w-none md:top-auto md:bottom-0"
        />

        <h2 id={headingId} className="text-h1-mobile tracking-normal text-peach md:text-h2">
          {country}
        </h2>
        <div className="mt-6 grid gap-6 text-body-mobile wrap-anywhere md:max-w-hero-heading md:grid-cols-2 md:gap-7.5 md:text-body">
          <address className="not-italic">
            <span className="block font-bold">{office}</span>
            {address[0]}
            <br />
            {address[1]}
          </address>
          <address className="not-italic">
            <span className="block font-bold">Contact</span>
            <ContactLinks phone={phone} tel={tel} email={email} />
          </address>
        </div>
      </div>
    </section>
  );
}
