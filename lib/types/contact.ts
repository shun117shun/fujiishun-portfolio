export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  ok: boolean;
  errors: string[];
  data?: ContactPayload;
}

export function validateContactPayload(raw: unknown): ContactValidationResult {
  if (!raw || typeof raw !== "object") {
    return { ok: false, errors: ["入力データが不正です。"] };
  }

  const source = raw as Record<string, unknown>;
  const name = String(source.name ?? "").trim();
  const email = String(source.email ?? "").trim();
  const message = String(source.message ?? "").trim();

  const errors: string[] = [];

  if (name.length < 2 || name.length > 60) {
    errors.push("お名前は2文字以上60文字以内で入力してください。");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    errors.push("メールアドレスの形式が正しくありません。");
  }

  if (message.length < 10 || message.length > 3000) {
    errors.push("お問い合わせ内容は10文字以上3000文字以内で入力してください。");
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: [],
    data: { name, email, message },
  };
}
