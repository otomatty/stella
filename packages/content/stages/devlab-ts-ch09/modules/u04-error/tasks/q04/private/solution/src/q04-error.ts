// 問題
// 入力のチェックで使うエラーのクラスと、チェックの関数を書いてください。
//
// 1. クラス ValidationError
//    Error を継承する（extends Error）。constructor(field, message) で、
//    どの項目のエラーかを表す field（文字列）を readonly で持つ。name は "ValidationError" にする
//
// 2. validateEmail(email)
//    "@" をちょうど1つ含み、"@" の前と後ろが空でなければ email をそのまま返す。
//    そうでなければ ValidationError("email", "メールアドレスの形が違います") を投げる
//
// 3. validateAge(age)
//    age の型は unknown。0 以上 150 以下の整数ならその数を返す。
//    そうでなければ ValidationError("age", "年齢は0〜150の整数にしてください") を投げる
//
// 4. validateUser(input)
//    input は { email: string; age: unknown }。validateEmail と validateAge の両方を試し、
//    どちらも通れば { ok: true, user: { email, age } } を返す。
//    通らなければ { ok: false, errors: 投げられた ValidationError の配列 } を返す（email、age の順）。
//    ValidationError 以外のエラーが投げられたときは、そのまま投げ直す
//
// 5. describeError(error)
//    error の型は unknown。ValidationError なら "email: メールアドレスの形が違います" のように `${field}: ${message}`、
//    それ以外の Error なら `エラー: ${message}`、Error でなければ "不明なエラー" を返す
//
// 説明すること（答えは、この下に // のコメントで書く）
// - describeError で、ValidationError かどうかを Error かどうかより先に確かめる必要があるのはなぜか

export type User = { email: string; age: number };
export type ValidationResult = { ok: true; user: User } | { ok: false; errors: ValidationError[] };

export class ValidationError extends Error {
  readonly field: string;

  constructor(field: string, message: string) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

export function validateEmail(email: string): string {
  const parts = email.split("@");
  if (parts.length !== 2 || parts[0] === "" || parts[1] === "") {
    throw new ValidationError("email", "メールアドレスの形が違います");
  }
  return email;
}

export function validateAge(age: unknown): number {
  if (typeof age !== "number" || !Number.isInteger(age) || age < 0 || age > 150) {
    throw new ValidationError("age", "年齢は0〜150の整数にしてください");
  }
  return age;
}

export function validateUser(input: { email: string; age: unknown }): ValidationResult {
  const errors: ValidationError[] = [];
  const check = <T>(fn: () => T): T | undefined => {
    try {
      return fn();
    } catch (error) {
      if (error instanceof ValidationError) {
        errors.push(error);
        return undefined;
      }
      throw error;
    }
  };
  const email = check(() => validateEmail(input.email));
  const age = check(() => validateAge(input.age));
  if (email === undefined || age === undefined) {
    return { ok: false, errors };
  }
  return { ok: true, user: { email, age } };
}

export function describeError(error: unknown): string {
  if (error instanceof ValidationError) {
    return `${error.field}: ${error.message}`;
  }
  if (error instanceof Error) {
    return `エラー: ${error.message}`;
  }
  return "不明なエラー";
}

export function validateAttendance(rows: readonly { email: string; age: unknown; at: Date }[]): {
  users: Map<number, User[]>;
  problems: { index: number; messages: string[] }[];
} {
  const users = new Map<number, User[]>();
  const problems: { index: number; messages: string[] }[] = [];
  const known = new Map<number, Set<string>>();
  for (const [index, row] of rows.entries()) {
    const checked = validateUser(row);
    if (!checked.ok) {
      problems.push({ index, messages: checked.errors.map(describeError) });
      continue;
    }
    const d = row.at;
    const day = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const seen = known.get(day) ?? new Set<string>();
    if (seen.has(checked.user.email)) {
      continue;
    }
    seen.add(checked.user.email);
    known.set(day, seen);
    const group = users.get(day) ?? [];
    group.push(checked.user);
    users.set(day, group);
  }
  return { users, problems };
}
