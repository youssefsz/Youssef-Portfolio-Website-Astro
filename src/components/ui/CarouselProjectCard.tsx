import { ImageSkeleton } from "./ImageSkeleton";
import React from "react";
import { cn } from "../../lib/utils";

interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  image: string;
  imageAlt?: string;
  srcSet?: string;
  sizes?: string;
  link?: string;
  className?: string;
  locale?: "en" | "fr";
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  category,
  image,
  imageAlt = title,
  srcSet,
  sizes,
  link,
  className,
  locale = "en",
}) => {
  const labels = locale === "fr" ? { view: "Voir le projet", more: "En savoir plus" } : { view: "View Project", more: "Learn More" };
  return (
    <article
      className={cn(
        "project-card group relative flex h-full w-full min-w-0 max-w-full flex-col overflow-hidden rounded-3xl p-2.5 lift-card",
        className
      )}
    >
      {/* Image Container */}
      <ImageSkeleton className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-secondary">
        <img
          src={image}
          srcSet={srcSet}
          sizes={sizes}
          alt={imageAlt}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          width={640}
          height={400}
          loading="lazy"
          decoding="async"
        />
        <span className="project-card-puck" data-arrow={link ? "external" : "right"} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </ImageSkeleton>

      {/* Content */}
      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-5">
        <div className="category-tag mb-4">
          {category}
        </div>

        <h3 className="mb-2.5 text-[1.3125rem] text-foreground transition-colors duration-200 group-hover:text-accent motion-reduce:transition-none">
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card-link"
              aria-label={`${labels.view}: ${title}`}
            >
              {title}
            </a>
          ) : (
            <a href="#contact" className="project-card-link" aria-label={`${labels.more}: ${title}`}>
              {title}
            </a>
          )}
        </h3>

        <p className="line-clamp-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </article>
  );
};
