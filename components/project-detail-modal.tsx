"use client";

import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import type { Project } from "@/lib/types/project";

interface ProjectDetailModalProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetailModal({
  project,
  open,
  onOpenChange,
}: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-3xl overflow-y-auto p-6 sm:max-w-4xl sm:p-7">
        <DialogHeader className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{project.type}</Badge>
            <Badge variant="secondary">{project.period}</Badge>
            <Badge variant="secondary">{project.teamSize}</Badge>
          </div>
          <DialogTitle className="text-xl leading-8">{project.title}</DialogTitle>
          <DialogDescription className="leading-7">
            {project.description}
          </DialogDescription>
          {project.publicUrl ? (
            <p className="text-sm">
              <a
                href={project.publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4 hover:text-primary/90"
              >
                {project.publicUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </a>
              <span className="sr-only">（新しいタブで開く）</span>
            </p>
          ) : null}
        </DialogHeader>

        <div className="grid gap-3 rounded-xl border border-border/70 bg-muted/35 p-4 text-sm">
          <InfoRow label="役割" value={project.role} />
          <InfoRow label="規模" value={project.scale} />
          <InfoRow label="インパクト" value={project.impact} />
          <InfoRow label="担当フェーズ" value={project.phases.join(" / ")} />
        </div>

        <Separator />

        <section className="space-y-3">
          <h3 className="text-sm font-semibold tracking-wide text-primary/85">課題</h3>
          <ul className="space-y-2 text-sm leading-7 text-muted-foreground">
            {project.challenges.map((challenge) => (
              <li key={challenge} className="list-disc pl-1 ml-5">
                {challenge}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-semibold tracking-wide text-primary/85">
            解決策と成果
          </h3>
          <ul className="space-y-2 text-sm leading-7 text-muted-foreground">
            {project.solutions.map((solution) => (
              <li key={solution} className="list-disc pl-1 ml-5">
                {solution}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-semibold tracking-wide text-primary/85">工夫した点</h3>
          <ul className="space-y-2 text-sm leading-7 text-muted-foreground">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="list-disc pl-1 ml-5">
                {highlight}
              </li>
            ))}
          </ul>
        </section>

        <Separator />

        <section className="space-y-3">
          <h3 className="text-sm font-semibold tracking-wide text-primary/85">
            Tech Stack
          </h3>
          <div className="space-y-3">
            {Object.entries(project.techStack).map(([category, stacks]) => (
              <div key={category} className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {stacks.map((stack) => (
                    <Badge key={stack} variant="secondary" className="font-normal">
                      {stack}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </DialogContent>
    </Dialog>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[96px_1fr] gap-3">
      <span className="text-xs font-semibold tracking-wide text-muted-foreground">
        {label}
      </span>
      <span className="text-sm leading-6 font-medium">{value}</span>
    </div>
  );
}
