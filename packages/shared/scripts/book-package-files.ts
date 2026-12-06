import { randomUUID } from "node:crypto";
import {
  chmod,
  lstat,
  mkdir,
  open,
  readFile,
  readdir,
  readlink,
  realpath,
  rename,
  stat,
  unlink,
  writeFile,
} from "node:fs/promises";
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import {
  BOOK_PACKAGE_EXTENSION,
  BOOK_PACKAGE_FORMAT,
  BOOK_PACKAGE_LIMITS,
  BOOK_PACKAGE_VERSION,
  type BookPackage,
  type BookParseResult,
  isBookEntryId,
  parseBookChapter,
  parseBookPackage,
  parseBookPackageText,
} from "../src/books/book-package";
import { renderBookPreview } from "../src/books/book-preview";

function fileError(field: string, message: string): BookParseResult<never> {
  return { ok: false, errors: [`${field}: ${message}`] };
}

function isMissing(error: unknown): boolean {
  return error instanceof Error && "code" in error && error.code === "ENOENT";
}

export function isInside(parent: string, child: string): boolean {
  const path = relative(parent, child);
  return path !== ".." && !path.startsWith(`..${sep}`) && !isAbsolute(path);
}

async function resolvedWritePath(input: string): Promise<string> {
  const path = resolve(input);
  try {
    return await realpath(path);
  } catch (error) {
    if (!isMissing(error)) return path;
  }
  const parent = dirname(path);
  if (parent === path) return path;
  // A dangling link can still redirect creation of a new file.
  const target = await readlink(path).catch(() => null);
  if (target !== null) return resolvedWritePath(resolve(parent, target));
  return join(await resolvedWritePath(parent), basename(path));
}

export async function findStellaRepository(start: string): Promise<string | null> {
  let folder = resolve(start);
  while (true) {
    const marker = join(folder, "packages/shared/src/books/book-package.ts");
    if ((await stat(marker).catch(() => null))?.isFile()) return folder;

    const parent = dirname(folder);
    if (parent === folder) return null;
    folder = parent;
  }
}

export async function repositoryWriteError(
  repo: string | null,
  path: string,
): Promise<string | null> {
  const message = `${path}: STELLA のリポジトリの中には書き出せません。作業フォルダーはリポジトリの外に置いてください`;
  // リンク先 (A) と、rename で実際に置き換わる場所 (B = 親フォルダーの実体 + 名前) の両方を確かめる。
  const target = await resolvedWritePath(path);
  const replaced = join(await resolvedWritePath(dirname(path)), basename(path));
  if (repo === null) {
    // スキルをリポジトリの外に写して使うときも、出力先の親にリポジトリがあれば断る。
    const found = (await findStellaRepository(target)) ?? (await findStellaRepository(replaced));
    return found === null ? null : message;
  }
  const realRepo = await resolvedWritePath(repo);
  if (isInside(repo, path) || isInside(realRepo, target) || isInside(realRepo, replaced)) {
    return message;
  }
  return null;
}

export function bookPackageOutputPath(folder: string): string {
  return join(folder, `${basename(folder)}${BOOK_PACKAGE_EXTENSION}`);
}

export function bookPreviewOutputPath(path: string): string {
  const base = path.endsWith(BOOK_PACKAGE_EXTENSION)
    ? path.slice(0, -BOOK_PACKAGE_EXTENSION.length)
    : path;
  return `${base}.stellabook.preview.md`;
}

function jsonText(input: unknown): string {
  return `${JSON.stringify(input, null, 2)}\n`;
}

async function readText(path: string): Promise<BookParseResult<string>> {
  try {
    return { ok: true, value: await readFile(path, "utf8") };
  } catch (error) {
    return fileError(path, isMissing(error) ? "ファイルがありません" : "ファイルを読めません");
  }
}

// 上限 + 1 バイトまでしか読まない。stat のあとに大きくなったファイルや、大きさが 0 と報告されるパイプでも上限を超えて読まない。
export async function readTextUpTo(
  path: string,
  maxBytes: number,
): Promise<BookParseResult<string>> {
  try {
    const handle = await open(path, "r");
    try {
      const limit = maxBytes + 1;
      const buffer = Buffer.alloc(limit);
      let length = 0;
      while (length < limit) {
        const { bytesRead } = await handle.read(buffer, length, limit - length, null);
        if (bytesRead === 0) break;
        length += bytesRead;
      }
      if (length > maxBytes) return fileError(path, `UTF-8 で ${maxBytes} バイトまでです`);
      return { ok: true, value: buffer.toString("utf8", 0, length) };
    } finally {
      await handle.close();
    }
  } catch (error) {
    return fileError(path, isMissing(error) ? "ファイルがありません" : "ファイルを読めません");
  }
}

async function readJson(path: string): Promise<BookParseResult<unknown>> {
  const result = await readText(path);
  if (!result.ok) return result;
  try {
    return { ok: true, value: JSON.parse(result.value) };
  } catch {
    return fileError(path, "JSON として読めません");
  }
}

async function writeText(path: string, text: string): Promise<BookParseResult<string>> {
  // 同じフォルダーの一時ファイルへ書いてから置き換える。出力先がハードリンクでも入力の中身を書き換えず、書きかけも見えない。
  const temporary = join(dirname(path), `.${basename(path)}.${randomUUID()}.tmp`);
  try {
    await writeFile(temporary, text, { flag: "wx" });
    // 既存の出力があれば、その権限を引き継ぐ (無ければ既定のまま)。
    const existing = await stat(path).catch((error: unknown) => {
      if (isMissing(error)) return null;
      throw error;
    });
    if (existing) await chmod(temporary, existing.mode & 0o7777);
    await rename(temporary, path);
    return { ok: true, value: path };
  } catch {
    await unlink(temporary).catch(() => undefined);
    return fileError(path, "ファイルを書き出せません");
  }
}

export async function newBookFolder(
  folder: string,
  title: string,
): Promise<BookParseResult<string>> {
  const path = join(folder, "book.json");
  const { minTextLength, maxTitleLength } = BOOK_PACKAGE_LIMITS;
  const trimmedTitle = title.trim();
  if (trimmedTitle.length < minTextLength || trimmedTitle.length > maxTitleLength) {
    return fileError(`${path}.title`, `${minTextLength}〜${maxTitleLength} 文字で指定してください`);
  }
  try {
    await lstat(path);
    return fileError(path, "すでにあります");
  } catch (error) {
    if (!isMissing(error)) return fileError(path, "ファイルを確認できません");
  }
  try {
    await mkdir(join(folder, "chapters"), { recursive: true });
    const metadata = {
      format: BOOK_PACKAGE_FORMAT,
      version: BOOK_PACKAGE_VERSION,
      id: randomUUID(),
      title: trimmedTitle,
      chapters: [],
    };
    await writeFile(path, jsonText(metadata), { flag: "wx" });
    return { ok: true, value: path };
  } catch (error) {
    const exists =
      error instanceof Error &&
      "code" in error &&
      error.code === "EEXIST" &&
      "path" in error &&
      error.path === path;
    return fileError(path, exists ? "すでにあります" : "作業フォルダーを準備できません");
  }
}

export async function packBookFolder(
  folder: string,
  output = bookPackageOutputPath(folder),
): Promise<BookParseResult<{ path: string; book: BookPackage }>> {
  const bookPath = join(folder, "book.json");
  const chapterDir = join(folder, "chapters");
  const destination = await resolvedWritePath(output);
  if (
    relative(bookPath, output) === "" ||
    isInside(chapterDir, output) ||
    relative(await resolvedWritePath(bookPath), destination) === "" ||
    isInside(await resolvedWritePath(chapterDir), destination)
  ) {
    return fileError(output, "作業フォルダーの book.json と chapters には書き出せません");
  }
  const metadata = await readJson(bookPath);
  if (!metadata.ok) return metadata;
  if (
    typeof metadata.value !== "object" ||
    metadata.value === null ||
    Array.isArray(metadata.value)
  ) {
    return fileError(bookPath, "オブジェクトにしてください");
  }
  const book: Record<string, unknown> = { ...metadata.value };
  const order = Object.hasOwn(book, "chapters") ? book.chapters : undefined;
  const errors: string[] = [];
  const chapterFiles = new Map<number, string>();
  const listedFiles = new Set<string>();
  const unavailable = new Set<number>();
  const { minIdLength, maxIdLength } = BOOK_PACKAGE_LIMITS;
  if (Array.isArray(order)) {
    const chapters: unknown[] = [];
    for (const [index, rawId] of order.entries()) {
      const id = typeof rawId === "string" ? rawId.trim() : rawId;
      const field = `${bookPath}.chapters[${index}]`;
      chapters.push(null);
      if (index >= BOOK_PACKAGE_LIMITS.maxChapters) {
        // 上限を超えた章は読まない。章の数のエラーは parseBookPackage が出す。
        if (isBookEntryId(id)) listedFiles.add(`${id}.json`);
        unavailable.add(index);
        continue;
      }
      if (!isBookEntryId(id)) {
        errors.push(
          `${field}: 英小文字・数字・-・_ の ${minIdLength}〜${maxIdLength} 文字の章 ID を指定してください`,
        );
        unavailable.add(index);
        continue;
      }
      const name = `${id}.json`;
      const path = join(chapterDir, name);
      if (listedFiles.has(name)) {
        errors.push(`${field}: ${JSON.stringify(id)} が重複しています`);
        unavailable.add(index);
        continue;
      }
      listedFiles.add(name);
      chapterFiles.set(index, path);
      if (relative(await resolvedWritePath(path), destination) === "") {
        return fileError(output, "作業フォルダーの book.json と chapters には書き出せません");
      }
      const chapter = await readJson(path);
      if (!chapter.ok) {
        errors.push(...chapter.errors);
        unavailable.add(index);
        continue;
      }
      const parsed = parseBookChapter(chapter.value, path);
      const raw = chapter.value;
      const chapterId = parsed.ok
        ? parsed.value.id
        : typeof raw === "object" &&
            raw !== null &&
            Object.hasOwn(raw, "id") &&
            "id" in raw &&
            typeof raw.id === "string"
          ? raw.id.trim()
          : undefined;
      if (chapterId !== undefined && chapterId !== id) {
        errors.push(`${path}.id: ファイル名と同じ ${JSON.stringify(id)} を指定してください`);
      }
      chapters[index] = parsed.ok ? parsed.value : raw;
    }
    book.chapters = chapters;
  }

  try {
    const entries = await readdir(chapterDir, { withFileTypes: true });
    for (const name of entries
      .filter((entry) => !entry.isDirectory())
      .map((entry) => entry.name)
      .sort()) {
      if (name.endsWith(".json") && !listedFiles.has(name) && Array.isArray(order)) {
        errors.push(`${join(chapterDir, name)}: book.json の chapters にありません`);
      }
    }
  } catch (error) {
    if (!isMissing(error)) errors.push(`${chapterDir}: フォルダーを読めません`);
  }

  const sizeMessage = `UTF-8 で ${BOOK_PACKAGE_LIMITS.maxBytes} バイトまでです`;
  const parsed = parseBookPackage(book);
  if (!parsed.ok) {
    for (const error of parsed.errors) {
      if (error === `book: ${sizeMessage}`) {
        errors.push(`${output}: ${sizeMessage}`);
        continue;
      }
      if (error.startsWith("chapters:") && Array.isArray(order) && order.length === 0) {
        errors.push(
          `${bookPath}.chapters: 章の id を並べてください (例 ["ch01"])。章のファイルは chapters/<id>.json に置きます`,
        );
        continue;
      }
      const chapter = /^chapters\[(\d+)\]/.exec(error);
      if (chapter) {
        const index = Number(chapter[1]);
        if (unavailable.has(index)) continue;
        const path = chapterFiles.get(index);
        if (path) {
          errors.push(`${path}${error.slice(chapter[0].length)}`);
          continue;
        }
      }
      errors.push(`${bookPath}.${error}`);
    }
    return { ok: false, errors };
  }
  if (errors.length) return { ok: false, errors };

  // 整形した JSON が上限を超えるときは、check を通る詰めた JSON で書く。
  // 改行つきの詰めた JSON も超えるときは、改行なし (parseBookPackage が通す大きさ) で書く。
  let packed = jsonText(parsed.value);
  if (Buffer.byteLength(packed, "utf8") > BOOK_PACKAGE_LIMITS.maxBytes) {
    packed = `${JSON.stringify(parsed.value)}\n`;
    if (Buffer.byteLength(packed, "utf8") > BOOK_PACKAGE_LIMITS.maxBytes) {
      packed = JSON.stringify(parsed.value);
      if (Buffer.byteLength(packed, "utf8") > BOOK_PACKAGE_LIMITS.maxBytes) {
        return fileError(output, sizeMessage);
      }
    }
  }
  const written = await writeText(output, packed);
  if (!written.ok) return written;
  return { ok: true, value: { path: written.value, book: parsed.value } };
}

export async function checkBookFile(path: string): Promise<BookParseResult<BookPackage>> {
  const info = await stat(path).catch(() => null);
  if (info && info.size > BOOK_PACKAGE_LIMITS.maxBytes) {
    return fileError(path, `UTF-8 で ${BOOK_PACKAGE_LIMITS.maxBytes} バイトまでです`);
  }
  const text = await readTextUpTo(path, BOOK_PACKAGE_LIMITS.maxBytes);
  if (!text.ok) return text;
  const result = parseBookPackageText(text.value);
  if (result.ok) return result;
  return {
    ok: false,
    errors: result.errors.map((error) =>
      error.startsWith("book:") ? `${path}${error.slice("book".length)}` : `${path}.${error}`,
    ),
  };
}

export async function unpackBookFile(
  input: string,
  folder: string,
): Promise<BookParseResult<string>> {
  const result = await checkBookFile(input);
  if (!result.ok) return result;

  const bookPath = join(folder, "book.json");
  const chapterDir = join(folder, "chapters");
  const { chapters, ...book } = result.value;
  const omitNull = (_key: string, value: unknown) => (value === null ? undefined : value);

  // Reserve book.json before touching chapters, including when two commands run together.
  let metadata: Awaited<ReturnType<typeof open>>;
  try {
    await mkdir(folder, { recursive: true });
    metadata = await open(bookPath, "wx");
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "EEXIST") {
      return fileError(bookPath, "すでにあります");
    }
    return fileError(bookPath, "作業フォルダーを準備できません");
  }

  const written = [bookPath];
  let output = chapterDir;
  let complete = false;
  try {
    try {
      await mkdir(chapterDir, { recursive: true });
      const entries = await readdir(chapterDir, { withFileTypes: true });
      const existing = entries.find(
        (entry) => !entry.isDirectory() && entry.name.endsWith(".json"),
      );
      if (existing) {
        return fileError(join(chapterDir, existing.name), "章ファイルがすでにあります");
      }
      for (const chapter of chapters) {
        output = join(chapterDir, `${chapter.id}.json`);
        const file = await open(output, "wx");
        written.push(output);
        try {
          await file.writeFile(`${JSON.stringify(chapter, omitNull, 2)}\n`);
        } finally {
          await file.close();
        }
      }
      output = bookPath;
      const contents = { ...book, chapters: chapters.map((chapter) => chapter.id) };
      await metadata.writeFile(`${JSON.stringify(contents, omitNull, 2)}\n`);
    } finally {
      await metadata.close();
    }
    complete = true;
    return { ok: true, value: bookPath };
  } catch {
    return fileError(output, "ファイルを書き出せません");
  } finally {
    if (!complete) {
      // Remove only files created by this invocation, releasing book.json last.
      for (const path of written.reverse()) await unlink(path).catch(() => undefined);
    }
  }
}

export async function previewBookFile(
  path: string,
  output = bookPreviewOutputPath(path),
): Promise<BookParseResult<string>> {
  if (
    relative(path, output) === "" ||
    relative(await resolvedWritePath(path), await resolvedWritePath(output)) === ""
  ) {
    return fileError(output, "入力ファイルと同じ場所には書き出せません");
  }
  if (output.toLowerCase().endsWith(".json")) {
    return fileError(output, "確認用の Markdown は .json には書き出せません");
  }
  const result = await checkBookFile(path);
  if (!result.ok) return result;
  return writeText(output, renderBookPreview(result.value));
}
