import { createHash } from "node:crypto";
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { visit } from "unist-util-visit";
import { isProblemId } from "../../shared/src/tasks/problems.js";
import {
  isProblemPng,
  MAX_PROBLEM_FIGURE_BYTES,
  MAX_PROBLEM_FIGURES,
  type ProblemFigure,
  problemFigurePath,
} from "../../shared/src/tasks/problem-figures.js";

const markdown = unified().use(remarkParse).use(remarkGfm);
const imagePath = /^images\/[a-z0-9][a-z0-9-]*\.png$/;
const LIMIT = 32 * 1024;
const renderingVersion = "mermaid-13.0.0-stella-2";

type Source = { image: string } | { mermaid: string };
type Illustration = { offset: number; alt: string } & Source;

// 教材用の小さなフローチャートと ER 図だけを通す。Mermaid の設定、URL、HTML、
// クリック動作、外部リソースは書けない。実際の構文は生成時に Mermaid 自身が検査する。
function describeMermaid(source: string): string {
  const [type, description, ...lines] = source
    .trim()
    .split("\n")
    .map((line) => line.trim());
  const alt = /^accDescr:\s*(.+)$/.exec(description ?? "")?.[1]?.trim();
  if (!alt || alt.length > 240)
    throw new Error("Mermaid の2行目に accDescr: で図の説明を書いてください");
  if (
    source.length > 2400 ||
    !lines.length ||
    lines.length > 16 ||
    /%%|[<&`\\]|(?:https?|file|data|javascript|command):|\/\/|[{}]\s*[{}]/i.test(source)
  )
    throw new Error("Mermaid の長さ、外部参照または記法が不正です");
  const flow = /^flowchart (LR|TD|TB)$/.test(type);
  if (!flow && type !== "erDiagram")
    throw new Error("Mermaid は flowchart LR・TD・TB か erDiagram を使ってください");
  for (const line of lines) {
    if (!line) continue;
    const nodes = line.split(/\s*-->(?:\|[^|"]{1,25}\|)?\s*/);
    const valid = flow
      ? nodes.length <= 5 &&
        nodes.every((token) =>
          /^[A-Z][A-Z0-9_]{0,15}(?:\["[^"<>]{1,70}"\]|\{"[^"<>]{1,70}"\})?$/.test(token),
        )
      : /^[a-zA-Z][a-zA-Z0-9_]*\s+(?:\|\||\|o|\}o|\}\|)--(?:\|\||o\||o\{|\|\{)\s+[a-zA-Z][a-zA-Z0-9_]*\s*:\s*"[^"<>]{1,60}"$/.test(
          line,
        );
    if (!valid) throw new Error(`Mermaid の記法を確認してください: ${line}`);
  }
  return alt;
}

/** 単独の画像段落と mermaid フェンスだけを図として取り出す。本文・SQL例は再整形しない。 */
export function parseStatementMarkdown(input: string) {
  const source = input.replace(/\r\n?/g, "\n").trimEnd();
  const tree = markdown.parse(source);
  const figures: Illustration[] = [];
  let statement = "";
  let from = 0;
  let images = 0;
  visit(tree, (node) => {
    if (
      node.type === "image" ||
      node.type === "imageReference" ||
      (node.type === "code" && node.lang?.toLowerCase() === "mermaid")
    )
      images++;
    if (node.type === "html") throw new Error("問題文に生の HTML は書けません");
  });
  for (const node of tree.children) {
    const start = node.position?.start.offset;
    const end = node.position?.end.offset;
    if (start === undefined || end === undefined) continue;
    const child = node.type === "paragraph" && node.children.length === 1 ? node.children[0] : null;
    let figure: Source;
    let alt: string;
    if (child?.type === "image") {
      if (!imagePath.test(child.url) || child.title || !child.alt?.trim())
        throw new Error("図は ![図の説明](images/名前.png) の形で書いてください");
      figure = { image: child.url };
      alt = child.alt.trim();
    } else if (node.type === "code" && node.lang === "mermaid") {
      if (node.meta || !source.slice(start, end).endsWith("```"))
        throw new Error("mermaid のコードブロックはバッククォート3個で囲んでください");
      alt = describeMermaid(node.value);
      figure = { mermaid: node.value };
    } else continue;
    if (
      (start > 0 && source.slice(start - 2, start) !== "\n\n") ||
      (end < source.length && source.slice(end, end + 2) !== "\n\n")
    )
      throw new Error("図の前後は空行で区切ってください");
    statement += source.slice(from, start);
    figures.push({ ...figure, alt, offset: statement.length });
    from = end + 2;
  }
  if (images !== figures.length)
    throw new Error("画像と Mermaid は問題文の独立した段落に置いてください");
  if (figures.length > MAX_PROBLEM_FIGURES)
    throw new Error(`図は1問に${MAX_PROBLEM_FIGURES}枚までです`);
  if (figures.length && /^:::.*$/m.test(source))
    throw new Error("図と OS 別ブロックは併用できません");
  statement = (statement + source.slice(from)).trimEnd();
  for (const figure of figures) figure.offset = Math.min(figure.offset, statement.length);
  return { statement, figures };
}

export function renderedFigureName(id: string, index: number, source: string, png: Buffer): string {
  const fingerprint = createHash("sha256")
    .update(renderingVersion)
    .update("\0")
    .update(source)
    .update("\0")
    .update(png)
    .digest("hex");
  return `rendered/${id}-${index + 1}-${fingerprint.slice(0, 24)}.png`;
}

/** 参照する前にディレクトリも含めて列挙し、リンク・想定外の階層・過大なファイルは読まない。 */
export function listStatementFiles(dir: string): Set<string> {
  const files = new Set<string>();
  const walk = (path: string, prefix = "") => {
    const root = lstatSync(path);
    if (!root.isDirectory() || root.isSymbolicLink())
      throw new Error(`問題文にリンクは使えません: ${path}`);
    for (const name of readdirSync(path).sort()) {
      const full = join(path, name);
      const stat = lstatSync(full);
      if (!prefix && (name === "images" || name === "rendered")) {
        walk(full, `${name}/`);
        continue;
      }
      const file = prefix + name;
      if (
        stat.isSymbolicLink() ||
        !stat.isFile() ||
        !(
          imagePath.test(file) ||
          /^rendered\/[a-z0-9-]+-[1-3]-[a-f0-9]{24}\.png$/.test(file) ||
          /^[a-z0-9][a-z0-9-]*\.md$/.test(file)
        )
      )
        throw new Error(`問題文のファイル名または形式が不正です: ${full}`);
      if (stat.size > (prefix ? MAX_PROBLEM_FIGURE_BYTES : LIMIT))
        throw new Error(`問題文または図が大きすぎます: ${full}`);
      files.add(file);
    }
  };
  walk(dir);
  return files;
}

export function checkFigurePng(bytes: Buffer, file: string) {
  if (!isProblemPng(bytes))
    throw new Error(`図は2400×1600以内、400KiB以下の PNG が必要です: ${file}`);
  try {
    PNG.sync.read(bytes, { checkCRC: true });
  } catch {
    throw new Error(`PNG が破損しています: ${file}`);
  }
}

/** task.json を読む入口でのみ執筆形式を展開する。配布には元ファイル名も Mermaid のコードも含めない。 */
export function readProblemStatements(taskDir: string, raw: Record<string, unknown>) {
  const dir = join(taskDir, "statements");
  const files = lstatSync(dir, { throwIfNoEntry: false })
    ? listStatementFiles(dir)
    : new Set<string>();
  const used = new Set<string>();
  const media: Record<string, string> = {};
  const read = (path: string) => {
    if (!files.has(path)) throw new Error(`問題文または図が見つかりません: ${dir}/${path}`);
    used.add(path);
    return readFileSync(join(dir, path));
  };
  const problems = Array.isArray(raw.problems)
    ? raw.problems.map((problem: unknown) => {
        if (!problem || typeof problem !== "object" || Array.isArray(problem)) return problem;
        const { id, statementFile, figures, ...rest } = problem as Record<string, unknown>;
        if (figures !== undefined)
          throw new Error("figures は生成項目です。図は問題文の Markdown に書いてください");
        if (statementFile === undefined) return problem;
        if (
          typeof id !== "string" ||
          !isProblemId(id) ||
          statementFile !== `statements/${id}.md` ||
          rest.statement !== undefined
        )
          throw new Error(
            `statementFile は statements/<問題 ID>.md だけを指定でき、statement と併用できません: ${taskDir}`,
          );
        const file = `${id}.md`;
        const source = new TextDecoder("utf-8", { fatal: true }).decode(read(file));
        try {
          const parsed = parseStatementMarkdown(source);
          const images = parsed.figures.map((figure, index): ProblemFigure => {
            const { offset, alt } = figure;
            const path =
              "image" in figure
                ? figure.image
                : [...files].find((file) => file.startsWith(`rendered/${id}-${index + 1}-`));
            const png = path && read(path);
            if (
              !path ||
              !png ||
              ("mermaid" in figure && path !== renderedFigureName(id, index, figure.mermaid, png))
            )
              throw new Error(
                "Mermaid の図が未生成または古くなっています。figures:render を実行してください",
              );
            checkFigurePng(png, path);
            const sha256 = createHash("sha256").update(png).digest("hex");
            media[problemFigurePath(sha256)] = png.toString("base64");
            return { offset, alt, sha256 };
          });
          return {
            id,
            ...rest,
            statement: parsed.statement,
            ...(images.length ? { figures: images } : {}),
          };
        } catch (error) {
          throw new Error(`${dir}/${file}: ${error instanceof Error ? error.message : error}`);
        }
      })
    : raw.problems;
  for (const file of files) {
    if (!used.has(file)) throw new Error(`未使用の問題文または図です: ${dir}/${file}`);
  }
  return { task: { ...raw, problems }, media };
}
