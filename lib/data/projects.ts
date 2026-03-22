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
      "個別指導塾向けに、教材の時間指定公開と確認テストPDFの自動生成を備えたWebアプリを、プリセールスから運用まで単独で担当しました。",
    challenges: [
      "教材・テストの配布が手作業で負担が大きく、配布忘れで面談がずれるケースがあった",
      "小規模塾のため予算が限られ、開発のGo/NoGo判断が難しかった",
    ],
    solutions: [
      "Excel面談シートを入力にOpenXMLでデータ取得し、外部キー設計で教材の自動配布を実現。確認テストはiText7でPDF生成する方針を提案し実装しました",
      "月6万円相当の工数削減とスケール時の効果を試算し合意を得て受注。開発前にCanva相当の画面デザインレビューを3回実施し、要件の手戻りを抑えました",
    ],
    highlights: [
      "閲覧日時制御付き共有ドライブと、ASP.NET Core Identity による権限設計を実装",
      "Ubuntu上にPrometheus/Grafana/AlertManagerをDockerで構築し、Slack通知まで含めyamlで他案件にも流用できる形にしました",
    ],
    iconName: "GraduationCap",
  },
  {
    id: "pharmacist-app",
    title: "薬剤師国家試験の過去問演習アプリの構築と運用",
    publicUrl: "https://yakuzaiseed.com/",
    type: "個人開発",
    period: "2023年-現在 (2年以上)",
    phases: ["企画", "要件定義", "設計", "開発", "テスト", "運用保守"],
    role: "プロダクト企画 / フルスタック開発（要件〜運用）",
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
      "家族からのアイデアをもとに、過去問検索・一問一答・成績分析・コミュニティなどを備えた無料Webアプリを、企画から運用まで一貫して開発しました。",
    challenges: [
      "無料で使える同種サービスがほぼなく、差別化とマネタイズの両立が必要だった",
      "毎年の試験に合わせた問題・解説データの更新負荷が大きかった",
    ],
    solutions: [
      "広告モデルで完全無料提供とし、口コミで初月約30ユーザー獲得。IronOCR等でPDFから過去問DBを整備する運用を構築しました",
      "ブログとOGPを実装し「薬剤師国家試験 アプリ」で検索1位を獲得。1日2〜3件の登録が続く流入を確保しました",
    ],
    highlights: [
      "セッションとCookieを役割分担し、スマホ等の低スペック端末でも演習を再開できる設計にしました",
      "OpenAI/Gemini APIとPythonツールで解説のベース生成を自動化し、運用コストを下げました",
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
      "住宅2DCAD連携の営業支援システムについて、四半期リリースの保守、Excel出力ロジック、インストーラ、チーム育成を約3年担当しました。",
    challenges: [
      "参画後半年で有識者が休職となり、短期間で業務の半分以上を引き継ぐ必要があった",
      "取り消し線付きセルの読み取りなど、Excel手作業とOffice COMの限界で工数が膨らんでいた",
    ],
    solutions: [
      "作業説明を録画し、動画を元に全手順のマニュアル化とレビューを行い、休職後も保守を継続できる体制を作りました",
      "Font.Strikethroughを扱うようOffice COMライブラリを拡張し、目視確認と手修正を削減。別件ではOpenXMLによる出力高速化を実測付きで提案しました（顧客都合で未採用の経験あり）",
    ],
    highlights: [
      "パート・非エンジニア向けに作業を分解し、GitのGUI化やExcel作業の半自動化で教育と保守を両立しました",
      "InstallShieldの公式情報を調べ、バージョンアップ時の過去ファイル退避をバッチで実装しインストーラ容量の課題に対応しました",
    ],
    iconName: "Briefcase",
  },
  {
    id: "daily-report-app",
    title: "社内ツール日報アプリの開発",
    type: "本業",
    period: "2021年 (3ヶ月以内)",
    phases: ["要件定義", "設計", "開発", "テスト", "運用保守"],
    role: "フルスタック開発（要件〜運用・単独）",
    teamSize: "4名 (開発1名)",
    scale: "社内プロジェクト",
    impact: "社内利用率9割を達成",
    techStack: {
      frontend: ["Razor", "ASP.NET Core MVC"],
      backend: ["C#", "Entity Framework Core"],
      infra: ["MySQL"],
    },
    description:
      "Excel日報の負担を減らすため、書きやすさ・読みやすさを重視した社内日報Webアプリを、要件定義から運用まで一人で担当しました。",
    challenges: [
      "UIをゼロから設計し、上流ドキュメントの経験も限られていた",
      "短期間で未経験のASP.NET Core MVCを用いる必要があった",
    ],
    solutions: [
      "GmailやThunderbird、OutlookなどメールUIを参考に、ホーム・作成・閲覧・管理に画面を分けて導線を設計しました",
      "ユースケース・データフロー・ER図などを整備し、設計書は新人教育のサンプルとして使われる状態を目指しました",
    ],
    highlights: [
      "ミニカレンダーや前日日報コピーなど、実務に根ざした機能を実装し、社内利用率は9割に達しました",
      "公式チュートリアルとサンプルで学習と実装を並行し、納期内にリリースまで完遂しました",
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
      "共有PCのログDBからライセンス稼働率を算出しExcelへ出力するツールの、算出機能の実装と他機能のテストを担当しました。",
    challenges: [
      "初回取引かつフルリモートで、仕事上の信頼関係がまだなかった",
      "クライアントとDBが離れており、クエリ回数とデータ量で出力が遅延していた",
    ],
    solutions: [
      "連絡は5分以内を目安に返信し、依頼作業は納期前日までに完了するよう心がけ、提出前にセルフチェックを徹底しました",
      "SELECTを整理しデータ取得をまとめるとともに、大量データ時は確認ダイアログを出すよう実装し、平均10秒台だった出力を約2秒まで短縮しました",
    ],
    highlights: [
      "遅延の主因をクエリとデータ量に切り分け、UXと安全性の両方を改善しました",
      "他担当機能のテストでもシナリオに沿って品質を担保し、リモート下でも安心して任せられる動きを意識しました",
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
      "3DCAD上の部品属性の編集と図面へのCOM出力を行うWindowsツールにSESで参画し、テストから設計資料・機能実装まで担当しました。",
    challenges: [
      "参画時点でスケジュールが遅れており、設計書未整備のまま実装が進んでいた",
      "VB.NETは未経験で、新人エンジニアとの2名体制での参画だった",
    ],
    solutions: [
      "シナリオテストで多くの不具合が出た段階で、ソースを読み原因箇所を添えて指摘するようPMと合意し、開発負荷を下げました",
      "ログクラスを仕込みメソッド境界を可視化し、IPO図と処理詳細として設計資料に落とし込みました",
    ],
    highlights: [
      "C#でのDataGridView経験を活かし、CSVテンプレート取り込みや行列の追加削除、COM出力の整形に対応しました",
      "質問の仕方へのフィードバックやタスク管理を含め新人をフォローし、第2フェーズも契約継続につなげました",
    ],
    iconName: "FolderKanban",
  },
];
