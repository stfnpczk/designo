import type { StaticImageData } from "next/image";

type MaskIconProps = {
  icon: StaticImageData;
  className?: string;
};

export function MaskIcon({ icon, className = "" }: MaskIconProps) {
  return (
    <span
      aria-hidden="true"
      className={`block bg-current forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none ${className}`}
      style={{
        width: icon.width,
        height: icon.height,
        mask: `url(${icon.src}) center / contain no-repeat`,
      }}
    />
  );
}
