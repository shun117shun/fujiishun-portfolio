const skillCategories = [
  {
    title: "Backend / Language",
    skills: ["C#/.NET", "Java", "SQL"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Vue", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Infra / DevOps",
    skills: ["Docker", "GitHub Actions", "さくらクラウド", "Nginx", "PostgreSQL"],
  },
  {
    title: "Project / Business",
    skills: ["要件定義", "プリセールス", "提案書作成", "進行管理", "運用改善"],
  },
];

export function SkillSection() {
  return (
    <section id="skills" className="space-y-7 scroll-mt-24">
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold md:text-xl">Skill Set</h2>
        <p className="text-sm leading-7 text-muted-foreground">
          技術選定から提案・推進まで、現場で成果につながるスキルをカテゴリ別に整理
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {skillCategories.map((category) => (
          <article
            key={category.title}
            className="surface-card rounded-xl border p-4 md:p-5"
          >
            <h3 className="text-sm font-semibold tracking-wide text-primary/85">
              {category.title}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border/70 bg-background/60 px-2.5 py-1 text-xs text-foreground/90"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
