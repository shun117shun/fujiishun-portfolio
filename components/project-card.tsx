import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectIcon } from "@/lib/icons/lucide-map";
import type { Project, ProjectType } from "@/lib/types/project";

const typeStyleMap: Record<ProjectType, string> = {
  本業: "bg-amber-500/10 text-amber-800 dark:text-amber-300",
  副業: "bg-teal-500/10 text-teal-800 dark:text-teal-300",
  個人開発: "bg-rose-500/10 text-rose-800 dark:text-rose-300",
};

interface ProjectCardProps {
  project: Project;
  onSelect?: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const cardInner = (
    <>
      <div className="relative h-40 w-full overflow-hidden border-b border-border/60">
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={`${project.title} のイメージ`}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-amber-50 via-orange-50 to-stone-200 transition-colors duration-300 dark:from-zinc-900 dark:via-zinc-800 dark:to-stone-900">
            <ProjectIcon
              iconName={project.iconName}
              className="size-14 text-stone-500 transition-transform duration-300 group-hover/card:scale-105 dark:text-stone-300"
            />
          </div>
        )}
      </div>

      <CardHeader className="space-y-3 pb-1.5">
        <div className="flex items-center justify-between gap-3">
          <Badge variant="outline" className={typeStyleMap[project.type]}>
            {project.type}
          </Badge>
          <p className="text-xs text-muted-foreground">{project.period}</p>
        </div>
        <CardTitle className="text-base leading-7 tracking-tight">
          {project.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 pb-5">
        <div className="grid gap-2.5 rounded-xl border border-border/70 bg-muted/45 p-3.5 text-sm">
          <MetricRow label="役割" value={project.role} />
          <MetricRow label="規模" value={project.scale} />
          <MetricRow label="インパクト" value={project.impact} />
        </div>

        <p className="line-clamp-2 text-sm leading-7 text-muted-foreground">
          {project.description}
        </p>
      </CardContent>
    </>
  );

  if (!project.publicUrl) {
    return (
      <button
        type="button"
        onClick={() => onSelect?.(project)}
        className="group/card w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-xl"
        aria-label={`${project.title} の詳細を表示`}
      >
        <Card className="surface-card hover-lift h-full border-border/70 pt-0">{cardInner}</Card>
      </button>
    );
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border/70 bg-card text-card-foreground shadow-sm hover-lift">
      <button
        type="button"
        onClick={() => onSelect?.(project)}
        className="group/card w-full min-h-0 flex-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        aria-label={`${project.title} の詳細を表示`}
      >
        <Card className="rounded-none border-0 shadow-none pt-0">{cardInner}</Card>
      </button>
      <a
        href={project.publicUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="border-t border-border/70 bg-muted/30 px-4 py-3 text-center text-xs font-medium text-primary hover:bg-muted/50"
      >
        公開サイトを見る
      </a>
    </div>
  );
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[72px_1fr] items-start gap-2.5 md:grid-cols-[84px_1fr]">
      <span className="text-[11px] font-semibold tracking-wide text-muted-foreground">
        {label}
      </span>
      <span className="text-sm leading-6 font-medium">{value}</span>
    </div>
  );
}
