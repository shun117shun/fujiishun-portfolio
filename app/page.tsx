"use client";

import { useState } from "react";

import { ContactForm } from "@/components/contact-form";
import { ProjectDetailModal } from "@/components/project-detail-modal";
import { ProjectCard } from "@/components/project-card";
import { SiteHeader } from "@/components/site-header";
import { SkillSection } from "@/components/skill-section";
import { projects } from "@/lib/data/projects";
import { profile } from "@/lib/data/profile";
import type { Project } from "@/lib/types/project";

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <main className="min-h-screen bg-background/80">
      <SiteHeader />

      <div className="mx-auto max-w-6xl space-y-20 px-6 py-14 md:px-10 md:py-20">
        <section className="fade-in-up space-y-6 scroll-mt-24" id="hero">
          <p className="text-sm font-semibold tracking-[0.18em] text-primary/80">
            FULL-STACK BRIDGE SE
          </p>
          <h1 className="max-w-3xl text-3xl leading-tight font-bold tracking-tight md:text-5xl md:leading-[1.15]">
            技術×ビジネス提案でプロジェクトを成功に導く
          </h1>
          <p className="max-w-3xl text-[15px] leading-8 text-muted-foreground md:text-lg md:leading-8">
            フルスタック開発の実装力と、提案・受注・マネジメントの現場経験を
            両立。課題定義から運用改善まで一気通貫で伴走し、成果に直結する
            プロジェクト推進を行います。
          </p>
        </section>

        <section
          id="about"
          className="surface-card fade-in-up-delay scroll-mt-24 space-y-4 rounded-2xl border px-6 py-7 md:px-8"
        >
          <h2 className="text-lg font-semibold md:text-xl">About</h2>
          <p className="max-w-4xl text-sm leading-7 text-muted-foreground md:text-base md:leading-8">
            {profile.summary}
          </p>
        </section>

        <section id="projects" className="space-y-7 scroll-mt-24">
          <div className="flex flex-col gap-2">
            <h2 className="text-lg font-semibold md:text-xl">Project Gallery</h2>
            <p className="text-sm leading-7 text-muted-foreground">
              役割・規模・インパクトを軸に、成果が伝わるプロジェクト実績を掲載
            </p>
          </div>
          <div className="grid gap-5 md:gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </section>

        <SkillSection />

        <section
          id="contact"
          className="surface-card scroll-mt-24 space-y-4 rounded-2xl border px-6 py-7 md:px-8"
        >
          <h2 className="text-lg font-semibold md:text-xl">Contact</h2>
          <ContactForm />
        </section>

        <footer className="border-t border-border/70 pt-8 text-xs text-muted-foreground">
          <p>
            {profile.name} / {profile.title} / {profile.location}
          </p>
        </footer>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      />
    </main>
  );
}
