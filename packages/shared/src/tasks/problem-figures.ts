import { sha256Hex } from "./hash.js";

/**
 * 図は執筆時に PNG にそろえる。読み手が指定できるパスや実行するコードは持たせない。
 * offset は図を除いた statement の段落の境目（JS の文字列の位置）。
 */
export interface ProblemFigure {
  offset: number;
  alt: string;
  sha256: string;
}

export const MAX_PROBLEM_FIGURE_BYTES = 400 * 1024;
export const MAX_PROBLEM_FIGURES = 3;
export const FIGURE_FOLDER = "problem-media";
const digestPattern = /^[0-9a-f]{64}$/;

export function problemFigurePath(sha256: string): string {
  if (!digestPattern.test(sha256)) throw new Error("図のハッシュが不正です");
  return `${FIGURE_FOLDER}/${sha256}.png`;
}

export function isProblemFigurePath(path: string): boolean {
  return /^problem-media\/[0-9a-f]{64}\.png$/.test(path);
}

export function readProblemFigures(raw: unknown, statement?: string): ProblemFigure[] | null {
  if (!statement || !Array.isArray(raw) || raw.length === 0 || raw.length > MAX_PROBLEM_FIGURES)
    return null;
  const figures: ProblemFigure[] = [];
  let previous = 0;
  for (const item of raw) {
    if (typeof item !== "object" || item === null || Array.isArray(item)) return null;
    const { offset, alt, sha256 } = item as Record<string, unknown>;
    if (
      typeof offset !== "number" ||
      !Number.isInteger(offset) ||
      offset < previous ||
      offset > statement.length ||
      (offset !== 0 &&
        offset !== statement.length &&
        !statement.slice(0, offset).endsWith("\n\n")) ||
      typeof alt !== "string" ||
      !alt.trim() ||
      alt.length > 240 ||
      /[\r\n]/.test(alt) ||
      typeof sha256 !== "string" ||
      !digestPattern.test(sha256)
    )
      return null;
    figures.push({ offset, alt: alt.trim(), sha256 });
    previous = offset;
  }
  return figures;
}

export function statementParts(
  statement: string,
  figures?: readonly ProblemFigure[],
): (string | ProblemFigure)[] {
  if (!figures?.length) return [statement];
  const parts: (string | ProblemFigure)[] = [];
  let start = 0;
  for (const figure of figures) {
    if (start < figure.offset) parts.push(statement.slice(start, figure.offset));
    parts.push(figure);
    start = figure.offset;
  }
  if (start < statement.length) parts.push(statement.slice(start));
  return parts;
}

/** PNG 署名・IHDR・画素数・末尾を確認する。巨大な展開先や別形式の埋め込みを受け取らない。 */
export function isProblemPng(bytes: Uint8Array): boolean {
  if (bytes.byteLength < 57 || bytes.byteLength > MAX_PROBLEM_FIGURE_BYTES) return false;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const width = view.getUint32(16);
  const height = view.getUint32(20);
  return (
    view.getUint32(0) === 0x89504e47 &&
    view.getUint32(4) === 0x0d0a1a0a &&
    view.getUint32(8) === 13 &&
    view.getUint32(12) === 0x49484452 &&
    width > 0 &&
    width <= 2400 &&
    height > 0 &&
    height <= 1600 &&
    view.getUint32(bytes.byteLength - 12) === 0 &&
    view.getUint32(bytes.byteLength - 8) === 0x49454e44 &&
    view.getUint32(bytes.byteLength - 4) === 0xae426082
  );
}

export async function verifiedProblemPng(bytes: Uint8Array, sha256: string): Promise<boolean> {
  return isProblemPng(bytes) && (await sha256Hex(bytes)) === sha256;
}
