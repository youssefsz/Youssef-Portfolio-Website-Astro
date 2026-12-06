import { ImageSkeleton } from "./ImageSkeleton";
import React from "react";
import { TestimonialTrigger } from "./TestimonialTrigger";
import { cn } from "../../lib/utils";
import type { Testimonial } from "../../data/testimonials";

interface CarouselTestimonialCardProps extends Testimonial {
  className?: string;
  triggerLabel: string;
  onActivate: React.MouseEventHandler<HTMLButtonElement>;
}

export const CarouselTestimonialCard: React.FC<CarouselTestimonialCardProps> = ({
  img,
  name,
  project,
  text,
  rating,
  className,
  triggerLabel,
  onActivate,
}) => {
  return (
    <figure
      className={cn(
        "lift-card group relative h-full w-full min-w-0 max-w-full cursor-pointer overflow-hidden rounded-3xl p-5 sm:p-6",
        className
      )}
    >
      
      <figcaption className="flex min-w-0 flex-row items-center gap-3">
        <ImageSkeleton as="span" className="h-11 w-11 shrink-0 rounded-full bg-muted">
          <img
            className="h-full w-full rounded-full object-cover"
            alt={name}
            src={typeof img === 'string' ? img : img.src}
            width={40}
            height={40}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff`;
            }}
          />
        </ImageSkeleton>
        <div className="flex min-w-0 flex-col">
          <span className="break-words text-base font-semibold leading-tight text-foreground tracking-tight">
            {name}
          </span>
          <p className="break-words text-xs font-medium text-muted-foreground">{project}</p>
        </div>
      </figcaption>
      <div className="mt-3 flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
            <svg
                key={i}
                className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? "text-amber-600" : "text-foreground/20"}`}
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 22 20"
            >
                <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
            </svg>
        ))}
      </div>
      <blockquote className="mt-4 break-words text-[0.9375rem] leading-relaxed text-foreground/85 [overflow-wrap:anywhere]">{text}</blockquote>
      <TestimonialTrigger label={triggerLabel} onClick={onActivate} />
    </figure>
  );
};
