import { profile } from "@/lib/data/profile";
import { SKILL_CATEGORIES } from "@/lib/data/skill-categories";

export function SkillSection() {
  return (
    <section id="skills" className="space-y-7 scroll-mt-24">
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold md:text-xl">スキル</h2>
        <p className="text-sm leading-7 text-muted-foreground">
          実装とプリセールス・調整の両面で使う技術と、要件整理から運用までの推進力をカテゴリ別に整理しています。
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          <span className="font-medium text-foreground/90">学習・強化中: </span>
          {profile.learningFocus}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category) => (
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
