"use client";

import { useState } from "react";

import { AboutSection } from "@/components/about-section";
import { ContactForm } from "@/components/contact-form";
import { ProjectDetailModal } from "@/components/project-detail-modal";
import { ProjectGallery } from "@/components/project-gallery";
import { SiteHeader } from "@/components/site-header";
import { ThesisAccordionSection } from "@/components/thesis-accordion-section";
import { SkillSection } from "@/components/skill-section";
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
            ソフトウェアエンジニア · 営業と開発の両立
          </p>
          <h1 className="max-w-3xl text-3xl leading-tight font-bold tracking-tight md:text-5xl md:leading-[1.15]">
            技術の裏付けで、提案から納品・運用まで一気通貫で伴走する
          </h1>
          <p className="max-w-3xl text-[15px] leading-8 text-muted-foreground md:text-lg md:leading-8">
            開発の実装力と、プリセールス・受注・調整の現場経験を両立するエンジニアとして、
            顧客課題の整理から運用改善まで成果に直結する形で推進します。
          </p>
        </section>

        <AboutSection />

        <ThesisAccordionSection />

        <ProjectGallery onSelectProject={setSelectedProject} />

        <SkillSection />

        <section
          id="contact"
          className="surface-card scroll-mt-24 space-y-4 rounded-2xl border px-6 py-7 md:px-8"
        >
          <h2 className="text-lg font-semibold md:text-xl">Contact</h2>
          <ContactForm />
        </section>

        <footer className="space-y-4 border-t border-border/70 pt-8 text-xs text-muted-foreground">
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
