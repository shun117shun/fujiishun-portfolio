# Project Reference Template

最終更新日: 2026-03-13

## 基本情報

- id: juku-system
- title: 個別指導塾内システムの営業/設計/開発/保守運用
- type: 副業
- period: 2024年 (3ヶ月)
- role: プリセールス / フルスタック開発
- teamSize: 1名
- scale: 約100万円
- impact: 講師1人あたり月10時間の工数削減
- iconName: GraduationCap
- imageUrl:

## phases

```txt
企画, 要件定義, 設計, 開発, テスト, 運用保守
```

## techStack（カテゴリ可変）

```yaml
frontend:
  - Razor
  - ASP.NET Core MVC
backend:
  - C#
  - .NET Core
  - Entity Framework
infra:
  - Ubuntu
  - Nginx
  - PostgreSQL
  - Docker
```

## description（公開用 1-2文）

```txt
塾の教材配布とテスト生成の自動化。営業から運用まで一貫して担当。
```

## challenges（課題）

- 手作業による業務負担増と配布ミス
- 低予算での開発判断の難しさ

## solutions（解決策と成果）

- Excel inputからのPDF自動生成ロジックの実装
- 費用対効果（月6万円削減）の算出による受注

## highlights（工夫した点）

- 画面デザインレビューを3回先行実施し、短納期での手戻りを防止
- 運用監視にPrometheus/Grafanaを導入し、Dockerで再利用可能に設計

## 根拠メモ（非公開）

- 数値の根拠:
- 守秘観点で伏せる要素:
- 言い換え候補:
