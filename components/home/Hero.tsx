import Image from "next/image";

import pattern from "@/assets/home/desktop/bg-pattern-hero-home.svg";
import phone from "@/assets/home/desktop/image-hero-phone.png";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="md:container-page">
      <div className="relative isolate h-210.75 overflow-hidden bg-peach text-center text-white md:rounded-card lg:h-160 lg:text-left">
        <Image
          src={pattern}
          alt=""
          className="absolute top-25.5 left-0 -z-10 max-w-none md:top-25.25 md:left-[10.65625rem] lg:top-0 lg:right-0 lg:left-auto"
        />

        <div className="px-6 pt-20 motion-safe:animate-fade-up md:mx-auto md:max-w-tablet-text md:px-0 md:pt-15 lg:mx-0 lg:box-content lg:max-w-hero-heading lg:pt-36.25 lg:pl-card-inset">
          <h1 className="mx-auto max-w-mobile-text text-h1-mobile md:max-w-none md:text-h1">
            Award-winning custom designs and digital branding solutions
          </h1>
          <p className="mx-auto mt-6 max-w-hero-text text-body-mobile md:mt-7.25 md:text-body lg:mx-0 lg:mt-8">
            With over 10 years in the industry, we are experienced in creating fully responsive
            websites, app design, and engaging brand experiences. Find out more about our services.
          </p>
          <Button href="/about" variant="light" className="mt-6 md:mt-4.75 lg:mt-10">
            Learn more<span className="sr-only"> about Designo</span>
          </Button>
        </div>

        <Image
          src={phone}
          alt="A phone showing a Designo-built website for the FRAME brand"
          loading="eager"
          fetchPriority="high"
          className="absolute top-75.5 left-1/2 -z-10 max-w-none -translate-x-1/2 md:top-71.25 lg:-top-7.75 lg:right-[calc(-4.5625rem-(69.375rem-100%)*0.163)] lg:left-auto lg:translate-x-0"
        />
      </div>
    </section>
  );
}
