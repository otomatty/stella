import { createHash } from "node:crypto";
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { parseVideoArt } from "./video-art.js";

export const PROBLEM_DIAGRAM_ASSET_FOLDER = "problem-figures";
const WEBP_LIMIT = 200 * 1024;
const svgDecoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
const svgNamespace = "http://www.w3.org/2000/svg";
const xlinkNamespace = "http://www.w3.org/1999/xlink";
const sourceName = /^([a-z0-9][a-z0-9-]*)\.svg$/;
const outputName = /^([a-z0-9][a-z0-9-]*)-[a-f0-9]{24}\.webp$/;
const renderHelp = "bun run --filter=@stella/content figures:render <ステージ> を実行してください";

function xmlText(value: string, fail: (reason: string) => never): string {
  return value.replace(/&(?:#x[\da-fA-F]+|#\d+|amp|lt|gt|apos|quot);|&/g, (entity) => {
    switch (entity) {
      case "&amp;":
        return "&";
      case "&lt;":
        return "<";
      case "&gt;":
        return ">";
      case "&apos;":
        return "'";
      case "&quot;":
        return '"';
    }
    if (entity === "&") return fail("不正な XML 文字参照です");
    const hex = entity.startsWith("&#x");
    const point = Number.parseInt(entity.slice(hex ? 3 : 2, -1), hex ? 16 : 10);
    if (
      point === 9 ||
      point === 10 ||
      point === 13 ||
      (point >= 32 && point <= 0xd7ff) ||
      (point >= 0xe000 && point <= 0xfffd) ||
      (point >= 0x10000 && point <= 0x10ffff)
    )
      return String.fromCodePoint(point);
    return fail("不正な XML 文字参照です");
  });
}

function checkFontSize(size: string, fail: (reason: string) => never) {
  if (!/^\d+(?:\.\d+)?(?:px)?$/i.test(size.trim()) || Number.parseFloat(size) < 16)
    fail("font-size は 16 以上にしてください");
}

export function parseProblemDiagram(svg: string, file: string) {
  const fail = (reason: string): never => {
    throw new Error(`${file}: ${reason}`);
  };
  if (/<!\s*(?:DOCTYPE|ENTITY)\b/i.test(svg)) fail("DOCTYPE・ENTITY は使えません");
  // ブラウザーを使わず、引用符内の > と XML の階層を区別する。
  const tokens =
    /<!--[\s\S]*?-->|<\/?[A-Za-z][\w.-]*(?:\s+[\w:.-]+\s*=\s*(?:"[^"<]*"|'[^'<]*'))*\s*\/?>|[^<]+/gy;
  const attributes = /\s+([\w:.-]+)\s*=\s*(?:"([^"<]*)"|'([^'<]*)')/g;
  const stack: string[] = [];
  const artNames = new Set<string>();
  let dimensions: { width: number; height: number } | undefined;
  let desc: string | undefined;
  const body = svg.replace(
    /^\uFEFF?(?:<\?xml\s+version=["']1\.0["'](?:\s+encoding=["']UTF-8["'])?\s*\?>)/i,
    "",
  );
  let cursor = 0;
  while (cursor < body.length) {
    const token = tokens.exec(body)?.[0] ?? fail("SVG の XML 構造が不正です");
    cursor = tokens.lastIndex;
    if (token.startsWith("<!--")) {
      if (token.slice(4, -3).includes("--")) fail("XML コメントが不正です");
      continue;
    }
    if (!token.startsWith("<")) {
      if (!stack.length && token.trim()) fail("svg 要素の外に文字があります");
      const value = xmlText(token, fail);
      if (stack.length === 2 && stack[1] === "desc") desc += value;
      continue;
    }
    const tag = /^<\/?([\w.-]+)/.exec(token)?.[1] ?? fail("要素名が不正です");
    if (token.startsWith("</")) {
      if (!/^<\/[\w.-]+\s*>$/.test(token) || stack.pop() !== tag)
        fail(`閉じタグが対応していません: ${tag}`);
      continue;
    }
    if (/^(?:script|foreignObject|style|a|use|set)$|^animate/i.test(tag))
      fail(`<${tag}> 要素は使えません`);
    if (stack.length === 2 && stack[1] === "desc") fail("desc は文字だけにしてください");
    const attrs = new Map<string, string>();
    for (const [, name, doubleQuoted, singleQuoted] of token.matchAll(attributes)) {
      if (attrs.has(name)) fail(`属性が重複しています: ${name}`);
      const value = xmlText(doubleQuoted ?? singleQuoted, fail);
      attrs.set(name, value);
      const localName = name.split(":").at(-1)?.toLowerCase();
      if (localName?.startsWith("on")) fail(`イベント属性 ${name} は使えません`);
      if (name === "xmlns" && value !== svgNamespace) fail("SVG の名前空間が不正です");
      if (
        name.includes(":") &&
        !(
          name === "xml:space" ||
          name === "xlink:href" ||
          (name === "xmlns:xlink" && value === xlinkNamespace)
        )
      )
        fail(`名前空間付きの属性 ${name} は使えません`);
      if (localName === "href") {
        const art = /^art:([a-z0-9-]+)$/.exec(value);
        if (!art || tag !== "image") return fail("href は image の art:<名前> だけ指定できます");
        artNames.add(art[1]);
      }
      if (
        /\\|\/\*/.test(value) ||
        /url\s*\(/i.test(value.replace(/url\(\s*(['"]?)#[\w.-]+\1\s*\)/gi, ""))
      )
        fail("url(...) は url(#id) だけ指定できます");
      if (localName === "font-size") checkFontSize(value, fail);
      if (name === "style") {
        for (const size of value.matchAll(/(?:^|;)\s*font-size\s*:\s*([^;]+)/gi))
          checkFontSize(size[1].replace(/\s*!important\s*$/i, ""), fail);
        if (/(?:^|;)\s*font\s*:/i.test(value)) fail("font は font-size で指定してください");
      }
    }
    if (tag === "image" && attrs.has("href") === attrs.has("xlink:href"))
      fail("image には挿絵の href を 1 つだけ指定してください");
    if (!stack.length) {
      if (tag !== "svg" || dimensions) fail("ルート要素は svg 1 つにしてください");
      const fields = attrs
        .get("viewBox")
        ?.trim()
        .split(/\s*,\s*|\s+/);
      const viewBox = fields?.every((field) =>
        /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(field),
      )
        ? fields.map(Number)
        : undefined;
      if (viewBox?.length !== 4 || !viewBox.every(Number.isFinite))
        return fail("viewBox に 4 つの数値を指定してください");
      const [, , width, height] = viewBox;
      if (width <= 0 || width > 760 || height <= 0 || height > 640)
        fail("viewBox の幅は 760、高さは 640 以下の正の数にしてください");
      dimensions = { width, height };
    } else if (stack.length === 1 && tag === "desc") {
      if (desc !== undefined) fail("svg 直下の desc は 1 つだけにしてください");
      desc = "";
    }
    if (!token.endsWith("/>")) stack.push(tag);
  }
  if (stack.length || !dimensions) return fail("SVG の XML 構造が不正です");
  const alt = desc?.trim() ?? "";
  if (!alt || /[\r\n\u2028\u2029]/.test(desc ?? "") || [...alt].length > 240)
    fail("svg 直下の desc に改行なしで 1〜240 文字の説明を書いてください");
  return { svg: body, alt, ...dimensions, artNames: [...artNames].sort() };
}

/** WebP のヘッダーだけで容量とキャンバスの寸法を検査する。 */
export function checkDiagramWebp(bytes: Buffer, file: string, art = false) {
  if (bytes.length > WEBP_LIMIT) throw new Error(`${file}: WebP は 200 KiB までです`);
  let width = 0;
  let height = 0;
  if (
    bytes.length >= 25 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.readUInt32LE(4) === bytes.length - 8 &&
    bytes.toString("ascii", 8, 12) === "WEBP"
  ) {
    const chunk = bytes.toString("ascii", 12, 16);
    const size = bytes.readUInt32LE(16);
    if (20 + size + (size % 2) <= bytes.length) {
      if (chunk === "VP8X" && size === 10) {
        width = bytes.readUIntLE(24, 3) + 1;
        height = bytes.readUIntLE(27, 3) + 1;
      } else if (chunk === "VP8L" && size >= 5 && bytes[20] === 0x2f) {
        const packed = bytes.readUInt32LE(21);
        width = (packed & 0x3fff) + 1;
        height = ((packed >>> 14) & 0x3fff) + 1;
      } else if (
        chunk === "VP8 " &&
        size >= 10 &&
        bytes[23] === 0x9d &&
        bytes[24] === 1 &&
        bytes[25] === 0x2a
      ) {
        width = bytes.readUInt16LE(26) & 0x3fff;
        height = bytes.readUInt16LE(28) & 0x3fff;
      }
    }
  }
  if (!width || !height) throw new Error(`${file}: WebP のヘッダーが不正です`);
  if (art && Math.max(width, height) > 1024)
    throw new Error(`${file}: 挿絵の長辺は 1024 px までです`);
}

export function renderedDiagramName(
  id: string,
  svg: string,
  art: ReadonlyMap<string, Buffer>,
  webp: Buffer,
): string {
  const hash = createHash("sha256").update("problem-svg-v1\0").update(svg).update("\0");
  for (const [, bytes] of [...art].sort(([a], [b]) => (a < b ? -1 : Number(a > b))))
    hash.update(bytes).update("\0");
  return `${id}-${hash.update(webp).digest("hex").slice(0, 24)}.webp`;
}

function stat(path: string) {
  return lstatSync(path, { throwIfNoEntry: false });
}

function readArt(contentRoot: string, names: string[]): Map<string, Buffer> {
  if (!names.length) return new Map();
  const dir = join(contentRoot, "figure-art");
  const catalogFile = join(dir, "art.json");
  if (!stat(dir)?.isDirectory() || !stat(catalogFile)?.isFile())
    throw new Error(`${catalogFile}: 挿絵の台帳が必要です。リンクは使えません`);
  const catalog = parseVideoArt(JSON.parse(readFileSync(catalogFile, "utf8")));
  return new Map(
    names.map((name) => {
      const file = join(dir, `${name}.webp`);
      if (!(name in catalog) || !stat(file)?.isFile())
        throw new Error(`${file}: 挿絵を台帳に登録して画像を用意してください。リンクは使えません`);
      const bytes = readFileSync(file);
      checkDiagramWebp(bytes, file, true);
      return [name, bytes];
    }),
  );
}

export interface TaskDiagram {
  alt: string;
  file: string;
  sourceFile: string;
}

/** 生成コマンドでも使う。古い生成物の内容と名前の一致は呼び出し元で確かめる。 */
export function listTaskDiagramSources(taskDir: string, contentRoot: string) {
  const dir = join(taskDir, "figures");
  const directory = stat(dir);
  if (!directory) return [];
  const invalid = (file: string, reason: string): never => {
    throw new Error(`${file}: ${reason}。${renderHelp}`);
  };
  if (!directory.isDirectory()) invalid(dir, "figures はリンクではないディレクトリが必要です");
  const sources = new Map<string, string>();
  const outputs = new Map<string, string>();
  for (const name of readdirSync(dir).sort()) {
    const path = join(dir, name);
    if (name === "rendered" && stat(path)?.isDirectory()) continue;
    const id = sourceName.exec(name)?.[1];
    if (!id || !stat(path)?.isFile()) return invalid(path, "余分なファイルまたはリンクがあります");
    sources.set(id, path);
  }
  const rendered = join(dir, "rendered");
  if (stat(rendered)) {
    for (const name of readdirSync(rendered).sort()) {
      const file = join(rendered, name);
      const id = outputName.exec(name)?.[1];
      if (!id || !sources.has(id) || !stat(file)?.isFile())
        return invalid(file, "対応する SVG のない生成物、余分なファイルまたはリンクがあります");
      if (outputs.has(id)) invalid(file, "生成物が複数あります");
      outputs.set(id, file);
    }
  }
  return [...sources].map(([id, sourceFile]) => {
    let source: string;
    try {
      source = svgDecoder.decode(readFileSync(sourceFile)).replace(/\r\n/g, "\n");
    } catch (cause) {
      throw new Error(`${sourceFile}: SVG を UTF-8 で読み込めません`, { cause });
    }
    const diagram = parseProblemDiagram(source, sourceFile);
    return {
      id,
      sourceFile,
      source,
      diagram,
      art: readArt(contentRoot, diagram.artNames),
      previous: outputs.get(id),
    };
  });
}

export function readTaskDiagrams(taskDir: string, contentRoot: string): Map<string, TaskDiagram> {
  return new Map(
    listTaskDiagramSources(taskDir, contentRoot).map(
      ({ id, sourceFile, source, diagram, art, previous }) => {
        if (!previous) throw new Error(`${sourceFile}: 図が未生成です。${renderHelp}`);
        const bytes = readFileSync(previous);
        if (basename(previous) !== renderedDiagramName(id, source, art, bytes))
          throw new Error(`${previous}: 図の生成物が古いか、内容が変わっています。${renderHelp}`);
        checkDiagramWebp(bytes, previous);
        return [id, { alt: diagram.alt, file: previous, sourceFile }];
      },
    ),
  );
}
