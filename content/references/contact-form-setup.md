# Contact Form Setup (Vercel)

## 1) Resend設定

1. ResendでAPIキーを発行  
2. 送信元メール（`CONTACT_FROM_EMAIL`）を検証済みドメインのアドレスにする  shun117shun@icloud.com
3. 受信先は `CONTACT_TO_EMAIL=shun117shun@icloud.com` を設定

## 2) Googleスプレッドシート設定

1. 保存用スプレッドシートを作成
2. シート名を `inquiries`（または任意名）にする
3. 1行目にヘッダーを作成:
   - `timestamp`
   - `name`
   - `email`
   - `message`
   - `memo`
4. Google Cloudでサービスアカウントを作成し、JSONキーを発行
5. スプレッドシートをサービスアカウントメールに共有（編集者）

## 3) Vercel環境変数

以下をVercel Project Settings -> Environment Variablesに登録:

- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL`
- `GOOGLE_SHEET_ID`
- `GOOGLE_SHEET_NAME`
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_PRIVATE_KEY`

`GOOGLE_PRIVATE_KEY` は `-----BEGIN PRIVATE KEY-----` から始まる文字列を1行で登録し、改行は `\n` のままでOKです。

## 4) 動作確認

1. デプロイ後、Contactフォームからテスト送信
2. `shun117shun@icloud.com` へ通知メールが届くことを確認
3. スプレッドシートに1行追加されることを確認
