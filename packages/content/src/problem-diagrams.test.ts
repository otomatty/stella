import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  checkDiagramWebp,
  parseProblemDiagram,
  readTaskDiagrams,
  renderedDiagramName,
} from "./problem-diagrams.js";

const webp = Buffer.from(
  "UklGRiYAAABXRUJQVlA4IBoAAAAwAQCdASoQABAAAMASJaQAA3AA/v7deAAAAA==",
  "base64",
);
const wrap = (inner: string, viewBox = "0 0 760 640") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${inner}</svg>`;
const desc = "<desc>入力 &amp; 出力</desc>";
const svg = wrap(desc + '<image href="art:person"/><text font-size="16">値</text>');

describe("SVG の問題図", () => {
  it("寸法と直下の説明、参照する挿絵だけを読む", () => {
    expect(
      parseProblemDiagram(
        wrap(
          desc +
            '<image href="art:z"/><image href="art:a"/><image href="art:z"/>' +
            '<text style="font-size: 16px" fill="url(#color)">値</text>',
        ),
        "q01.svg",
      ),
    ).toMatchObject({ width: 760, height: 640, alt: "入力 & 出力", artNames: ["a", "z"] });
  });

  it.each(["script", "foreignObject", "style", "a", "use", "animate", "animateTransform"])(
    "<%s> を拒否する",
    (tag) => expect(() => parseProblemDiagram(wrap(desc + `<${tag}/>`), "q.svg")).toThrow(tag),
  );

  it.each([
    ["<!DOCTYPE svg>" + svg, "DOCTYPE"],
    ['<!ENTITY art "person">' + svg, "ENTITY"],
    [wrap(desc + '<rect onload="handler()"/>'), "onload"],
    [wrap(desc + '<image href="https://example.com/image.webp"/>'), "href"],
    [wrap(desc + '<text fill="url(https://example.com/color)">値</text>'), "url(#id)"],
    [wrap(desc + '<text style="fill:u&#114;l(external)">値</text>'), "url(#id)"],
    [wrap(desc + '<text font-size="15">値</text>'), "font-size"],
    [wrap(desc + '<text style="font-size: 12px">値</text>'), "font-size"],
    [wrap(desc, "0 0 761 640"), "viewBox"],
    [wrap(desc, "0 0 760 641"), "viewBox"],
    [wrap(desc, "0 0 0 640"), "viewBox"],
    [wrap("<g>" + desc + "</g>"), "desc"],
    [wrap(desc + desc), "desc"],
    [wrap("<desc> </desc>"), "desc"],
    [wrap("<desc>説明\n続き</desc>"), "desc"],
    [wrap(`<desc>${"図".repeat(241)}</desc>`), "desc"],
    [wrap(desc + "<g></text>"), "閉じタグ"],
  ])("SVG の違反を理由つきで拒否する (%s)", (source, reason) => {
    expect(() => parseProblemDiagram(source, "q.svg")).toThrow(reason);
  });
});

describe("課題の図の一覧", () => {
  let root: string;
  let figures: string;
  let rendered: string;
  let art: string;
  let renderedFile: string;

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "problem-diagrams-"));
    figures = join(root, "figures");
    rendered = join(figures, "rendered");
    art = join(root, "figure-art");
    mkdirSync(rendered, { recursive: true });
    mkdirSync(art);
    writeFileSync(join(art, "art.json"), '{"person":{"prompt":"人物","aspect":"1:1"}}');
    writeFileSync(join(art, "person.webp"), webp);
    writeFileSync(join(figures, "q01.svg"), svg);
    renderedFile = join(
      rendered,
      renderedDiagramName("q01", svg, new Map([["person", webp]]), webp),
    );
    writeFileSync(renderedFile, webp);
  });

  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it("問題 ID から alt、WebP と原稿のパスを引く", () => {
    expect(readTaskDiagrams(root, root)).toEqual(
      new Map([
        ["q01", { alt: "入力 & 出力", file: renderedFile, sourceFile: join(figures, "q01.svg") }],
      ]),
    );
  });

  it("CRLF の原稿でも LF から作った生成物を読める", () => {
    const source = svg.replaceAll("><", ">\n<");
    const sourceFile = join(figures, "q01.svg");
    rmSync(renderedFile);
    const file = join(
      rendered,
      renderedDiagramName("q01", source, new Map([["person", webp]]), webp),
    );
    writeFileSync(file, webp);
    writeFileSync(sourceFile, source.replaceAll("\n", "\r\n"));

    expect(readTaskDiagrams(root, root).get("q01")).toEqual({
      alt: "入力 & 出力",
      file,
      sourceFile,
    });
  });

  it.each(["SVG", "挿絵", "生成物"])("%s が変わると古い生成物を拒否する", (input) => {
    const alteredWebp = Buffer.from(webp);
    alteredWebp[alteredWebp.length - 2] ^= 1;
    if (input === "SVG") writeFileSync(join(figures, "q01.svg"), svg + "\n");
    if (input === "挿絵") writeFileSync(join(art, "person.webp"), alteredWebp);
    if (input === "生成物") writeFileSync(renderedFile, alteredWebp);
    expect(() => readTaskDiagrams(root, root)).toThrow(/古い.*figures:render/);
  });

  it("生成物がないと書き出しの手順を案内する", () => {
    rmSync(renderedFile);
    expect(() => readTaskDiagrams(root, root)).toThrow(/未生成.*figures:render/);
  });

  it.each([
    ["notes.txt", "余分"],
    [`rendered/q02-${"a".repeat(24)}.webp`, "対応する SVG のない"],
    [`rendered/q01-${"a".repeat(24)}.webp`, "複数"],
  ])("余分なファイル %s を拒否する", (path, reason) => {
    writeFileSync(join(figures, path), webp);
    expect(() => readTaskDiagrams(root, root)).toThrow(reason);
  });

  it.each(["figures", "rendered", "q01.svg", "WebP"])("%s のリンクを拒否する", (entry) => {
    const path =
      {
        figures,
        rendered,
        "q01.svg": join(figures, "q01.svg"),
        WebP: renderedFile,
      }[entry] ?? "";
    rmSync(path, { recursive: true });
    symlinkSync(join(root, "missing"), path);
    expect(() => readTaskDiagrams(root, root)).toThrow(/リンク.*figures:render/);
  });

  it("台帳にない挿絵を拒否する", () => {
    writeFileSync(join(art, "art.json"), "{}");
    expect(() => readTaskDiagrams(root, root)).toThrow("挿絵を台帳に登録");
  });

  it("WebP の上限を検査する", () => {
    const largeArt = Buffer.from(webp);
    largeArt.writeUInt16LE(1025, 26);
    expect(() => checkDiagramWebp(largeArt, "art.webp", true)).toThrow("1024");
    expect(() => checkDiagramWebp(Buffer.alloc(200 * 1024 + 1), "q.webp")).toThrow("200 KiB");
    expect(() => checkDiagramWebp(Buffer.from("invalid"), "q.webp")).toThrow("ヘッダー");
  });
});
