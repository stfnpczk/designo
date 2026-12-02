import { Button } from "@/components/ui/Button";
import { CircledIllustration, type CircleRotation } from "@/components/ui/CircledIllustration";
import { locations, type LocationId } from "@/data/locations";

const circleRotation: Record<LocationId, CircleRotation> = {
  canada: "rotate-90",
  australia: "",
  "united-kingdom": "-rotate-90",
};

export function LocationLinks() {
  return (
    <section aria-labelledby="locations-heading" className="container-page">
      <h2 id="locations-heading" className="sr-only">
        Our locations
      </h2>
      <ul className="grid gap-12 md:gap-20 min-[58rem]:grid-cols-3 min-[58rem]:gap-7.5">
        {locations.map((location) => (
          <li key={location.id} className="flex reveal-on-scroll flex-col items-center text-center">
            <CircledIllustration
              illustration={location.illustration}
              rotation={circleRotation[location.id]}
            />
            <h3 className="mt-12 text-h3 text-dark-grey uppercase">{location.country}</h3>
            <Button href={`/locations#${location.id}`} className="mt-8">
              See location<span className="sr-only"> in {location.country}</span>
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
