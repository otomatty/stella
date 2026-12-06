import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  bookPackageOutputPath,
  bookPreviewOutputPath,
  checkBookFile,
  findStellaRepository,
  newBookFolder,
  packBookFolder,
  previewBookFile,
  repositoryWriteError,
  unpackBookFile,
} from "./book-package-files";
import {
  type BookPackage,
  bookPackageWarnings,
  summarizeBookPackage,
} from "../src/books/book-package";

const usage = `使い方
  book new <フォルダー> --title <書名>
  book pack <フォルダー> [--out <ファイル>]
  book check <ファイル>
  book preview <ファイル> [--out <ファイル>]
  book unpack <ファイル> <フォルダー>`;
const repo = await findStellaRepository(dirname(fileURLToPath(import.meta.url)));

function showSummary(book: BookPackage) {
  const summary = summarizeBookPackage(book);
  console.log(`${summary.chapterCount} 章・${summary.questionCount} 問`);
  for (const chapter of summary.chapters) {
    console.log(
      `  ${chapter.id} ${chapter.title} — ${chapter.questionCount} 問・要約 ${chapter.summaryLength} 文字`,
    );
  }
  for (const warning of bookPackageWarnings(book)) console.log(`警告 ${warning}`);
}

function showErrors(errors: string[]): number {
  for (const error of errors) console.error(error.replace(/[\r\n]+/g, " "));
  return 1;
}

async function main(args: string[]): Promise<number> {
  const [command, target, flag, value, ...rest] = args;
  const hasOption = args.length === 4 && !!value;
  const noOption = args.length === 2;
  if (!target || target.startsWith("--") || rest.length > 0) {
    console.error(usage);
    return 1;
  }
  const cwd = process.env.INIT_CWD ?? process.cwd();
  const path = resolve(cwd, target);
  if (command === "new" && hasOption && flag === "--title") {
    const error = await repositoryWriteError(repo, path);
    if (error) return showErrors([error]);
    const result = await newBookFolder(path, value);
    if (!result.ok) return showErrors(result.errors);
    console.log(result.value);
    return 0;
  }
  if (command === "check" && noOption) {
    const result = await checkBookFile(path);
    if (!result.ok) return showErrors(result.errors);
    showSummary(result.value);
    return 0;
  }
  if (command === "unpack" && args.length === 3 && flag && !flag.startsWith("--")) {
    const folder = resolve(cwd, flag);
    const error =
      (await repositoryWriteError(repo, folder)) ??
      (await repositoryWriteError(repo, join(folder, "chapters")));
    if (error) return showErrors([error]);
    const result = await unpackBookFile(path, folder);
    if (!result.ok) return showErrors(result.errors);
    console.log(result.value);
    return 0;
  }
  if (
    (command === "pack" || command === "preview") &&
    (noOption || (hasOption && flag === "--out" && !value.startsWith("--")))
  ) {
    const output = noOption
      ? command === "pack"
        ? bookPackageOutputPath(path)
        : bookPreviewOutputPath(path)
      : resolve(cwd, value);
    const error = await repositoryWriteError(repo, output);
    if (error) return showErrors([error]);
    if (command === "pack") {
      const result = await packBookFolder(path, output);
      if (!result.ok) return showErrors(result.errors);
      console.log(result.value.path);
      showSummary(result.value.book);
    } else {
      const result = await previewBookFile(path, output);
      if (!result.ok) return showErrors(result.errors);
      console.log(result.value);
    }
    return 0;
  }
  console.error(usage);
  return 1;
}

process.exitCode = await main(process.argv.slice(2));
