/**
 * 外部プロフィール・公開リンク（空の href は UI に出さない）
 *
 * 採用・転職向けの文章構成・STAR・マスキング方針は
 * `content/references/profile/profile-external-recruiter.md` を参照。
 */
export type SocialLink = {
  id: string;
  label: string;
  /** 公開 URL。未設定のときは配列から省略するか href を空にする */
  href: string;
  /** アクセシビリティ用の補足（例: このサイトのソース） */
  hint?: string;
};

export const profile = {
  name: "Shun Fujii",
  title: "ソフトウェアエンジニア（営業と開発の両立）",
  location: "大阪",
  summary:
    "大阪を拠点に活動するソフトウェアエンジニア（係長クラス）。技術の裏付けを持ったうえで提案・受注・納品まで一気通貫で担ぎ、営業と開発の間に立つコミュニケーション損失を減らすことを重視します。",
  /** 社会人〜現在の経路（採用担当がスキャンしやすい一文） */
  careerPath:
    "文系新卒で未経験からエンジニアとして入社し、現在に至るまで一社で保守・受託・SES・社内ツール・個人開発を経験しました。技術だけでなく、プリセールスや顧客折衝の現場にも踏み込み、難易度の高い案件ほど当事者として提案から実装まで積み上げてきました。",
  /** 仕事・転職活動の軸（カルチャーフィット面談で聞かれやすい内容の要約） */
  careerAxis: [
    "顧客の課題に対し、技術の裏付けを持ったうえで提案し、受注から実装・運用まで一気通貫で伴走すること",
    "属人化を減らし、チームやドキュメントで再現できる形に落とし、攻めの提案につなげること",
    "中長期で信頼される関係と、学び続ける環境を重視すること",
  ],
  /** 今後やりたいこと（具体的に） */
  futureGoals:
    "今後数年では、製造業ドメインでの設計・API 連携をさらに深めつつ、チームでプリセールスからリリースまで回せるリードを担います。個人開発と本業の両方で、計測できる改善（工数・速度・障害）を積み上げ、営業と開発の両方を組織として再現できる状態を目指します。",
  /** Skill セクション用：学習・強化中の領域 */
  learningFocus:
    "Next.js（App Router）の本番運用、3DCAD/PLM 系 API の調査とモジュール化、生成AIを開発フローに組み込む試行を継続し、提案と実装の両面で使える形にしています。",
  socialLinks: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/shun117shun",
      hint: "GitHub プロフィール",
    },
    // 公開したら href を入れて有効化（空のままでは表示されません）
    // { id: "zenn", label: "Zenn", href: "" },
    // { id: "qiita", label: "Qiita", href: "" },
    // { id: "linkedin", label: "LinkedIn", href: "" },
  ] satisfies SocialLink[],
};

/** UI 用：有効な URL だけ */
export function getPublicSocialLinks(): SocialLink[] {
  return profile.socialLinks.filter(
    (link) => link.href.startsWith("http://") || link.href.startsWith("https://"),
  );
}
