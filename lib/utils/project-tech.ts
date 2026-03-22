import {
  SKILL_CATEGORIES,
  projectMatchesSkill,
  type SkillCategoryId,
} from "@/lib/data/skill-categories";
import type { Project } from "@/lib/types/project";

export type SkillSelection = Readonly<Record<SkillCategoryId, ReadonlySet<string>>>;

/** いずれのカテゴリにも選択がなければ true。各カテゴリで選んだスキルは OR、カテゴリ間は AND */
export function projectMatchesSkillSelection(
  project: Project,
  selectedByCategory: SkillSelection,
): boolean {
  for (const cat of SKILL_CATEGORIES) {
    const selected = selectedByCategory[cat.id];
    if (!selected || selected.size === 0) continue;
    const anyInCategory = [...selected].some((skill) => projectMatchesSkill(project, skill));
    if (!anyInCategory) return false;
  }
  return true;
}

export function emptySkillSelection(): Record<SkillCategoryId, Set<string>> {
  return Object.fromEntries(
    SKILL_CATEGORIES.map((c) => [c.id, new Set<string>()]),
  ) as Record<SkillCategoryId, Set<string>>;
}
