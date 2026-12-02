import type { Metadata } from "next";

import webDesignTall from "@/assets/home/desktop/image-web-design-large.jpg";
import { CategoryCard } from "@/components/CategoryCard";
import { CallToAction } from "@/components/layout/CallToAction";
import { Hero } from "@/components/home/Hero";
import { Values } from "@/components/home/Values";
import { Leaf } from "@/components/ui/Leaf";
import { categories } from "@/data/categories";

export const metadata: Metadata = {
  title: { absolute: "Home | Designo" },
  description:
    "Designo crafts responsive websites, app designs and brand experiences. Over 10 years of award-winning custom design and digital branding.",
};

export default function Home() {
  return (
    <div className="relative isolate overflow-x-clip">
      <Leaf className="top-80 left-0" />
      <Leaf className="top-[107.75rem] right-0 rotate-180" />

      <Hero />

      <section aria-labelledby="services-heading" className="container-page mt-30 lg:mt-40">
        <h2 id="services-heading" className="sr-only">
          Our services
        </h2>
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-x-7.5">
          {categories.map((category) => (
            <CategoryCard
              key={category.slug}
              category={category}
              tallDesktopImage={category.slug === "web-design" ? webDesignTall : undefined}
            />
          ))}
        </div>
      </section>

      <div className="mt-30 lg:mt-40">
        <Values />
      </div>

      <div className="mt-30.25 md:mt-16.75 lg:mt-40">
        <CallToAction />
      </div>
    </div>
  );
}
