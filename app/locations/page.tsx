import type { Metadata } from "next";

import { CallToAction } from "@/components/layout/CallToAction";
import { LocationCard } from "@/components/locations/LocationCard";
import { locations } from "@/data/locations";

export const metadata: Metadata = {
  title: "Locations",
  description:
    "Designo offices in Canada, Australia and the United Kingdom: addresses, phone numbers and email.",
};

export default function LocationsPage() {
  return (
    <>
      <h1 className="sr-only">Our locations</h1>
      <div className="flex flex-col gap-10 md:gap-30 lg:gap-8">
        {locations.map((location, index) => (
          <LocationCard
            key={location.id}
            location={location}
            mapSide={index % 2 === 0 ? "right" : "left"}
            priority={index === 0}
          />
        ))}
      </div>

      <div className="mt-30 lg:mt-40">
        <CallToAction />
      </div>
    </>
  );
}
