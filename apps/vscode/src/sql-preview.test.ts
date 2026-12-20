import { describe, expect, it, vi } from "vitest";
import { parseSqlPreview } from "./runner/parsers.js";
import { sqlPreviewHtml } from "./task-run-summary.js";

vi.mock("vscode", () => ({}));

function report(stellaSql: unknown, name = "C:\\学習\\tests\\q01.test.ts") {
  return {
    testResults: [
      {
        name,
        assertionResults: [
          { status: "failed", meta: { stellaSql } },
          { status: "passed", meta: {} },
        ],
      },
    ],
  };
}

describe("SQL の実行例", () => {
  const parse = (raw: unknown) => parseSqlPreview(raw, "C:/学習", "tests/q01.test.ts");

  it("不合格でも例の列、先頭の0、重複を保ち、HTML は文字として表示する", () => {
    const preview = {
      columns: ["<番号>", "品名"],
      rows: [
        ["007", "<img>"],
        ["007", "<img>"],
      ],
    };
    const result = parse(report(preview));
    expect(result).toEqual(preview);
    const html = sqlPreviewHtml(result);
    expect(html).toContain("2行・2列");
    expect(html).toContain("&lt;番号&gt;");
    expect(html).not.toContain("<img>");
    expect(html.match(/<td>007<\/td>/g)).toHaveLength(2);
    expect(html.match(/&lt;img&gt;/g)).toHaveLength(2);
  });

  it("0行でも見出しを残す。別の問題の実行結果は使わない", () => {
    const empty = { columns: ["order_id"], rows: [] };
    expect(sqlPreviewHtml(parse(report(empty)))).toContain("0行・1列");
    expect(parse(report(empty, "C:/学習/tests/q02.test.ts"))).toBeUndefined();
    expect(sqlPreviewHtml()).toBe("");
  });

  it("壊れた表、巨大な表、文字列以外は受け付けない", () => {
    for (const invalid of [
      null,
      {},
      { columns: [], rows: [] },
      { columns: ["x"], rows: [null] },
      { columns: ["x"], rows: [[{}]] },
      { columns: ["x"], rows: [["a", "b"]] },
      { columns: Array(11).fill("列"), rows: [] },
      { columns: ["x"], rows: Array(21).fill(["a"]) },
      { columns: ["x"], rows: [["a".repeat(121)]] },
    ])
      expect(parse(report(invalid))).toBeUndefined();
  });
});
