import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type Project } from "@/data/site";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, image, cover } = project;

  return (
    <Card data-tilt-card className="flex h-full flex-col overflow-hidden">
      <CardHeader className="p-0">
        <a
          href={project.live ?? project.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${title}`}
        >
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              width={1200}
              height={675}
              className="aspect-video w-full object-cover object-top"
            />
          ) : (
            cover && <Cover title={title} {...cover} />
          )}
        </a>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col border-t border-white/5 bg-background/50 p-5">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-xl font-medium tracking-tight">
            {title}
          </CardTitle>
          <span className="whitespace-nowrap rounded-full border border-input px-2.5 py-1 text-xs text-muted-foreground">
            {project.status}
          </span>
        </div>
        <span className="mt-1 text-sm text-primary">{project.kind}</span>
        <p className="mt-3 tracking-tight text-muted-foreground">
          {project.description}
        </p>
        <p className="mt-4 text-xs text-muted-foreground">
          {project.stack.join(" · ")}
        </p>
        <div className="mt-auto flex items-center gap-5 pt-5 text-sm">
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-primary"
          >
            <Github className="h-4 w-4" /> Repository
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-primary"
            >
              Live site <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

/** Drawn cover for projects with no screenshot to show. */
function Cover({
  title,
  icon: Icon,
  lines,
}: NonNullable<Project["cover"]> & { title: string }) {
  return (
    <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-primary/25 via-primary/5 to-secondary/20 p-6">
      <Icon
        aria-hidden
        strokeWidth={0.75}
        className="absolute -bottom-8 -right-6 h-56 w-56 text-primary/20"
      />
      <span className="clash-grotesk text-gradient text-5xl font-semibold xl:text-7xl">
        {title}
      </span>
      <span className="relative text-sm tracking-tight text-slate-300">
        {lines.join("  →  ")}
      </span>
    </div>
  );
}
