import Image from "next/image";

import type { Project } from "@/data/categories";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
  className?: string;
};

export function ProjectCard({ project, priority = false, className = "" }: ProjectCardProps) {
  return (
    <article
      className={`group relative isolate cursor-pointer overflow-hidden rounded-card bg-pale-peach text-center md:grid md:grid-cols-[21.1875rem_1fr] md:items-center lg:block ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-peach opacity-0 transition-opacity duration-600 ease-out group-hover:opacity-100 group-hover:duration-400"
      />
      <Image
        src={project.image}
        alt=""
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        sizes="(min-width: 64rem) 350px, (min-width: 48rem) 339px, calc(100vw - 3rem)"
        className="aspect-327/320 w-full object-cover md:aspect-339/310 lg:aspect-350/320"
      />
      <div className="p-8 md:py-0 lg:py-8">
        <h3 className="text-h3 wrap-anywhere text-peach uppercase transition-colors duration-600 ease-out group-hover:text-white group-hover:delay-75 group-hover:duration-400">
          {project.title}
        </h3>
        <p className="mt-4 transition-colors duration-600 ease-out group-hover:text-white group-hover:delay-75 group-hover:duration-400">
          {project.description}
        </p>
      </div>
    </article>
  );
}
