import { getImageProps } from "next/image";

import type { ResponsiveSources } from "@/lib/images";

type ResponsiveImageProps = {
  sources: ResponsiveSources;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  tabletFrom?: "30rem" | "48rem";
};

export function ResponsiveImage({
  sources,
  alt,
  sizes,
  className = "",
  priority = false,
  tabletFrom = "48rem",
}: ResponsiveImageProps) {
  const common = {
    alt,
    sizes,
    fill: true,
    loading: priority ? ("eager" as const) : ("lazy" as const),
    fetchPriority: priority ? ("high" as const) : undefined,
  };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: sources.desktop });
  const {
    props: { srcSet: tablet },
  } = getImageProps({ ...common, src: sources.tablet });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, src: sources.mobile });

  return (
    <picture>
      {/* <source> doesn't inherit the <img>'s sizes */}
      <source media="(min-width: 64rem)" srcSet={desktop} sizes={sizes} />
      <source media={`(min-width: ${tabletFrom})`} srcSet={tablet} sizes={sizes} />
      <img {...rest} alt={alt} srcSet={mobile} className={`object-cover ${className}`.trim()} />
    </picture>
  );
}
