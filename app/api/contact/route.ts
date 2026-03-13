import { NextResponse } from "next/server";

import { appendInquiryRow } from "@/lib/services/google-sheets";
import { sendContactNotification } from "@/lib/services/resend";
import { validateContactPayload } from "@/lib/types/contact";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = validateContactPayload(body);

    if (!validation.ok || !validation.data) {
      return NextResponse.json(
        { ok: false, message: validation.errors[0] ?? "入力内容を確認してください。" },
        { status: 400 }
      );
    }

    const payload = validation.data;

    await appendInquiryRow(payload);
    await sendContactNotification(payload);

    return NextResponse.json({ ok: true, message: "送信しました。" });
  } catch (error) {
    console.error("[contact] failed:", error);
    return NextResponse.json(
      { ok: false, message: "送信に失敗しました。時間をおいて再度お試しください。" },
      { status: 500 }
    );
  }
}
