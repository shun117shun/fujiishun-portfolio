import { Resend } from "resend";

import type { ContactPayload } from "@/lib/types/contact";

export async function sendContactNotification(payload: ContactPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL ?? "shun117shun@icloud.com";

  if (!apiKey || !from || !to) {
    throw new Error("Resendの環境変数が未設定です。");
  }

  const resend = new Resend(apiKey);

  await resend.emails.send({
    from,
    to,
    subject: `【Portfolio】お問い合わせ: ${payload.name}`,
    replyTo: payload.email,
    text: [
      "ポートフォリオサイトからお問い合わせが届きました。",
      "",
      `お名前: ${payload.name}`,
      `メール: ${payload.email}`,
      "",
      "内容:",
      payload.message,
    ].join("\n"),
  });
}
