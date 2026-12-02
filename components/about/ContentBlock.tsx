import Image from "next/image";

import threeCircles from "@/assets/shared/desktop/bg-pattern-three-circles.svg";
import twoCircles from "@/assets/shared/desktop/bg-pattern-two-circles.svg";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import type { ResponsiveSources } from "@/lib/images";

type ContentBlockProps = {
  headingId: string;
  title: string;
  paragraphs: string[];
  images: ResponsiveSources;
  imageSide: "left" | "right";
  desktopPattern: "three-circles" | "two-circles";
  staticOnDesktop?: boolean;
};

export function ContentBlock({
  headingId,
  title,
  paragraphs,
  images,
  imageSide,
  desktopPattern,
  staticOnDesktop = false,
}: ContentBlockProps) {
  const twoCirclesOnDesktop = desktopPattern === "two-circles";

  return (
    <section aria-labelledby={headingId} className="md:container-page">
      <div
        className={`relative isolate overflow-clip bg-pale-peach text-center md:rounded-card lg:grid lg:min-h-160 lg:text-left ${
          imageSide === "left" ? "lg:grid-cols-[42.84%_1fr]" : "lg:grid-cols-[1fr_42.84%]"
        }`}
      >
        <Image
          src={threeCircles}
          alt=""
          className={`absolute top-80 left-0 -z-10 max-w-none md:top-27 md:left-[calc(50%-15.65625rem)] lg:top-14 lg:left-82.5 ${
            twoCirclesOnDesktop ? "lg:hidden" : ""
          }`}
        />
        {twoCirclesOnDesktop && (
          <Image
            src={twoCircles}
            alt=""
            className="absolute bottom-0 left-0 -z-10 hidden max-w-none lg:block"
          />
        )}

        <div className={`relative h-80 lg:h-auto ${imageSide === "right" ? "lg:order-last" : ""}`}>
          <ResponsiveImage
            sources={images}
            alt=""
            sizes="(min-width: 64rem) 476px, (min-width: 48rem) 689px, 100vw"
            tabletFrom="30rem"
          />
        </div>

        <div
          className={`${staticOnDesktop ? "max-lg:reveal-on-scroll" : "reveal-on-scroll"} min-h-96.25 px-6 pt-20 pb-20 max-md:mx-auto max-md:box-content max-md:max-w-mobile-text md:min-h-104 md:px-card-inset-tablet md:pt-17 md:pb-16 lg:flex lg:min-h-0 lg:flex-col lg:justify-center lg:px-card-inset lg:py-16`}
        >
          <h2 id={headingId} className="text-h1-mobile tracking-normal text-peach md:text-h2">
            {title}
          </h2>
          <div className="mt-6 space-y-6.25 text-body-mobile md:mx-auto md:max-w-tablet-text md:space-y-6.5 md:text-body lg:mx-0 lg:max-w-none">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
