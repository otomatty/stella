import { describe, expect, it } from "vitest";
import { formatFindings } from "./format-diff.js";

const file = "src/a.ts";

describe("formatFindings", () => {
  it("余分な空白は other にする", () => {
    expect(formatFindings(file, "if (response.ok ) {\n", "if (response.ok) {\n")).toEqual([
      expect.objectContaining({
        file,
        ruleId: "format/other",
        severity: "warning",
        line: 1,
        message: "整形後: if (response.ok) {",
      }),
    ]);
  });

  it("続く空行は 1 行にする指摘にする", () => {
    const findings = formatFindings(
      file,
      "const a = 1;\n\n\nconst b = 2;\n",
      "const a = 1;\n\nconst b = 2;\n",
    );
    expect(findings).toEqual([
      expect.objectContaining({
        ruleId: "format/blank-lines",
        message: "空行が続いています。空行は 1 行にしてください",
      }),
    ]);
  });

  it("最後の改行が無いことを検出する", () => {
    expect(formatFindings(file, "const a = 1;", "const a = 1;\n")).toEqual([
      expect.objectContaining({
        ruleId: "format/final-newline",
        line: 1,
        message: "ファイルの最後に改行を入れてください",
      }),
    ]);
  });

  it("行末の空白を指摘する", () => {
    expect(formatFindings(file, "const a = 1;  \n", "const a = 1;\n")).toEqual([
      expect.objectContaining({
        ruleId: "format/trailing-space",
        line: 1,
        message: "行の最後に空白があります。消してください",
      }),
    ]);
  });

  it("タブの字下げを指摘する", () => {
    expect(formatFindings(file, "\treturn 1;\n", "  return 1;\n")).toEqual([
      expect.objectContaining({
        ruleId: "format/indent",
        message: "字下げにタブが使われています。半角スペースにしてください",
      }),
    ]);
  });

  it("NBSP の字下げを指摘する", () => {
    expect(formatFindings(file, "\u00A0\u00A0return 1;\n", "  return 1;\n")).toEqual([
      expect.objectContaining({
        ruleId: "format/indent",
        message: "字下げに特殊な空白が入っています。半角スペースで打ち直してください",
      }),
    ]);
  });

  it("4 スペースの字下げを 2 スペースにする指摘にする", () => {
    expect(formatFindings(file, "    return 1;\n", "  return 1;\n")).toEqual([
      expect.objectContaining({
        ruleId: "format/indent",
        message: "字下げを半角スペース 2 個にしてください",
      }),
    ]);
  });

  it("引用符だけが違うときは quotes にする", () => {
    expect(formatFindings(file, "const msg = 'エラー';\n", 'const msg = "エラー";\n')).toEqual([
      expect.objectContaining({
        ruleId: "format/quotes",
        message: "' ではなく \" を使ってください",
      }),
    ]);
  });

  it("ユニオン型の折り返しは line-break にする", () => {
    const original = 'export type Media =\n  | "image"\n  | "video";\n';
    const formatted = 'export type Media =\n  | "image" | "video";\n';
    expect(formatFindings(file, original, formatted)).toEqual([
      expect.objectContaining({
        ruleId: "format/line-break",
        message: '行の折り返し方が整形後と違います。整形後: | "image" | "video";',
      }),
    ]);
  });

  it("同じ行数で続く差は行ごとに指摘する", () => {
    const original = "if (ok ) {\n    const a = 1;\n    const b = 2;\n    'エラー 404'\n";
    const formatted = 'if (ok) {\n  const a = 1;\n  const b = 2;\n  "エラー 404"\n';
    expect(formatFindings(file, original, formatted)).toEqual([
      expect.objectContaining({ line: 1, ruleId: "format/other" }),
      expect.objectContaining({ line: 2, ruleId: "format/indent" }),
      expect.objectContaining({ line: 3, ruleId: "format/indent" }),
      expect.objectContaining({ line: 4, ruleId: "format/other" }),
    ]);
  });

  it("タブと NBSP の字下げが続くときは行ごとに indent にする", () => {
    const original = "\treturn 1;\n\u00A0\u00A0return 2;\n";
    const formatted = "  return 1;\n  return 2;\n";
    expect(formatFindings(file, original, formatted)).toEqual([
      expect.objectContaining({
        line: 1,
        ruleId: "format/indent",
        message: "字下げにタブが使われています。半角スペースにしてください",
      }),
      expect.objectContaining({
        line: 2,
        ruleId: "format/indent",
        message: "字下げに特殊な空白が入っています。半角スペースで打ち直してください",
      }),
    ]);
  });

  it("先頭の | が消えるユニオン型の折り返しは line-break にする", () => {
    const original =
      'export type Media =\n  | { type: "image"; url: string }\n  | { type: "video"; url: string };\n';
    const formatted =
      'export type Media =\n  { type: "image"; url: string } | { type: "video"; url: string };\n';
    expect(formatFindings(file, original, formatted)).toEqual([
      expect.objectContaining({
        ruleId: "format/line-break",
        message: expect.stringContaining('整形後: { type: "image"'),
      }),
    ]);
  });

  it("CRLF のファイルで差がなければ 0 件", () => {
    expect(formatFindings(file, "const a = 1;\r\n", "const a = 1;\n")).toEqual([]);
  });

  it("limit を超えない", () => {
    const original =
      Array.from(
        { length: 8 },
        (_, index) => `const n${index} =  ${index};\nconst keep${index} = 1;`,
      ).join("\n") + "\n";
    const formatted =
      Array.from(
        { length: 8 },
        (_, index) => `const n${index} = ${index};\nconst keep${index} = 1;`,
      ).join("\n") + "\n";
    expect(formatFindings(file, original, formatted, 3)).toHaveLength(3);
  });

  it("空のファイルに改行 1 つが入るときは final-newline の 1 件だけ", () => {
    expect(formatFindings(file, "", "\n")).toEqual([
      expect.objectContaining({
        ruleId: "format/final-newline",
        line: 1,
        column: 1,
      }),
    ]);
  });

  it("削除だけの差は、整形後に無くなる行として知らせる", () => {
    const findings = formatFindings(file, "const a = 1;\nconst b = 2;\n", "const a = 1;\n");
    expect(findings).toEqual([
      expect.objectContaining({
        ruleId: "format/line-break",
        line: 2,
        message: "この行は整形後に無くなります",
      }),
    ]);
    expect(findings[0]?.message).not.toContain("整形後: ");
  });

  it("挿入だけの差は、整形後に入る行を示す", () => {
    expect(formatFindings(file, "const a = 1;\n", "const a = 1;\nconst b = 2;\n")).toEqual([
      expect.objectContaining({
        ruleId: "format/line-break",
        message: "整形後はここに行が入ります: const b = 2;",
      }),
    ]);
  });

  it("挿入だけの空行は空行の指摘にしない", () => {
    const findings = formatFindings(file, "a;\nb;\n", "a;\n\nb;\n");
    expect(findings.map((item) => item.ruleId)).toEqual(["format/line-break"]);
  });

  it("CRLF の本文に整形差があるとき、その行だけを指摘する", () => {
    expect(
      formatFindings(file, "const a = 1;\r\nconst b =  2;\r\n", "const a = 1;\nconst b = 2;\n"),
    ).toEqual([
      expect.objectContaining({
        line: 2,
        ruleId: "format/other",
        message: "整形後: const b = 2;",
      }),
    ]);
  });

  it("2000 行を超えると 0 件", () => {
    const lines = Array.from({ length: 2001 }, (_, index) => `const n${index} = 1;`);
    const original = `${lines.join("\n")}\n`;
    expect(formatFindings(file, original, original.replace("n0 = 1", "n0 =  1"))).toEqual([]);
    expect(formatFindings(file, `${lines.slice(0, 2000).join("\n")}\n`, original)).toEqual([]);
  });
});
