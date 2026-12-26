import { describe, expect, it } from "vitest";
import {
  collectShotNames,
  buildReleaseBody,
  extractChangelogSection,
  parseChangelogItems,
  parseSummary,
  releaseProductName,
  stripShotLines,
} from "./release-notes.js";

describe("extractChangelogSection", () => {
  it.each(["[1.2.0]", "1.2.0", "[1.2.0] - 2026-11-22", "1.2.0 (2026-11-22)"])(
    "extracts the section headed by %s",
    (heading) => {
      const markdown = `# CHANGELOG\n\n## ${heading}\n\n### 追加\n\n- 変更点\n  \n## [1.1.0]\n- 前の変更点`;
      expect(extractChangelogSection(markdown, "1.2.0")).toBe("### 追加\n\n- 変更点");
    },
  );

  it("matches the full version and reads a CRLF section at the end", () => {
    const markdown = "## 1.2.10\r\n- 別の版\r\n## 1.2.0\r\n\r\n    本文\r\n  \r\n";
    expect(extractChangelogSection(markdown, "1.2.0")).toBe("    本文");
    expect(extractChangelogSection(markdown, "1.2")).toBeNull();
    expect(extractChangelogSection("## 1.2.10\n- 別の版", "1.2.0")).toBeNull();
  });

  it("returns null when the section has no body", () => {
    expect(extractChangelogSection("## 1.2.0\n \n## 1.1.0\n本文", "1.2.0")).toBeNull();
    expect(extractChangelogSection("## 1.2.0", "1.2.0")).toBeNull();
  });
});

describe("parseSummary", () => {
  it("trims whitespace and accepts a summary at the length limit", () => {
    const summary = "要".repeat(1500);
    expect(parseSummary({ summary: ` ${summary} ` })).toBe(summary);
  });

  it.each([null, {}, { summary: 1 }, { summary: "  " }, { summary: "要".repeat(1501) }])(
    "rejects invalid summary %j",
    (value) => {
      expect(parseSummary(value)).toBeNull();
    },
  );
});

it("uses both product names and adds the VSIX instructions to the extension release", () => {
  expect(releaseProductName("web")).toBe("Web");
  expect(releaseProductName("vscode")).toBe("VS Code 拡張");
  const args = { summary: "概要", section: "### 追加\n- 変更", commitSha: "abc123" };
  const details = "<details><summary>CHANGELOG の全文</summary>\n\n### 追加\n- 変更\n\n</details>";
  const commit = "この版を最初に公開したコミット: abc123";
  const vsix =
    "Marketplace から自動で更新されます。手動で入れる場合は .vsix をダウンロードし、VS Code の「Extensions: Install from VSIX...」でインストールしてください。";
  expect(buildReleaseBody({ ...args, product: "web" })).toBe(`概要\n\n${details}\n\n${commit}`);
  expect(buildReleaseBody({ ...args, product: "vscode" })).toBe(
    `概要\n\n${details}\n\n${vsix}\n\n${commit}。同じ版で .vsix を差し替えた場合、ビルド元のコミットは添付ファイルの名前に付いています。`,
  );
});

describe("parseChangelogItems", () => {
  it("uses headings as item boundaries and extracts ordered standalone shots", () => {
    const result = parseChangelogItems(
      "\r\n### 課題の画面  \r\n\r\n最初の行  \r\n\r\n- 補足\r\n  ![提出画面](shot:task-1)  \r\n![詳細](shot:detail)\r\n\r\n### 次の変更\r\n![もう一度](shot:task-1)",
    );
    expect(result).toEqual({
      items: [
        {
          shots: ["task-1", "detail"],
        },
        { shots: ["task-1"] },
      ],
      errors: [],
    });
    expect(collectShotNames(result.items)).toEqual(["task-1", "detail"]);
  });

  it("groups unindented prose separately and uses indented lines as bullet continuations", () => {
    expect(
      parseChangelogItems(
        "冒頭の説明\n\n- 最初  \n  続き\n  ![画面](shot:screen)\n\n* 変更\n  - 補足\n最後の説明\n続き",
      ),
    ).toEqual({
      items: [{ shots: [] }, { shots: ["screen"] }, { shots: [] }, { shots: [] }],
      errors: [],
    });
  });

  it.each([
    ["+ ", "+ "],
    ["1. ", "2.\t"],
    ["1)\t", "2) "],
  ])("groups %s and %s with separate shot limits", (first, second) => {
    const section = `${first}最初\n  ![一](shot:a)\n  ![二](shot:b)\n${second}次\n  ![三](shot:c)`;
    expect(parseChangelogItems(section)).toEqual({
      items: [
        {
          shots: ["a", "b"],
        },
        { shots: ["c"] },
      ],
      errors: [],
    });
    expect(
      parseChangelogItems(
        section.replace("\n  ![二](shot:b)", "\n  ![二](shot:b)\n  ![四](shot:d)"),
      ).errors,
    ).toEqual(["「最初」: 画像は 1 項目につき 2 枚までです"]);
  });

  it("keeps a section with no headings or bullets together", () => {
    expect(parseChangelogItems("\n最初の行\n\n次の行\n  ")).toEqual({
      items: [{ shots: [] }],
      errors: [],
    });
  });

  it("ignores blank lines before the first bullet", () => {
    expect(parseChangelogItems("\n  \n- 変更\n")).toEqual({
      items: [{ shots: [] }],
      errors: [],
    });
  });

  it("reports prose and bullets before the first heading", () => {
    expect(parseChangelogItems("- 見出しの前\n### 項目\n- 補足").errors).toEqual([
      "「見出しの前」: 最初の ### 見出しより前に本文があります",
    ]);
  });

  it.each([
    ["![ ](shot:valid)", "画像の説明が空"],
    ["![説明](shot:bad--name)", "画像の名前"],
    ["![説明](shot:UPPER)", "画像の名前"],
    ["![説明](shot:)", "画像の名前"],
    ["文中の ![説明](shot:valid)", "画像は ![説明](shot:名前) を単独の行"],
    ["文中の ![説明](foo.png)", "画像は ![説明](shot:名前) を単独の行"],
    ["![説明](https://example.com/manual.png)", "画像は ![説明](shot:名前) を単独の行"],
  ])("reports invalid shot syntax %s with the item label", (line, reason) => {
    const label = "先".repeat(30);
    expect(parseChangelogItems(`- ${label}残り\n  ${line}`).errors).toEqual([
      expect.stringContaining(`「${label}」: ${reason}`),
    ]);
  });

  it("reports more than two shots in the same item", () => {
    expect(
      parseChangelogItems("### 表示\n![一](shot:a)\n![二](shot:b)\n![三](shot:c)").errors,
    ).toEqual(["「表示」: 画像は 1 項目につき 2 枚までです"]);
  });
});

describe("stripShotLines", () => {
  it("removes standalone shot lines across releases and preserves the other lines and endings", () => {
    const markdown =
      "# CHANGELOG\r\n\r\n## 1.2.0\r\n+ 説明  \r\n  ![画面](shot:screen) \r\n\r\n## 1.1.0\n![以前](shot:old)\n文中の ![例](shot:example)\n![画像](./manual.png)\n";
    expect(stripShotLines(markdown)).toBe(
      "# CHANGELOG\r\n\r\n## 1.2.0\r\n+ 説明  \r\n\r\n## 1.1.0\n文中の ![例](shot:example)\n![画像](./manual.png)\n",
    );
  });

  it("preserves whether the last line ends with a newline when removing a final shot", () => {
    expect(stripShotLines("本文\r\n![画面](shot:screen)\r\n")).toBe("本文\r\n");
    expect(stripShotLines("本文\r\n![画面](shot:screen)")).toBe("本文");
    expect(stripShotLines("![画面](shot:screen)\r\n")).toBe("\r\n");
  });
});
