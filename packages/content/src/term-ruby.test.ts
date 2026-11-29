import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { termRubySegments, type TermRubySegment } from "./term-ruby.js";

describe("用語のフリガナ", () => {
  it.each<[string, string, TermRubySegment[]]>([
    [
      "オブジェクトの型",
      "オブジェクトのかた",
      [{ text: "オブジェクトの" }, { text: "型", ruby: "かた" }],
    ],
    [
      "切り上げ",
      "きりあげ",
      [{ text: "切", ruby: "き" }, { text: "り" }, { text: "上", ruby: "あ" }, { text: "げ" }],
    ],
    ["ふるい分け", "ふるいわけ", [{ text: "ふるい" }, { text: "分", ruby: "わ" }, { text: "け" }]],
    ["権限モード", "けんげんもーど", [{ text: "権限", ruby: "けんげん" }, { text: "モード" }]],
    [
      "数えるAPI",
      "かぞえるエーピーアイ",
      [{ text: "数", ruby: "かぞ" }, { text: "える" }, { text: "API", ruby: "エーピーアイ" }],
    ],
    [
      "JSONスキーマ",
      "ジェイソンスキーマ",
      [{ text: "JSON", ruby: "ジェイソン" }, { text: "スキーマ" }],
    ],
    ["ユニオン型", "ユニオンがた", [{ text: "ユニオン" }, { text: "型", ruby: "がた" }]],
    ["引数", "ひきすう", [{ text: "引数", ruby: "ひきすう" }]],
    ["any", "エニー", [{ text: "any", ruby: "エニー" }]],
    ["2つ", "ふたつ", [{ text: "2", ruby: "ふた" }, { text: "つ" }]],
    ["+する", "ぷらすする", [{ text: "+", ruby: "ぷらす" }, { text: "する" }]],
    ["かなだけ", "カナダケ", [{ text: "かなだけ" }]],
    ["モード", "もーど", [{ text: "モード" }]],
    [
      "切り上げ",
      "キリアゲ",
      [{ text: "切", ruby: "キ" }, { text: "り" }, { text: "上", ruby: "ア" }, { text: "げ" }],
    ],
    ["甲あい", "かあいあい", [{ text: "甲", ruby: "かあい" }, { text: "あい" }]],
  ])("%s のかなには付けず、残りの読みの表記を保つ", (text, ruby, expected) => {
    expect(termRubySegments(text, ruby)).toEqual(expected);
  });

  it.each([
    ["オブジェクトの型", "かた"],
    ["切り上げ", "きりあがる"],
    ["型の", "の"],
    ["の型", "の"],
    ["かな", "べつ"],
    ["any", ""],
  ])("分けられない %s は全体に付ける", (text, ruby) => {
    expect(termRubySegments(text, ruby)).toEqual([{ text, ruby }]);
  });

  it("すべての既存 video.json の読みがかなと一致し、フォールバックしない", () => {
    const root = fileURLToPath(new URL("../stages/", import.meta.url));
    const fallbacks: { path: string; text: string; ruby: string }[] = [];
    let count = 0;
    // term を持つ文を再帰的に拾い、教材の追加も次回の検査対象にする。
    const visit = (value: unknown, path: string) => {
      if (!value || typeof value !== "object") return;
      if (Array.isArray(value)) {
        for (const child of value) visit(child, path);
        return;
      }
      const record = value as Record<string, unknown>;
      const term = record.term as { text?: unknown; ruby?: unknown } | undefined;
      if (typeof term?.text === "string" && typeof term.ruby === "string") {
        count++;
        const { text, ruby } = term;
        if (
          termRubySegments(text, ruby).some(
            (segment) =>
              segment.ruby !== undefined && /[ぁ-ゖゝ-ゟァ-ヺヽ-ヿー]/u.test(segment.text),
          )
        )
          fallbacks.push({ path, text, ruby });
      }
      for (const child of Object.values(record)) visit(child, path);
    };
    for (const path of readdirSync(root, { recursive: true, encoding: "utf8" })) {
      if (!/(?:^|[/\\])video\.json$/u.test(path)) continue;
      visit(JSON.parse(readFileSync(`${root}/${path}`, "utf8")), path);
    }
    expect(count).toBeGreaterThan(0);
    expect(fallbacks).toEqual([]);
  });
});
