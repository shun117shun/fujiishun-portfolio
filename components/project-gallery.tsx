"use client";

import { useMemo, useState } from "react";

import { ProjectCard } from "@/components/project-card";
import { SKILL_CATEGORIES, type SkillCategoryId } from "@/lib/data/skill-categories";
import { projects } from "@/lib/data/projects";
import type { Project, ProjectType } from "@/lib/types/project";
import {
  emptySkillSelection,
  projectMatchesSkillSelection,
} from "@/lib/utils/project-tech";

const TYPE_ORDER: ProjectType[] = ["本業", "副業", "個人開発"];

const typeChipActive: Record<ProjectType, string> = {
  本業: "border-amber-500/50 bg-amber-500/15 text-amber-900 dark:text-amber-200",
  副業: "border-teal-500/50 bg-teal-500/15 text-teal-900 dark:text-teal-200",
  個人開発: "border-rose-500/50 bg-rose-500/15 text-rose-900 dark:text-rose-200",
};

type FilterKey = "all" | ProjectType;

const filterLabels: { key: FilterKey; label: string }[] = [
  { key: "all", label: "すべて" },
  ...TYPE_ORDER.map((t) => ({ key: t, label: t })),
];

interface ProjectGalleryProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectGallery({ onSelectProject }: ProjectGalleryProps) {
  const [typeFilter, setTypeFilter] = useState<FilterKey>("all");
  const [selectedSkills, setSelectedSkills] = useState(() => emptySkillSelection());

  const filteredProjects = useMemo(() => {
    let list = typeFilter === "all" ? projects : projects.filter((p) => p.type === typeFilter);
    const hasSkillFilter = SKILL_CATEGORIES.some((c) => selectedSkills[c.id].size > 0);
    if (hasSkillFilter) {
      list = list.filter((p) => projectMatchesSkillSelection(p, selectedSkills));
    }
    return list;
  }, [typeFilter, selectedSkills]);

  function toggleSkill(categoryId: SkillCategoryId, skill: string) {
    setSelectedSkills((prev) => {
      const next = { ...prev, [categoryId]: new Set(prev[categoryId]) };
      if (next[categoryId].has(skill)) next[categoryId].delete(skill);
      else next[categoryId].add(skill);
      return next;
    });
  }

  function clearSkillFilter() {
    setSelectedSkills(emptySkillSelection());
  }

  const anySkillSelected = SKILL_CATEGORIES.some((c) => selectedSkills[c.id].size > 0);

  const chipBase =
    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  const chipInactive =
    "border-border/80 bg-background/60 text-muted-foreground hover:bg-muted/50 hover:text-foreground";
  const chipTechActive =
    "border-primary/55 bg-primary/14 text-foreground ring-1 ring-primary/25";

  return (
    <section id="projects" className="space-y-7 scroll-mt-24">
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold md:text-xl">プロジェクト</h2>
        <p className="text-sm leading-7 text-muted-foreground">
          課題・打ち手・成果が読めるよう整理した、本業・副業・個人開発の実績です。種別とスキルで絞り込めます。
        </p>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-medium tracking-wide text-muted-foreground">種別</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="プロジェクト種別で絞り込み">
          {filterLabels.map(({ key, label }) => {
            const isActive = typeFilter === key;
            const inactive = chipInactive;
            const allActive = "border-primary/50 bg-primary/12 text-foreground";
            let activeClass = allActive;
            if (key !== "all") {
              activeClass = typeChipActive[key];
            }
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isActive}
                className={`${chipBase} ${isActive ? activeClass : inactive}`}
                onClick={() => {
                  setTypeFilter(key);
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium tracking-wide text-muted-foreground">スキル</p>
          {anySkillSelected ? (
            <button
              type="button"
              onClick={clearSkillFilter}
              className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
            >
              スキルの選択をクリア
            </button>
          ) : null}
        </div>
        <p className="text-[11px] leading-relaxed text-muted-foreground md:text-xs">
          スキルセクションと同じ4分類です。同一カテゴリ内はいずれかに該当すれば表示（OR）。複数カテゴリで選ぶと、それぞれのカテゴリで少なくとも1つに該当するプロジェクトだけが表示されます（カテゴリ間は AND）。
        </p>
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.id} className="space-y-2">
            <p className="text-[11px] font-medium text-muted-foreground md:text-xs">{category.title}</p>
            <div
              className="flex max-h-[min(28vh,180px)] flex-wrap gap-2 overflow-y-auto pr-1 md:max-h-none md:overflow-visible"
              role="group"
              aria-label={`${category.title}のスキルで絞り込み`}
            >
              {category.skills.map((skill) => {
                const isActive = selectedSkills[category.id].has(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={isActive}
                    className={`${chipBase} ${isActive ? chipTechActive : chipInactive}`}
                    onClick={() => {
                      toggleSkill(category.id, skill);
                    }}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-muted-foreground" aria-live="polite">
        {filteredProjects.length} 件を表示
      </p>

      <div className="grid gap-5 md:gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={onSelectProject}
          />
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <p className="text-sm text-muted-foreground">該当するプロジェクトがありません。</p>
      ) : null}
    </section>
  );
}
