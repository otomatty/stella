import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";
import {
  PROBLEM_FIGURE_MARKER,
  problemCommentMarkdown,
  problemFigureMarkerLines,
} from "./problem-markdown.js";

const chapter = fileURLToPath(new URL("../../../content/stages/devlab-ts-ch03/", import.meta.url));
const normalized = (text: string) => text.replace(/[^\p{L}\p{N}]/gu, "");

it("03章の170問で文と値を保持し、ラベル・フェンス・図を整える", () => {
  const files = globSync("modules/*/tasks/*/starter/src/*.ts", { cwd: chapter });
  expect(files).toHaveLength(170);
  for (const file of files) {
    const source = readFileSync(join(chapter, file), "utf8");
    const details = readComment(source);
    const output = problemCommentMarkdown(details);
    const lines = output.split("\n");
    const outputText = normalized(output);
    checkSections(details, output, file);

    let namedExample = false;
    for (const raw of details) {
      const line = raw.trim();
      if (line.startsWith("例:")) namedExample = line === "例:";
      else if (raw.trim() && !raw.startsWith("    ")) namedExample = false;

      // 見出し・宣言・呼び出しが示すラベルと定型句を除き、各行の内容を照合する。
      const content = namedExample
        ? line.replace(/^(?:[A-Za-z_$][\w$]*|結果):\s*/, "")
        : line.replace(/^(?:引数|戻り値|条件|補足|値|型|例):\s*/, "");
      if (line === "引数: なし" || /^戻り値: 次の(?:どちら|どれ)か$/.test(line)) continue;
      const parts = line.startsWith("引数:") ? content.split("※", 2) : [content];
      for (const part of parts) {
        const text = normalized(part);
        if (text) expect(outputText, `${file} / ${line}`).toContain(text);
      }
    }
    expect(output, file).not.toMatch(/(?:引数|戻り値|結果)[:：]/);
    expect(problemFigureMarkerLines(lines), file).toHaveLength(
      details.filter((line) => line.trim() === PROBLEM_FIGURE_MARKER).length,
    );
    let fence: string | undefined;
    for (const line of lines) {
      if (fence) {
        if (line === fence) fence = undefined;
      } else {
        const opening = /^(`{3,})ts$/.exec(line);
        if (opening) fence = opening[1];
        else expect(line, file).not.toMatch(/^`{3,}$/);
      }
    }
    expect(fence, file).toBeUndefined();
  }
});

function readComment(source: string) {
  const lines = source.split(/\r?\n/);
  const end = lines.findIndex((line) => !line.startsWith("//"));
  return lines.slice(1, end === -1 ? undefined : end).map((line) => line.replace(/^\/\/ ?/, ""));
}

// 空白の違いだけを許し、引用符内の空白や記号は値の一部として照合する。
const compactCode = (code: string) =>
  code.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\s+/g, (token) => token.trim());

function checkSections(details: string[], output: string, file: string) {
  const heading = /^(\d+\. )?(?:(型|定数) )?([A-Za-z_$][\w$]*)$/;
  const expected = details.flatMap((line, index) => {
    const match = heading.exec(line);
    return match ? [{ number: match[1] ?? "", kind: match[2], name: match[3], index }] : [];
  });
  const rendered = Array.from(output.matchAll(/^## (.+)$/gm));
  expect(
    rendered.map((match) => match[1]),
    file,
  ).toEqual(
    expected.map(({ number, kind, name }) => number + (kind ? kind + " " : "") + "`" + name + "`"),
  );

  for (const [position, { index, kind, name }] of expected.entries()) {
    const section = details.slice(index + 1, expected[position + 1]?.index);
    const body = output.slice(rendered[position].index, rendered[position + 1]?.index);
    const where = `${file} / ${name}`;
    const fences = (markdown: string) =>
      Array.from(markdown.matchAll(/^(`{3,})ts\n([\s\S]*?)^\1$/gm), (match) => match[2].trimEnd());

    if (!kind) {
      const args = section.flatMap((line) => {
        const arg = /^  引数: (\w+\??)（(.+?)）(?:※.*)?$/.exec(line);
        return arg ? [`${arg[1]}: ${arg[2]}`] : [];
      });
      const [declaration] = fences(body);
      const signature = compactCode(`${name}(${args.join(",")})`);
      expect(compactCode(declaration ?? "").slice(0, signature.length), where).toBe(signature);
    }

    const rows = body.split("\n").flatMap((line) => {
      const row = /^\| (.*?) (?<!\\)\| (.*?) \|$/.exec(line);
      return row ? [row.slice(1).map((cell) => cell.replace(/`/g, "").replace(/\\\|/g, "|"))] : [];
    });
    const expectedRows: string[][] = [];
    const examples: string[] = [];
    let label = kind ?? "";
    for (const [offset, raw] of section.entries()) {
      const field = /^  (引数|戻り値|値|型|条件|補足|例):\s*(.*)$/.exec(raw);
      if (field) label = field[1];
      if (field?.[1] === "例") {
        if (field[2]) {
          examples.push(field[2]);
          continue;
        }
        const parts: string[] = [];
        for (const valueLine of section.slice(offset + 1)) {
          if (!/^ {4}\S|^ {6}/.test(valueLine) || valueLine.trim() === PROBLEM_FIGURE_MARKER) break;
          const entry = /^ {4}(?:\w+|結果):\s*(.*)$/.exec(valueLine);
          if (entry) parts.push(entry[1]);
          else parts[parts.length - 1] += "\n" + valueLine.trimStart();
        }
        const result = parts.pop();
        expect(result, where).toBeDefined();
        examples.push(`${name}(${parts.join(", ")}) → ${result}`);
      } else if (!field && ["戻り値", "値", "型"].includes(label) && raw.includes(" → ")) {
        expectedRows.push(raw.trim().split(" → ", 2));
      }
    }
    const headers = new Set(["場合", "返す項目", "名前", "---"]);
    expect(
      rows.filter(([left]) => !headers.has(left)),
      `${where} / 表`,
    ).toEqual(expectedRows);
    const exampleBlocks = body
      .split(/^\*\*例\*\*$/m)
      .slice(1)
      .flatMap(fences);
    expect(exampleBlocks.map(compactCode), `${where} / 例`).toEqual(examples.map(compactCode));
  }
}
