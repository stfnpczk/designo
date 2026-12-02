import type { StaticImageData } from "next/image";

import passionate from "@/assets/home/desktop/illustration-passionate.svg";
import resourceful from "@/assets/home/desktop/illustration-resourceful.svg";
import friendly from "@/assets/home/desktop/illustration-friendly.svg";
import { CircledIllustration, type CircleRotation } from "@/components/ui/CircledIllustration";

const values: {
  title: string;
  text: string;
  illustration: StaticImageData;
  circleRotation: CircleRotation;
}[] = [
  {
    title: "Passionate",
    text: "Each project starts with an in-depth brand research to ensure we only create products that serve a purpose. We merge art, design, and technology into exciting new solutions.",
    illustration: passionate,
    circleRotation: "",
  },
  {
    title: "Resourceful",
    text: "Everything that we do has a strategic purpose. We use an agile approach in all of our projects and value customer collaboration. It guarantees superior results that fulfill our clients’ needs.",
    illustration: resourceful,
    circleRotation: "-rotate-90",
  },
  {
    title: "Friendly",
    text: "We are a group of enthusiastic folks who know how to put people first. Our success depends on our customers, and we strive to give them the best experience a company can provide.",
    illustration: friendly,
    circleRotation: "rotate-90",
  },
];

export function Values() {
  return (
    <section aria-labelledby="values-heading" className="container-page">
      <h2 id="values-heading" className="sr-only">
        Our values
      </h2>
      <ul className="grid gap-20 md:gap-8 lg:grid-cols-3 lg:gap-7.5">
        {values.map(({ title, text, illustration, circleRotation }) => (
          <li
            key={title}
            className="flex reveal-on-scroll flex-col items-center text-center md:flex-row md:gap-12 md:text-left lg:flex-col lg:gap-0 lg:text-center"
          >
            <CircledIllustration illustration={illustration} rotation={circleRotation} />
            <div className="mt-12 md:mt-0 lg:mt-12">
              <h3 className="text-h3 uppercase">{title}</h3>
              <p className="mt-8 md:mt-4 lg:mt-8">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
