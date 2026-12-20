/**
 * 課題の解答例・誤答の実行を飛ばす鍵。
 * runTask は manifest を直接受け取り、.stella/task.json を読まない。
 * loadTask は拡張で開くときだけ使い、listFiles は .stella を飛ばすため、提出・配布の
 * 照合・lint・整形にも入らない。git-record はコミットの有無・数と ignore を見て、中身は見ない。
 * runner が読むのは id・runner・problems[].id・submit・protected・checks・toolchain・
 * environment・static・git・ci。課題文・Web・レッスンの並びだけの項目は除外する。
 * 迷う項目や今後増える項目は鍵に残す。contentHash は runner に渡さない。
 */

import { createHash } from "node:crypto";
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import type { TaskManifest } from "../../../shared/src/tasks/manifest.js";
import { problemFigurePath } from "../../../shared/src/tasks/problem-figures.js";
import type { TaskSeed } from "../../src/task-content.js";

/** オブジェクトのキー順に依存しない JSON。配列の順は内容の一部として残す。 */
function stable(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value).sort())
      out[key] = stable((value as Record<string, unknown>)[key]);
    return out;
  }
  return value;
}

export interface TaskCheckCacheInput {
  manifest: TaskManifest;
  files: Record<string, string>;
  /** `solution/` から始まる解答例。値は配布と同じ base64。 */
  solution: Record<string, string>;
  solutionRemoves?: string[];
  mutants?: Record<string, Record<string, string>>;
  mutantRemoves?: Record<string, string[]>;
  environment?: string;
  toolFingerprint: string;
}

/** 課題 1 件の検査キャッシュのファイル名 (sha256 の hex)。 */
export function taskCheckCacheKey(input: TaskCheckCacheInput): string {
  const manifest: Record<string, unknown> = { ...input.manifest };
  for (const key of ["title", "kind", "references", "problemSteps"]) delete manifest[key];
  if (input.manifest.problems) {
    manifest.problems = input.manifest.problems.map((problem) => {
      const fields: Record<string, unknown> = { ...problem };
      delete fields.title;
      delete fields.after;
      delete fields.figures;
      return fields;
    });
  }
  const files = { ...input.files };
  delete files[".stella/task.json"];
  // 図の整合性は毎回検査する。配布から除いた場合でも SQL の実行・採点結果は変わらない。
  for (const problem of input.manifest.problems ?? []) {
    for (const figure of problem.figures ?? []) delete files[problemFigurePath(figure.sha256)];
  }
  return createHash("sha256")
    .update(
      JSON.stringify(
        stable({
          version: 2,
          manifest,
          files,
          solution: input.solution,
          solutionRemoves: input.solutionRemoves ?? [],
          mutants: input.mutants ?? {},
          mutantRemoves: input.mutantRemoves ?? {},
          environment: input.environment,
          toolFingerprint: input.toolFingerprint,
        }),
      ),
    )
    .digest("hex");
}

/** 教材から実行に使う入力だけを取り出す。 */
export function taskCheckCacheInput(task: TaskSeed, toolFingerprint: string): TaskCheckCacheInput {
  return {
    manifest: task.bundle.manifest,
    files: task.bundle.files,
    solution: Object.fromEntries(
      Object.entries(task.privateFiles).filter(([key]) => key.startsWith("solution/")),
    ),
    solutionRemoves: task.solutionRemoves,
    mutants: task.mutants,
    mutantRemoves: task.mutantRemoves,
    environment: task.definition.environment,
    toolFingerprint,
  };
}

/**
 * ディレクトリの中身か単独ファイルの指紋。パスは `base` からの相対 (スラッシュ区切り) で、
 * ファイルのバイト列を名前順に畳む。道具 (ランナー・テンプレート・課題の型) 用。
 */
export function directoryFingerprint(roots: readonly { root: string; base: string }[]): string {
  const files: { name: string; path: string }[] = [];
  const walk = (path: string, base: string) => {
    const stat = lstatSync(path);
    if (stat.isSymbolicLink())
      throw new Error(`指紋の対象にシンボリックリンクは使えません: ${path}`);
    if (stat.isDirectory()) {
      for (const name of readdirSync(path).sort()) walk(join(path, name), base);
    } else if (stat.isFile()) {
      const rel = relative(base, path).replaceAll("\\", "/");
      files.push({ name: rel, path });
    }
  };
  for (const { root, base } of roots) walk(root, base);
  files.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  const hash = createHash("sha256");
  for (const file of files) {
    hash.update(file.name);
    hash.update("\0");
    hash.update(readFileSync(file.path));
    hash.update("\0");
  }
  return hash.digest("hex");
}
