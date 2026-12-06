import { lstat, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, expect, it } from "vitest";
import sampleChapter from "../../../.claude/skills/stella-book/references/sample/chapters/ch01.json";
import {
  bookPackageOutputPath,
  bookPreviewOutputPath,
  checkBookFile,
  findStellaRepository,
  isInside,
  newBookFolder,
  packBookFolder,
  previewBookFile,
  repositoryWriteError,
  unpackBookFile,
} from "./book-package-files";
import { BOOK_PACKAGE_LIMITS, type BookParseResult } from "../src/books/book-package";

let root: string;
let folder: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "stella-book-test-"));
  folder = join(root, "my-book");
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

function unwrap<T>(result: BookParseResult<T>): T {
  if (!result.ok) throw new Error(result.errors.join("\n"));
  return result.value;
}

async function createBook(ids: string[]) {
  const path = unwrap(await newBookFolder(folder, " 架空の茶の本 "));
  const metadata = JSON.parse(await readFile(path, "utf8"));
  await writeFile(path, JSON.stringify({ ...metadata, chapters: ids }));
  return metadata;
}

function chapterWithId(id: string) {
  return {
    ...sampleChapter,
    id,
    questions: sampleChapter.questions.map((question, index) => ({
      ...question,
      id: `${id}-q${index + 1}`,
    })),
  };
}

it("new → pack → check → preview が通り、章は book.json の順で出る", async () => {
  const metadata = await createBook(["ch02", "ch01"]);
  expect(metadata).toMatchObject({
    title: "架空の茶の本",
    format: "stella-book",
    version: 2,
    chapters: [],
    id: /^[0-9a-f-]{36}$/,
  });
  for (const id of ["ch01", "ch02"]) {
    await writeFile(join(folder, "chapters", `${id}.json`), JSON.stringify(chapterWithId(id)));
  }

  const result = unwrap(await packBookFolder(folder));
  expect(result.path).toBe(join(folder, "my-book.stellabook.json"));
  expect(result.book.chapters.map((chapter) => chapter.id)).toEqual(["ch02", "ch01"]);
  expect(await readFile(result.path, "utf8")).toBe(`${JSON.stringify(result.book, null, 2)}\n`);
  expect(unwrap(await checkBookFile(result.path))).toEqual(result.book);
  const previewPath = unwrap(await previewBookFile(result.path));
  expect(previewPath).toBe(join(folder, "my-book.stellabook.preview.md"));
  expect(await readFile(previewPath, "utf8")).toContain("#### 問 1 (ch02-q1 / 1 つ選ぶ)");
  const custom = join(root, "review.md");
  expect(unwrap(await previewBookFile(result.path, custom))).toBe(custom);
  expect(await readFile(custom, "utf8")).toBe(await readFile(previewPath, "utf8"));
});

it("book.json が既にあると new は書き換えず、chapters も作らない", async () => {
  await writeFile(join(root, "book.json"), "元の内容");
  expect(await newBookFolder(root, "別の本")).toEqual({
    ok: false,
    errors: [`${join(root, "book.json")}: すでにあります`],
  });
  expect(await readFile(join(root, "book.json"), "utf8")).toBe("元の内容");
  await expect(lstat(join(root, "chapters"))).rejects.toMatchObject({ code: "ENOENT" });
});

it("book.json が既にあると unpack は書き換えず、chapters も作らない", async () => {
  await createBook(["ch01"]);
  await writeFile(join(folder, "chapters", "ch01.json"), JSON.stringify(sampleChapter));
  const { path } = unwrap(await packBookFolder(folder));
  const bookPath = join(root, "book.json");
  await writeFile(bookPath, "元の内容");

  expect(await unpackBookFile(path, root)).toEqual({
    ok: false,
    errors: [`${bookPath}: すでにあります`],
  });
  expect(await readFile(bookPath, "utf8")).toBe("元の内容");
  await expect(lstat(join(root, "chapters"))).rejects.toMatchObject({ code: "ENOENT" });
});

it("unpack は未検査の内容を書き出さない", async () => {
  const path = join(root, "invalid.stellabook.json");
  await writeFile(path, "{");
  expect(await unpackBookFile(path, folder)).toEqual(await checkBookFile(path));
  await expect(lstat(folder)).rejects.toMatchObject({ code: "ENOENT" });
});

it("unpack は既存の章ファイルを残し、作りかけの book.json を片付ける", async () => {
  await createBook(["ch01"]);
  await writeFile(join(folder, "chapters", "ch01.json"), JSON.stringify(sampleChapter));
  const { path } = unwrap(await packBookFolder(folder));
  const restored = join(root, "restored");
  await mkdir(join(restored, "chapters"), { recursive: true });
  const chapterPath = join(restored, "chapters", "ch01.json");
  await writeFile(chapterPath, "元の章");

  expect(await unpackBookFile(path, restored)).toEqual({
    ok: false,
    errors: [`${chapterPath}: 章ファイルがすでにあります`],
  });
  expect(await readFile(chapterPath, "utf8")).toBe("元の章");
  await expect(lstat(join(restored, "book.json"))).rejects.toMatchObject({ code: "ENOENT" });
});

it("unpack は null の項目を省き、再度 pack すると元の JSON に戻る", async () => {
  const original = await createBook(["ch02", "ch01"]);
  const chapter = chapterWithId("ch02");
  await writeFile(
    join(folder, "chapters", "ch02.json"),
    JSON.stringify({
      ...chapter,
      pages: null,
      questions: chapter.questions.map((question) => ({ ...question, page: null })),
    }),
  );
  await writeFile(join(folder, "chapters", "ch01.json"), JSON.stringify(sampleChapter));
  const { path, book } = unwrap(await packBookFolder(folder));

  const restored = join(root, "restored");
  const bookPath = unwrap(await unpackBookFile(path, restored));
  const metadataText = await readFile(bookPath, "utf8");
  const metadata = JSON.parse(metadataText);
  expect(metadata).toEqual({ ...original, authors: [], chapters: ["ch02", "ch01"] });
  expect(metadataText).toBe(`${JSON.stringify(metadata, null, 2)}\n`);
  const chapterPath = join(restored, "chapters", "ch02.json");
  expect(await readFile(chapterPath, "utf8")).toBe(
    `${JSON.stringify(book.chapters[0], (_key, value) => value ?? undefined, 2)}\n`,
  );
  const repacked = unwrap(await packBookFolder(restored));
  expect(await readFile(repacked.path, "utf8")).toBe(await readFile(path, "utf8"));
});

it("章の不足、余分、ID の不一致、壊れた JSON、章の項目をまとめて報告する", async () => {
  await createBook(["missing", "mismatch", "bad", "invalid"]);
  const chapterDir = join(folder, "chapters");
  await writeFile(join(chapterDir, "mismatch.json"), JSON.stringify(sampleChapter));
  await writeFile(join(chapterDir, "bad.json"), "{");
  await writeFile(
    join(chapterDir, "invalid.json"),
    JSON.stringify({ ...chapterWithId("invalid"), summary: "" }),
  );
  await writeFile(join(chapterDir, "extra.json"), "{}");

  const result = await packBookFolder(folder);
  expect(result).toEqual({
    ok: false,
    errors: [
      `${join(chapterDir, "missing.json")}: ファイルがありません`,
      `${join(chapterDir, "mismatch.json")}.id: ファイル名と同じ "mismatch" を指定してください`,
      `${join(chapterDir, "bad.json")}: JSON として読めません`,
      `${join(chapterDir, "extra.json")}: book.json の chapters にありません`,
      `${join(chapterDir, "invalid.json")}.summary: 1〜4000 文字で指定してください`,
    ],
  });
  await expect(lstat(join(folder, "my-book.stellabook.json"))).rejects.toMatchObject({
    code: "ENOENT",
  });
});

it("book.json 自体の壊れた JSON と不正な章の並びを報告する", async () => {
  await createBook(["../escape", "ch01", "ch01"]);
  await writeFile(join(folder, "chapters", "ch01.json"), JSON.stringify(sampleChapter));
  const metadataPath = join(folder, "book.json");
  expect(await packBookFolder(folder)).toEqual({
    ok: false,
    errors: [
      `${metadataPath}.chapters[0]: 英小文字・数字・-・_ の 1〜64 文字の章 ID を指定してください`,
      `${metadataPath}.chapters[2]: "ch01" が重複しています`,
    ],
  });
  await writeFile(metadataPath, "{");
  expect(await packBookFolder(folder)).toEqual({
    ok: false,
    errors: [`${metadataPath}: JSON として読めません`],
  });
});

it("章ファイルをまたぐ問題 ID の重複を報告する", async () => {
  await createBook(["ch01", "ch02"]);
  await writeFile(join(folder, "chapters", "ch01.json"), JSON.stringify(sampleChapter));
  await writeFile(
    join(folder, "chapters", "ch02.json"),
    JSON.stringify({ ...sampleChapter, id: "ch02" }),
  );
  expect(await packBookFolder(folder)).toEqual({
    ok: false,
    errors: sampleChapter.questions.map(
      (question, index) =>
        `${join(folder, "chapters", "ch02.json")}.questions[${index}].id: "${question.id}" が重複しています`,
    ),
  });
});

it("出力が UTF-8 の上限を超えると既存の出力を書き換えない", async () => {
  const ids = Array.from({ length: BOOK_PACKAGE_LIMITS.maxChapters }, (_, index) => `ch${index}`);
  await createBook(ids);
  await Promise.all(
    ids.map((id) => {
      const chapter = chapterWithId(id);
      chapter.summary = "舟".repeat(BOOK_PACKAGE_LIMITS.maxSummaryLength);
      for (const question of chapter.questions)
        question.explanation = "舟".repeat(BOOK_PACKAGE_LIMITS.maxExplanationLength);
      return writeFile(join(folder, "chapters", `${id}.json`), JSON.stringify(chapter));
    }),
  );
  const out = join(root, "big.stellabook.json");
  await writeFile(out, "前の出力");
  expect(await packBookFolder(folder, out)).toEqual({
    ok: false,
    errors: [`${out}: UTF-8 で ${BOOK_PACKAGE_LIMITS.maxBytes} バイトまでです`],
  });
  expect(await readFile(out, "utf8")).toBe("前の出力");
});

it("スキルの見本を検査し、一時フォルダーに書き出せる", async () => {
  const sample = fileURLToPath(
    new URL("../../../.claude/skills/stella-book/references/sample/", import.meta.url),
  );
  const output = join(root, "sample.stellabook.json");
  const { book, path } = unwrap(await packBookFolder(sample, output));
  expect(path).toBe(output);
  expect(book.chapters).toHaveLength(1);
  expect(book.chapters[0].questions).toHaveLength(3);
  expect(unwrap(await checkBookFile(path))).toEqual(book);
});

it("pack の出力で作業ファイルを上書きしたり、章の中に新しいファイルを作ったりできない", async () => {
  await createBook(["ch01"]);
  const chapterPath = join(folder, "chapters", "ch01.json");
  const bookPath = join(folder, "book.json");
  const newPath = join(folder, "chapters", "packed.json");
  const chapterText = JSON.stringify(sampleChapter);
  await writeFile(chapterPath, chapterText);
  const bookText = await readFile(bookPath, "utf8");
  for (const output of [bookPath, chapterPath, newPath]) {
    expect(await packBookFolder(folder, output)).toEqual({
      ok: false,
      errors: [`${output}: 作業フォルダーの book.json と chapters には書き出せません`],
    });
  }
  expect(await readFile(bookPath, "utf8")).toBe(bookText);
  expect(await readFile(chapterPath, "utf8")).toBe(chapterText);
  await expect(lstat(newPath)).rejects.toMatchObject({ code: "ENOENT" });
});

it("preview で入力ファイルを上書きできない", async () => {
  await createBook(["ch01"]);
  await writeFile(join(folder, "chapters", "ch01.json"), JSON.stringify(sampleChapter));
  const { path } = unwrap(await packBookFolder(folder));
  const content = await readFile(path, "utf8");
  expect(await previewBookFile(path, path)).toEqual({
    ok: false,
    errors: [`${path}: 入力ファイルと同じ場所には書き出せません`],
  });
  expect(await readFile(path, "utf8")).toBe(content);
});

it("CLI の書き出し先がリポジトリの中にあるかを判定する", async () => {
  const repo = join(root, "stella");
  const insideFolder = join(repo, "sample");
  const sibling = join(root, "stella-local");
  const alias = join(root, "repo-link");
  await mkdir(repo);
  await symlink(repo, alias, "junction");
  const packOutput = bookPackageOutputPath(insideFolder);
  for (const path of [
    repo,
    insideFolder,
    packOutput,
    bookPreviewOutputPath(packOutput),
    join(repo, "..data", "preview.md"),
    join(alias, "new-folder", "preview.md"),
  ]) {
    expect(await repositoryWriteError(repo, path)).toBe(
      `${path}: STELLA のリポジトリの中には書き出せません。作業フォルダーはリポジトリの外に置いてください`,
    );
  }
  expect(isInside(repo, sibling)).toBe(false);
  expect(await repositoryWriteError(repo, bookPackageOutputPath(sibling))).toBeNull();
});

it("スクリプトのフォルダーから親をたどって STELLA の目印を探す", async () => {
  const repo = join(root, "stella");
  const markerDir = join(repo, "packages/shared/src/books");
  const marker = join(markerDir, "book-package.ts");
  const scripts = join(repo, ".claude/skills/stella-book/scripts");
  const standalone = join(root, "standalone/stella-book/scripts");
  await Promise.all([
    mkdir(markerDir, { recursive: true }),
    mkdir(scripts, { recursive: true }),
    mkdir(standalone, { recursive: true }),
  ]);
  await mkdir(marker);
  expect(await findStellaRepository(scripts)).toBeNull();
  await rm(marker, { recursive: true });
  await writeFile(marker, "");
  expect(await findStellaRepository(scripts)).toBe(repo);
  expect(await findStellaRepository(repo)).toBe(repo);
  expect(await findStellaRepository(standalone)).toBeNull();
});

it("new の直後に pack すると章の置き方を案内する", async () => {
  const path = unwrap(await newBookFolder(folder, "架空の本"));
  expect(await packBookFolder(folder)).toEqual({
    ok: false,
    errors: [
      `${path}.chapters: 章の id を並べてください (例 ["ch01"])。章のファイルは chapters/<id>.json に置きます`,
    ],
  });
});

it("book.json の __proto__ は未知の項目として報告する", async () => {
  const metadata = await createBook(["ch01"]);
  const bookPath = join(folder, "book.json");
  await writeFile(bookPath, JSON.stringify({ ...metadata, chapters: ["ch01"], ["__proto__"]: 1 }));
  await writeFile(join(folder, "chapters", "ch01.json"), JSON.stringify(sampleChapter));
  expect(await packBookFolder(folder)).toEqual({
    ok: false,
    errors: [`${bookPath}.__proto__: 知らない項目です`],
  });
});
