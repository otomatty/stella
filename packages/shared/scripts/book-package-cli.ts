import { resolve } from "node:path";
import {
  bookPackageOutputPath,
  bookPreviewOutputPath,
  checkBookFile,
  newBookFolder,
  packBookFolder,
  previewBookFile,
  repositoryWriteError,
} from "./book-package-files";
import {
  type BookPackage,
  bookPackageWarnings,
  summarizeBookPackage,
} from "../src/books/book-package";

const usage = `使い方
  bun run book new <フォルダー> --title <書名>
  bun run book pack <フォルダー> [--out <ファイル>]
  bun run book check <ファイル>
  bun run book preview <ファイル> [--out <ファイル>]`;
const repo = resolve(import.meta.dirname, "../../..");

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
