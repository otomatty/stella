import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { statementParts } from "../../shared/src/tasks/problem-figures.js";
import {
  checkFigurePng,
  parseStatementMarkdown,
  readProblemStatements,
  renderedFigureName,
} from "./problem-statements.js";

const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/qH1jAAAAEklEQVR4AWP8DwQMSICJAQ0AAH3oBACtexrhAAAAAElFTkSuQmCC",
  "base64",
);
const digest = createHash("sha256").update(png).digest("hex");
const diagram = 'flowchart LR\n  accDescr: 注文から人を調べる\n  A["注文"] --> B["顧客"]';
const mermaid = (source: string) => "```mermaid\n" + source + "\n```";
const problem = { id: "q01", title: "名前", folder: true, statementFile: "statements/q01.md" };
const roots: string[] = [];

function fixture(content: string) {
  const dir = mkdtempSync(join(tmpdir(), "stella-figures-"));
  roots.push(dir);
  mkdirSync(join(dir, "statements"));
  writeFileSync(join(dir, problem.statementFile), content);
  return dir;
}
afterEach(() => {
  for (const dir of roots.splice(0)) rmSync(dir, { recursive: true, force: true });
});

describe("問題の Markdown 原稿", () => {
  it("図を本文から分け、CRLF・表・コード例・画像と Mermaid の順番を保つ", () => {
    const tail = "| 値 |\n| --- |\n| 42 |\n\n```sql\nSELECT 42;\n```";
    const before = "問題 🗃️\n\n";
    const source =
      before + "![白い例](images/sample.png)\n\n" + mermaid(diagram) + "\n\n" + tail + "\n";
    const dir = fixture(source.replaceAll("\n", "\r\n"));
    mkdirSync(join(dir, "statements/images"));
    mkdirSync(join(dir, "statements/rendered"));
    writeFileSync(join(dir, "statements/images/sample.png"), png);
    const rendered = renderedFigureName("q01", 1, diagram, png);
    writeFileSync(join(dir, "statements", rendered), png);
    const result = readProblemStatements(dir, { problems: [problem] });
    const figures = [
      { offset: before.length, alt: "白い例", sha256: digest },
      { offset: before.length, alt: "注文から人を調べる", sha256: digest },
    ];
    expect(result.task.problems).toEqual([
      { id: "q01", title: "名前", folder: true, statement: before + tail, figures },
    ]);
    expect(statementParts(before + tail, figures)).toEqual([before, ...figures, tail]);
    expect(Object.keys(result.media)).toEqual([`problem-media/${digest}.png`]);
    expect(JSON.stringify(result)).not.toMatch(/flowchart|sample\.png|statementFile/);
  });
  it("既存の statement は変えず、二重の指定や他の場所を拒否する", () => {
    const inline = { id: "q01", statement: "本文" };
    const absent = mkdtempSync(join(tmpdir(), "stella-inline-"));
    roots.push(absent);
    expect(readProblemStatements(absent, { problems: [inline] }).task.problems).toEqual([inline]);
    for (const obj of [
      { ...problem, statement: "本文" },
      { ...problem, statementFile: "private/solution.md" },
      { ...problem, statementFile: "statements/q02.md" },
      { ...problem, figures: [] },
    ]) {
      expect(() => readProblemStatements(absent, { problems: [obj] })).toThrow();
    }
    expect(() => readProblemStatements(absent, { problems: [problem] })).toThrow("見つかりません");
  });
  it.each([
    "![図](https://example.com/a.png)",
    "![図](../private/solution.png)",
    "![図](images/test.svg)",
    "![図](data:image/png;base64,xyz)",
    "![](images/sample.png)",
    "文中![図](images/sample.png)",
    "![図][url]\n\n[url]: images/sample.png",
    '<img src="x">',
    "![図](images/../sample.png)",
    mermaid("flowchart LR\nA --> B"),
    mermaid(diagram + '\n  click A "https://example.com"'),
    mermaid(diagram + "\n  %%{init: {}}%%"),
    mermaid(diagram + "\n  style A fill:red"),
    mermaid(diagram.replace("注文", "<script>")),
    mermaid(diagram.replace("flowchart LR", "sequenceDiagram")),
    mermaid(diagram).slice(0, -3),
    ["a", ...Array(4).fill("![図](images/test.png)")].join("\n\n"),
  ])("サポートしない図を拒む　%s", (source) => {
    expect(() => parseStatementMarkdown(source)).toThrow();
  });
  it("外部のディレクトリへのリンクをたどらない", () => {
    const dir = fixture("本文\n\n![図](images/sample.png)");
    mkdirSync(join(dir, "private"));
    writeFileSync(join(dir, "private/sample.png"), png);
    symlinkSync(
      join(dir, "private"),
      join(dir, "statements/images"),
      process.platform === "win32" ? "junction" : "dir",
    );
    expect(() => readProblemStatements(dir, { problems: [problem] })).toThrow("リンク");
  });
  it("欠落・壊れたPNG・孤立した原稿・取り残した生成物を検出する", () => {
    const dir = fixture("読む\n\n![図](images/sample.png)");
    const run = () => readProblemStatements(dir, { problems: [problem] });
    expect(run).toThrow("見つかりません");
    const broken = Buffer.from(png);
    broken[43] ^= 1;
    expect(() => checkFigurePng(broken, "sample.png")).toThrow("破損");
    writeFileSync(join(dir, "statements/q02.md"), "未使用");
    writeFileSync(join(dir, problem.statementFile), "本文");
    expect(run).toThrow("未使用");
    const target = fixture("本文\n\n" + mermaid(diagram));
    const load = () => readProblemStatements(target, { problems: [problem] });
    expect(load).toThrow("figures:render");
    mkdirSync(join(target, "statements/rendered"));
    const name = renderedFigureName("q01", 0, diagram, png);
    writeFileSync(join(target, "statements", name), png);
    expect(load).not.toThrow();
    writeFileSync(
      join(target, problem.statementFile),
      "本文\n\n" + mermaid(diagram.replace("顧客", "会員")),
    );
    expect(load).toThrow("古く");
    writeFileSync(join(target, problem.statementFile), "本文");
    expect(load).toThrow("未使用");
  });
});
