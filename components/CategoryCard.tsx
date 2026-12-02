import type { StaticImageData } from "next/image";
import Link from "next/link";

import type { Category } from "@/data/categories";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

type CategoryCardProps = {
  category: Pick<Category, "slug" | "title" | "cardImage">;
  tallDesktopImage?: StaticImageData;
};

export function CategoryCard({ category, tallDesktopImage }: CategoryCardProps) {
  const sources = tallDesktopImage
    ? { ...category.cardImage, desktop: tallDesktopImage }
    : category.cardImage;

  return (
    <Link
      href={`/${category.slug}`}
      className={`group relative isolate grid h-62.5 place-items-center overflow-hidden rounded-card text-center text-white md:h-50 lg:h-77 ${
        tallDesktopImage ? "lg:row-span-2 lg:h-auto" : ""
      }`}
    >
      <ResponsiveImage
        sources={sources}
        alt=""
        sizes="(min-width: 64rem) 541px, (min-width: 48rem) 689px, 327px"
        className="-z-20 motion-safe:transition-[scale] motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-black/50 transition-colors duration-300 group-hover:bg-peach/80 group-focus-visible:bg-peach/80"
      />

      <span>
        <h3 className="text-[1.75rem] leading-9 font-medium tracking-[0.0875rem] uppercase md:text-h2 md:leading-12 md:tracking-[0.125rem]">
          {category.title}
        </h3>
        <span className="mt-3 flex items-center justify-center gap-4 text-button tracking-[0.3125rem] uppercase md:mt-6">
          View projects
          <svg
            aria-hidden="true"
            width="7"
            height="10"
            viewBox="0 0 7 10"
            className="text-peach transition-[color,translate] duration-300 group-hover:text-white group-focus-visible:text-white motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
          >
            <path d="M1 1l4 4-4 4" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </span>
      </span>
    </Link>
  );
}
