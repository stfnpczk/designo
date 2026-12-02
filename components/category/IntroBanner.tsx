import type { StaticImageData } from "next/image";

import patternMobile from "@/assets/shared/mobile/bg-pattern-design-pages-intro-mobile.svg";
import patternTablet from "@/assets/shared/tablet/bg-pattern-design-pages-intro-tablet.svg";
import patternWeb from "@/assets/web-design/desktop/bg-pattern-intro-web.svg";
import patternApp from "@/assets/app-design/desktop/bg-pattern-intro-app.svg";
import patternGraphic from "@/assets/graphic-design/desktop/bg-pattern-intro-graphic.svg";
import type { CategorySlug } from "@/data/categories";

const variants: Record<
  CategorySlug,
  { pattern: StaticImageData; patternClass: string; textClass: string }
> = {
  "web-design": {
    pattern: patternWeb,
    patternClass: "lg:left-58.5",
    textClass: "md:max-w-98",
  },
  "app-design": {
    pattern: patternApp,
    patternClass: "lg:-left-card-inset-tablet",
    textClass: "md:max-w-88",
  },
  "graphic-design": {
    pattern: patternGraphic,
    patternClass: "lg:-left-card-inset-tablet",
    textClass: "md:max-w-88",
  },
};

type IntroBannerProps = {
  slug: CategorySlug;
  title: string;
  description: string;
};

export function IntroBanner({ slug, title, description }: IntroBannerProps) {
  const variant = variants[slug];

  return (
    <div className="md:container-page">
      <div className="relative isolate flex min-h-80 flex-col items-center justify-center overflow-hidden bg-peach px-6 py-10 text-center text-white md:min-h-63 md:rounded-card">
        <picture>
          <source media="(min-width: 64rem)" srcSet={variant.pattern.src} />
          <source media="(min-width: 48rem)" srcSet={patternTablet.src} />
          <img
            src={patternMobile.src}
            alt=""
            width={patternMobile.width}
            height={patternMobile.height}
            className={`absolute top-0 -left-125.25 -z-10 max-w-none md:top-1/2 md:left-[calc(50%+4.515625rem)] md:-translate-1/2 lg:translate-x-0 ${variant.patternClass}`}
          />
        </picture>

        <h1 className="text-h1-mobile motion-safe:animate-fade-up md:text-h1">{title}</h1>
        <p
          className={`mt-6 max-w-mobile-text text-body-mobile motion-safe:animate-fade-up md:text-body ${variant.textClass}`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
