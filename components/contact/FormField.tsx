import Image from "next/image";

import errorIcon from "@/assets/contact/desktop/icon-error.svg";

type FormFieldProps = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea";
  autoComplete?: string;
  required?: boolean;
  maxLength: number;
  defaultValue?: string;
  error?: string;
  longError?: boolean;
};

const controlClasses = [
  "block w-full border-b border-white bg-transparent pb-2.75 pl-3.5 md:pl-6 lg:pl-4",
  // 16px on touch screens so iOS doesn't zoom in on focus
  "text-[0.9375rem] leading-6.5 font-medium text-white caret-white placeholder:text-white/50 pointer-coarse:text-[1rem]",
  "outline-hidden transition-shadow duration-200 focus:shadow-[0_2px_0_var(--color-white)]",
  "autofill:shadow-[inset_0_0_0_100vmax_var(--color-peach)] autofill:focus:shadow-[inset_0_0_0_100vmax_var(--color-peach),0_2px_0_var(--color-white)]",
  "autofill:[-webkit-text-fill-color:var(--color-white)]",
].join(" ");

export function FormField({
  name,
  label,
  type,
  autoComplete,
  required = false,
  maxLength,
  defaultValue,
  error,
  longError = false,
}: FormFieldProps) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const errorPadding = error ? (longError ? "pr-4 md:pr-54" : "pr-32") : "pr-4";

  const shared = {
    id,
    name,
    placeholder: label,
    maxLength,
    defaultValue,
    required,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
  };

  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {type === "textarea" ? (
        <textarea {...shared} className={`${controlClasses} ${errorPadding} h-25.5 resize-none`} />
      ) : (
        <input
          {...shared}
          type={type}
          autoComplete={autoComplete}
          {...(type === "email" && {
            spellCheck: false,
            autoCapitalize: "none",
            autoCorrect: "off",
          })}
          className={`${controlClasses} ${errorPadding} h-9.5`}
        />
      )}
      {error && (
        <p
          id={errorId}
          className={`pointer-events-none absolute top-px right-2 flex items-center gap-2.25 text-xs leading-6.5 italic ${
            longError ? "max-md:static max-md:mt-1 max-md:justify-end max-md:pr-2" : ""
          }`}
        >
          {error}
          <Image src={errorIcon} alt="" className="shrink-0" />
        </p>
      )}
    </div>
  );
}
