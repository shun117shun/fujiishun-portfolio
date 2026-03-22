import { SocialLinks } from "@/components/social-links";
import { getPublicSocialLinks, profile } from "@/lib/data/profile";

export function AboutSection() {
  const links = getPublicSocialLinks();

  return (
    <section
      id="about"
      className="surface-card fade-in-up-delay scroll-mt-24 space-y-6 rounded-2xl border px-6 py-7 md:px-8"
    >
      <h2 className="text-lg font-semibold md:text-xl">About</h2>

      <p className="max-w-4xl text-sm leading-7 text-muted-foreground md:text-base md:leading-8">
        {profile.summary}
      </p>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold tracking-wide text-primary/85">経歴サマリー</h3>
        <p className="max-w-4xl text-sm leading-7 text-muted-foreground md:text-base md:leading-8">
          {profile.careerPath}
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold tracking-wide text-primary/85">仕事を選ぶ軸</h3>
        <ul className="max-w-4xl list-disc space-y-1 pl-5 text-sm leading-7 text-muted-foreground md:text-base md:leading-8">
          {profile.careerAxis.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold tracking-wide text-primary/85">これからやりたいこと</h3>
        <p className="max-w-4xl text-sm leading-7 text-muted-foreground md:text-base md:leading-8">
          {profile.futureGoals}
        </p>
      </div>

      <div id="links" className="scroll-mt-24 space-y-3">
        <h3 className="text-sm font-semibold tracking-wide text-primary/85">リンク</h3>
        <p className="text-xs leading-relaxed text-muted-foreground md:text-sm">
          GitHub のプロフィールを掲載しています。Zenn / Qiita 等を公開した際は、ここに追記します。
        </p>
        <SocialLinks links={links} />
      </div>
    </section>
  );
}
