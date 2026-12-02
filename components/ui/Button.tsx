import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "light" | "peach";

const variants: Record<Variant, string> = {
  light: "bg-white text-dark-grey",
  peach: "bg-peach text-white",
};

function buttonClasses(variant: Variant, className = "") {
  return [
    "inline-flex min-h-14 min-w-38 cursor-pointer items-center justify-center rounded-button px-4 text-button uppercase",
    "transition-colors duration-200 hover:bg-light-peach hover:text-white focus-visible:bg-light-peach focus-visible:text-white",
    variants[variant],
    className,
  ].join(" ");
}

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = CommonProps & { href: string };
type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export function Button(props: LinkButtonProps | NativeButtonProps) {
  if (props.href !== undefined) {
    const { href, variant = "peach", className, children } = props;
    return (
      <Link href={href} className={buttonClasses(variant, className)}>
        {children}
      </Link>
    );
  }

  const { variant = "peach", className, children, type = "button", ...rest } = props;
  return (
    <button type={type} className={buttonClasses(variant, className)} {...rest}>
      {children}
    </button>
  );
}
