import Image from "next/image";

import patternDesktop from "@/assets/about/desktop/bg-pattern-hero-about-desktop.svg";
import patternMobile from "@/assets/about/mobile/bg-pattern-hero-about-mobile.svg";
import heroDesktop from "@/assets/about/desktop/image-about-hero.jpg";
import heroTablet from "@/assets/about/tablet/image-about-hero.jpg";
import heroMobile from "@/assets/about/mobile/image-about-hero.jpg";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function AboutHero() {
  return (
    <section className="md:container-page">
      <div className="relative isolate overflow-hidden bg-peach text-center text-white md:rounded-card lg:grid lg:min-h-120 lg:grid-cols-[1fr_42.84%] lg:text-left">
        <Image
          src={patternMobile}
          alt=""
          className="absolute top-45 -left-125.25 -z-10 max-w-none md:hidden"
        />
        <Image
          src={patternDesktop}
          alt=""
          className="absolute -top-27.5 -left-30.5 -z-10 hidden max-w-none md:block lg:-top-40 lg:left-0"
        />

        <div className="relative h-80 lg:order-last lg:h-auto">
          <ResponsiveImage
            sources={{ mobile: heroMobile, tablet: heroTablet, desktop: heroDesktop }}
            alt=""
            sizes="(min-width: 64rem) 476px, (min-width: 48rem) 689px, 100vw"
            priority
            tabletFrom="30rem"
          />
        </div>

        <div className="px-6 py-20 motion-safe:animate-fade-up max-md:mx-auto max-md:box-content max-md:max-w-mobile-text md:px-card-inset-tablet md:py-16 lg:flex lg:flex-col lg:justify-center lg:py-16 lg:pr-6 lg:pl-card-inset">
          <h1 className="text-h1-mobile md:text-h1">About Us</h1>
          <p className="mt-6 text-body-mobile md:mx-auto md:mt-8 md:max-w-tablet-text md:text-body lg:mx-0 lg:max-w-114.5">
            Founded in 2010, we are a creative agency that produces lasting results for our clients.
            We’ve partnered with many startups, corporations, and nonprofits alike to craft designs
            that make real impact. We’re always looking forward to creating brands, products, and
            digital experiences that connect with our clients’ audiences.
          </p>
        </div>
      </div>
    </section>
  );
}
