import type { Project } from "@/lib/types/project";

export type SkillCategoryId = "backend" | "frontend" | "infra" | "proposal";

export const SKILL_CATEGORIES: readonly {
  id: SkillCategoryId;
  title: string;
  skills: readonly string[];
}[] = [
  {
    id: "backend",
    title: "バックエンド / 言語",
    skills: ["C#/.NET", "Java", "SQL"],
  },
  {
    id: "frontend",
    title: "フロントエンド",
    skills: ["React", "Next.js", "Vue", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "infra",
    title: "インフラ / DevOps",
    skills: ["Docker", "GitHub Actions", "さくらクラウド", "Nginx", "PostgreSQL"],
  },
  {
    id: "proposal",
    title: "提案・推進・運用",
    skills: ["要件定義", "プリセールス", "提案書作成", "進行管理", "運用改善"],
  },
] as const;

function allTechStrings(project: Project): string[] {
  return Object.values(project.techStack).flat();
}

function projectText(project: Project): string {
  return [
    project.role,
    ...project.phases,
    project.description,
    ...project.challenges,
    ...project.solutions,
    ...project.highlights,
  ].join("\n");
}

/** スキルラベル（SKILL_CATEGORIES 内の文字列）にプロジェクトが該当するか */
export function projectMatchesSkill(project: Project, skill: string): boolean {
  const tech = allTechStrings(project);
  const techLower = tech.map((s) => s.toLowerCase());
  const blob = projectText(project);

  switch (skill) {
    case "C#/.NET":
      return tech.some((s) => {
        const u = s.toLowerCase();
        if (u.includes("vba")) return false;
        return (
          u.includes("c#") ||
          u.includes(".net") ||
          u.includes("entity framework") ||
          u.includes("asp.net") ||
          u.includes("vb.net") ||
          u.includes("razor")
        );
      });
    case "Java":
      return tech.some((s) => {
        const u = s.toLowerCase();
        return u.includes("java") && !u.includes("javascript");
      });
    case "SQL":
      return tech.some((s) => {
        const u = s.toLowerCase();
        return (
          u.includes("postgresql") ||
          u.includes("mysql") ||
          u.includes("sqlite") ||
          u.includes("sql server") ||
          /\bmssql\b/i.test(s)
        );
      });
    case "React":
      return techLower.some((u) => u.includes("react"));
    case "Next.js":
      return techLower.some((u) => u.includes("next.js") || u.includes("nextjs"));
    case "Vue":
      return techLower.some((u) => u.includes("vue"));
    case "TypeScript":
      return techLower.some((u) => u.includes("typescript"));
    case "Tailwind CSS":
      return techLower.some((u) => u.includes("tailwind"));
    case "Docker":
      return techLower.some((u) => u.includes("docker"));
    case "GitHub Actions":
      return techLower.some((u) => u.includes("github actions"));
    case "さくらクラウド":
      return tech.some(
        (s) => s.includes("さくら") || /conoha|cono\s*ha/i.test(s),
      );
    case "Nginx":
      return techLower.some((u) => u.includes("nginx"));
    case "PostgreSQL":
      return techLower.some((u) => u.includes("postgresql"));
    case "要件定義":
      return project.phases.includes("要件定義");
    case "プリセールス":
      return project.role.includes("プリセールス");
    case "提案書作成":
      return /提案書/.test(blob);
    case "進行管理":
      return /リード|進行|マネジメント|PM|育成|フォロー|契約継続/.test(blob);
    case "運用改善":
      return (
        project.phases.some((p) => p.includes("運用")) ||
        /改善|削減|効率|自動化|監視|通知/.test(blob)
      );
    default:
      return false;
  }
}
