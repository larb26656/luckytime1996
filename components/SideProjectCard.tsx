import Image from "next/image";
import { Button } from "@/components/Button";

export type SideProjectCardProps = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  tags: string[];
  demoHref?: string;
  githubHref?: string;
};

export function SideProjectCard({
  title,
  description,
  imageSrc,
  imageAlt,
  tags,
  demoHref,
  githubHref,
}: SideProjectCardProps) {
  return (
    <article className="flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-shot bg-surface">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 320px"
          className="object-cover object-top"
        />
      </div>

      <h3 className="mt-6 text-label-heading font-display text-ink">{title}</h3>

      {tags.length > 0 ? (
        <ul className="mt-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-sm border border-muted px-2 py-0.5 font-sans text-label text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}

      <p className="mt-3 font-sans text-body text-muted">{description}</p>

      {demoHref || githubHref ? (
        <div className="mt-5 flex items-center">
          {demoHref ? (
            <Button
              href={demoHref}
              variant="ghost"
              className="-ml-4"
              target="_blank"
              rel="noreferrer"
            >
              Live demo
            </Button>
          ) : null}
          {githubHref ? (
            <Button
              href={githubHref}
              variant="ghost"
              className={demoHref ? undefined : "-ml-4"}
              target="_blank"
              rel="noreferrer"
            >
              Github
            </Button>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
