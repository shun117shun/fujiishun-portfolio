import type { Project } from "@/lib/types/project";

export const projects: Project[] = [
  {
    id: "juku-system",
    title: "個別指導塾内システムの営業/設計/開発/保守運用",
    type: "副業",
    period: "2024年 (3ヶ月以内)",
    phases: ["企画", "要件定義", "設計", "開発", "テスト", "運用保守"],
    role: "プリセールス / フルスタック開発",
    teamSize: "1名",
    scale: "約100万円",
    impact: "講師1人あたり月10時間の工数削減",
    techStack: {
      frontend: ["Razor", "ASP.NET Core MVC"],
      backend: ["C#", ".NET Core", "Entity Framework"],
      infra: ["Ubuntu", "Nginx", "PostgreSQL", "Docker"],
    },
    description:
      "塾の教材配布とテスト生成の自動化。営業から運用まで一貫して担当。",
    challenges: [
      "手作業による業務負担増と配布ミス",
      "低予算での開発判断の難しさ",
    ],
    solutions: [
      "Excel面談シートを入力として教材配布と確認テスト作成を自動化",
      "費用対効果（月6万円削減）の算出で受注し、納期内にリリース",
    ],
    highlights: [
      "開発前に画面デザインレビューを3回実施し、短納期での手戻りを抑制",
      "Prometheus/Grafana/AlertManagerの監視基盤をDockerで再利用可能に設計",
    ],
    iconName: "GraduationCap",
  },
  {
    id: "pharmacist-app",
    title: "薬剤師国家試験の過去問演習アプリの構築と運用",
    type: "個人開発",
    period: "2023年-現在 (2年以上)",
    phases: ["企画", "要件定義", "設計", "開発", "テスト", "運用保守"],
    role: "プロダクト企画 / フルスタック開発",
    teamSize: "2名 (開発1名)",
    scale: "自己投資",
    impact: "累計ユーザー718名、検索キーワードで1位獲得",
    techStack: {
      frontend: ["Razor", "ASP.NET Core MVC"],
      backend: ["C#", ".NET Core", "Entity Framework Core", "SignalR"],
      infra: ["Ubuntu", "Nginx", "MySQL", "ConoHa VPS"],
      ai: ["Python", "OpenAI API", "Gemini API"],
    },
    description:
      "無料の過去問演習アプリを企画から運用まで一貫して開発。学習体験と継続利用率の向上を重視した。",
    challenges: [
      "無料で使える同種サービスが少なく、差別化が必要だった",
      "過去問データ更新と解説作成の運用コストが高かった",
    ],
    solutions: [
      "OCRとCSV変換ツールで過去問データ化を効率化し、初月30ユーザーを獲得",
      "SEO施策で「薬剤師国家試験 アプリ」検索1位を獲得し、日次2-3件の登録を継続",
    ],
    highlights: [
      "セッション/Cookieを使い分け、低スペック端末でも演習再開できる設計を実現",
      "生成AIで解説ベースを作る運用を構築し、更新作業を大幅に短縮",
    ],
    iconName: "Rocket",
  },
  {
    id: "housing-sales-support",
    title: "大手住宅メーカー営業支援システムの保守・運用",
    type: "本業",
    period: "2021年-2023年 (2年以上)",
    phases: ["要件定義", "設計", "開発", "テスト", "運用保守"],
    role: "バックエンド開発 / 保守運用リード",
    teamSize: "10名 (社内5名)",
    scale: "約1億円/年",
    impact: "リリースごとに3-4人日の工数削減を実現",
    techStack: {
      frontend: ["Excel", "Office COM"],
      backend: ["C#", ".NET Framework", "Excel VBA"],
      infra: ["SQLite", "InstallShield"],
    },
    description:
      "住宅CAD連携の営業支援システムにおいて、定期リリース保守・改善提案・チーム育成まで担当。",
    challenges: [
      "有識者の休職により、短期間で業務継承が必要になった",
      "手作業運用が多く、保守工数が増大していた",
    ],
    solutions: [
      "作業録画とマニュアル整備で業務継承を進め、保守継続体制を構築",
      "OfficeCOM拡張で手作業チェックを廃止し、毎リリースの工数を削減",
    ],
    highlights: [
      "OpenXML化の改善提案を実測データ付きで実施し、提案力を強化",
      "非エンジニア2名の育成とツール化で運用の属人化を低減",
    ],
    iconName: "Briefcase",
  },
  {
    id: "daily-report-app",
    title: "社内ツール日報アプリの開発",
    type: "本業",
    period: "2021年 (3ヶ月以内)",
    phases: ["要件定義", "設計", "開発", "テスト", "運用保守"],
    role: "フルスタック開発",
    teamSize: "4名 (開発1名)",
    scale: "社内プロジェクト",
    impact: "社内利用率9割を達成",
    techStack: {
      frontend: ["Razor", "ASP.NET Core MVC"],
      backend: ["C#", "Entity Framework Core"],
      infra: ["MySQL"],
    },
    description:
      "Excel日報の課題を解消するため、作成・閲覧しやすい日報Webアプリを設計から実装まで担当。",
    challenges: [
      "UIをゼロから設計する必要があり、上流経験も不足していた",
      "未経験のASP.NET Core MVCで短期間に開発する必要があった",
    ],
    solutions: [
      "メールクライアントUIを参考に操作導線を設計し、使いやすさを向上",
      "要件定義書/設計書を整備し、開発ドキュメントを新人教育にも活用",
    ],
    highlights: [
      "前日日報コピーやミニカレンダーなど実務起点の機能を実装",
      "学習と実装を並行しつつ、短納期でリリースまで完遂",
    ],
    iconName: "Code2",
  },
  {
    id: "pc-log-analysis-tool",
    title: "共有PCの稼働ログ分析結果出力ツールの開発・テスト",
    type: "本業",
    period: "2024年 (3ヶ月以内)",
    phases: ["開発", "テスト"],
    role: "バックエンド開発 / テスト",
    teamSize: "4名",
    scale: "約700万円 (約6人月)",
    impact: "出力処理を平均10秒から約2秒へ短縮",
    techStack: {
      backend: ["C#", ".NET Framework"],
      database: ["PostgreSQL"],
    },
    description:
      "SES案件として、PC稼働ログからライセンス稼働率を算出しExcelへ出力する機能の開発・テストを担当。",
    challenges: [
      "初回取引かつフルリモート環境で、信頼形成とスピードが求められた",
      "アプリ/DBが遠隔配置で、クエリの遅延がUX課題になっていた",
    ],
    solutions: [
      "迅速なレスポンスと前倒し納品を徹底し、リモート下でも信頼を確立",
      "クエリ設計と取得データ量を最適化し、処理時間を大幅短縮",
    ],
    highlights: [
      "実行データ量が多いケースで確認ダイアログを追加し、誤操作を防止",
      "不具合調査時に原因箇所の特定まで支援し、開発効率を向上",
    ],
    iconName: "ChartLine",
  },
  {
    id: "cad-attribute-editor",
    title: "3DCADの部品属性編集ツールの開発",
    type: "本業",
    period: "2025年 (半年以内)",
    phases: ["開発", "テスト", "ドキュメント作成"],
    role: "開発 / テスト / 技術ドキュメント整備",
    teamSize: "5名",
    scale: "第1フェーズ 約1000万円 (約8.5人月)",
    impact: "約50件の不具合対応を加速し、納期内リリースに貢献",
    techStack: {
      frontend: ["VB.NET", "DataGridView"],
      backend: [".NET Framework", "COM"],
      support: ["Java"],
    },
    description:
      "SES案件で3DCAD属性編集ツール開発に参画。機能テスト、設計資料作成、機能追加まで幅広く対応。",
    challenges: [
      "参画時点で1-2週間の遅延と、設計書未整備の状態だった",
      "VB.NET未経験かつ新人同席参画で、品質維持と育成の両立が必要だった",
    ],
    solutions: [
      "テストと並行してソースを解析し、原因特定付きで不具合報告して開発負荷を軽減",
      "ログ出力を組み込んで処理フローを可視化し、未整備だった内部設計を補完",
    ],
    highlights: [
      "DataGridViewテンプレート読込と行列追加削除機能を実装し、運用性を向上",
      "新人の質問設計とタスク管理を支援し、第2フェーズの契約継続に貢献",
    ],
    iconName: "FolderKanban",
  },
];
