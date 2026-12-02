import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CategoryCard } from "@/components/CategoryCard";
import { IntroBanner } from "@/components/category/IntroBanner";
import { CallToAction } from "@/components/layout/CallToAction";
import { ProjectCard } from "@/components/category/ProjectCard";
import { Leaf } from "@/components/ui/Leaf";
import { categories, getCategory, getOtherCategories } from "@/data/categories";

// Unknown slugs get a real 404 status
export const ensureStatic = "navigation";
// Params are read outside <Suspense> on purpose, for the 404
export const instant = false;

// Cards already in view on load skip the animation
function revealClass(index: number) {
  if (index >= 3) return "reveal-on-scroll";
  if (index === 2) return "max-lg:reveal-on-scroll";
  if (index === 1) return "max-md:reveal-on-scroll";
  return "";
}

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[category]">): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return {};
  return { title: category.title, description: category.description };
}

export default async function CategoryPage({ params }: PageProps<"/[category]">) {
  const category = getCategory((await params).category);
  if (!category) notFound();

  return (
    <div className="relative isolate overflow-x-clip">
      <Leaf className="top-31.5 left-0" />

      <IntroBanner slug={category.slug} title={category.title} description={category.description} />

      <section
        aria-labelledby="projects-heading"
        className="container-page mt-24 md:mt-30 lg:mt-40"
      >
        <h2 id="projects-heading" className="sr-only">
          Projects
        </h2>
        <div className="grid gap-10 md:gap-8 lg:grid-cols-3 lg:gap-x-7.5">
          {category.projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              priority={index === 0}
              className={revealClass(index)}
            />
          ))}
        </div>
      </section>

      <section
        aria-labelledby="services-heading"
        className="container-page mt-24 md:mt-30 lg:mt-40"
      >
        <h2 id="services-heading" className="sr-only">
          Other services
        </h2>
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-x-7.5">
          {getOtherCategories(category.slug).map((other) => (
            <CategoryCard key={other.slug} category={other} />
          ))}
        </div>
      </section>

      <div className="mt-24 md:mt-30 lg:mt-40">
        <CallToAction />
      </div>
    </div>
  );
}
