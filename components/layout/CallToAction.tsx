import Image from "next/image";

import pattern from "@/assets/shared/desktop/bg-pattern-call-to-action.svg";
import { Button } from "@/components/ui/Button";

export function CallToAction() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-[linear-gradient(to_bottom,transparent_calc(100%-11.8125rem),var(--color-black)_calc(100%-11.8125rem))] md:bg-[linear-gradient(to_bottom,transparent_calc(100%-5.375rem),var(--color-black)_calc(100%-5.375rem))] lg:bg-[linear-gradient(to_bottom,transparent_calc(100%-4.5rem),var(--color-black)_calc(100%-4.5rem))]"
    >
      <div className="relative isolate container-page overflow-hidden rounded-card bg-peach px-6 py-16 text-center text-white md:px-14 md:py-14.25 lg:flex lg:h-73 lg:items-center lg:justify-between lg:px-24 lg:py-0 lg:text-left">
        <Image
          src={pattern}
          alt=""
          className="pointer-events-none absolute top-1/2 -left-60 -z-10 max-w-none -translate-y-1/2 md:-left-5 lg:right-0 lg:left-auto"
        />

        <div className="max-md:mx-auto max-md:max-w-mobile-text lg:max-w-114.75">
          <h2
            id="cta-heading"
            className="mx-auto text-h1-mobile md:max-w-83.75 md:text-[2.5rem] md:leading-10 lg:mx-0 lg:max-w-67"
          >
            Let&apos;s talk about your project
          </h2>
          <p className="mt-4 text-body-mobile md:mx-auto md:max-w-tablet-text md:text-body lg:mx-0">
            Ready to take it to the next level? Contact us today and find out how our expertise can
            help your business grow.
          </p>
        </div>

        <Button href="/contact" variant="light" className="mt-8 lg:mt-0">
          Get in touch
        </Button>
      </div>
    </section>
  );
}
