import type { Metadata } from "next";
import Image from "next/image";

import patternDesktop from "@/assets/contact/desktop/bg-pattern-hero-desktop.svg";
import patternMobile from "@/assets/contact/mobile/bg-pattern-hero-contact-mobile.svg";
import { ContactForm } from "@/components/contact/ContactForm";
import { LocationLinks } from "@/components/LocationLinks";
import { Leaf } from "@/components/ui/Leaf";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Ready to take it to the next level? Tell Designo about your project or idea and find out how we can help your business grow.",
};

export default function ContactPage() {
  return (
    <div className="relative isolate overflow-clip pb-30 lg:pb-40">
      <Leaf className="top-182.5 left-[calc(50%-17.875rem)]" />

      <section aria-labelledby="contact-heading" className="md:container-page">
        <div className="relative isolate overflow-hidden bg-peach px-6 py-18 text-white md:rounded-card md:px-card-inset-tablet md:py-17.75 lg:flex lg:h-120 lg:items-center lg:justify-between lg:gap-8 lg:py-0 lg:pr-24 lg:pl-card-inset">
          <Image
            src={patternMobile}
            alt=""
            className="absolute top-0 -left-23 -z-10 max-w-none md:hidden"
          />
          <Image
            src={patternDesktop}
            alt=""
            className="absolute -top-20.75 -left-30.5 -z-10 hidden max-w-none md:block lg:-top-40 lg:left-0"
          />

          <div className="text-center motion-safe:animate-fade-up max-md:mx-auto max-md:max-w-mobile-text md:mx-auto md:max-w-tablet-text md:text-left lg:mx-0 lg:mb-6.5 lg:max-w-hero-heading">
            <h1 id="contact-heading" className="text-h1-mobile md:text-h1">
              Contact Us
            </h1>
            <p className="mt-6 text-body-mobile md:mt-8 md:text-body lg:max-w-hero-text">
              Ready to take it to the next level? Let&apos;s talk about your project or idea and
              find out how we can help your business grow. If you are looking for unique digital
              experiences that&apos;s relatable to your users, drop us a line.
            </p>
          </div>

          <div className="mt-12 max-md:mx-auto max-md:max-w-mobile-text md:mx-auto md:mt-10 md:max-w-tablet-text lg:mx-0 lg:mt-0 lg:w-95 lg:max-w-none lg:shrink-0">
            <ContactForm labelledBy="contact-heading" />
          </div>
        </div>
      </section>

      <div className="mt-30 lg:mt-40">
        <LocationLinks />
      </div>
    </div>
  );
}
