import { hasMarkdownImage } from "./markdown-check.js";

export const READING_MIN_TEXT_LENGTH = 1;

export const READING_ENTRY_ID_LIMITS = {
  minIdLength: 1,
  maxIdLength: 64,
} as const;

const { minIdLength, maxIdLength } = READING_ENTRY_ID_LIMITS;
const READING_ENTRY_ID = new RegExp(`^[a-z0-9_-]{${minIdLength},${maxIdLength}}$`);

export function isReadingEntryId(value: unknown): value is string {
  return typeof value === "string" && READING_ENTRY_ID.test(value);
}

export class ReadingValidator {
  readonly errors: string[] = [];

  constructor(private readonly rootField: string) {}

  add(field: string, message: string) {
    this.errors.push(`${field}: ${message}`);
  }

  record(input: unknown, field: string, keys: readonly string[]): Record<string, unknown> | null {
    if (typeof input !== "object" || input === null || Array.isArray(input)) {
      this.add(field || this.rootField, "オブジェクトにしてください");
      return null;
    }
    for (const key of Object.keys(input)) {
      if (!keys.includes(key)) this.add(field ? `${field}.${key}` : key, "知らない項目です");
    }
    return Object.assign(Object.create(null), input);
  }

  list(input: unknown, field: string, min: number, max: number): unknown[] {
    if (!Array.isArray(input) || input.length < min || input.length > max) {
      const count = min === 0 ? `${max} 個まで` : `${min}〜${max} 個`;
      this.add(field, `${count}の配列にしてください`);
    }
    return Array.isArray(input) ? Array.from(input.slice(0, max)) : [];
  }

  string(input: unknown, field: string, max: number, markdown = false): string {
    const value = typeof input === "string" ? input.trim() : "";
    if (value.length < READING_MIN_TEXT_LENGTH || value.length > max) {
      this.add(field, `${READING_MIN_TEXT_LENGTH}〜${max} 文字で指定してください`);
    }
    if (markdown && hasMarkdownImage(value)) this.add(field, "画像の記法は使えません");
    return value;
  }

  optionalString(input: unknown, field: string, max: number): string | null {
    return input === undefined || input === null ? null : this.string(input, field, max);
  }

  unique(value: string, field: string, seen: Set<string>) {
    if (seen.has(value)) this.add(field, `${JSON.stringify(value)} が重複しています`);
    seen.add(value);
  }

  id(input: unknown, field: string, seen: Set<string>): string {
    const value = typeof input === "string" ? input.trim() : "";
    if (isReadingEntryId(value)) this.unique(value, field, seen);
    else
      this.add(
        field,
        `英小文字・数字・-・_ の ${minIdLength}〜${maxIdLength} 文字で指定してください`,
      );
    return value;
  }
}
