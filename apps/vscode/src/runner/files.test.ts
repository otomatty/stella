import { lstat, mkdir, mkdtemp, readFile, stat, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  asCliPath,
  checkSubmitSizes,
  createNewFile,
  FileTooLargeError,
  hashFile,
  hashFiles,
  isFileInRoot,
  listFiles,
  matchPatterns,
  readFileInRoot,
  replaceFileInRoot,
  UnsafePathError,
  writeStateFile,
} from "./files.js";

async function makeTree(files: Record<string, string>): Promise<string> {
  const root = await mkdtemp(path.join(tmpdir(), "stella-files-"));
  for (const [rel, content] of Object.entries(files)) {
    const file = path.join(root, ...rel.split("/"));
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, content);
  }
  return root;
}

describe("listFiles", () => {
  it("node_modules・.git・.stella には入らない", async () => {
    const root = await makeTree({
      "src/a.js": "",
      ".prettierrc.json": "{}",
      "node_modules/x/index.js": "",
      ".git/HEAD": "",
      ".stella/task.json": "{}",
      "tests/a.test.js": "",
    });
    expect(await listFiles(root)).toEqual([".prettierrc.json", "src/a.js", "tests/a.test.js"]);
  });

  it("上限を超えたら止める", async () => {
    const root = await makeTree({ "a.js": "", "b.js": "", "c.js": "" });
    await expect(listFiles(root, 2)).rejects.toThrow("2 件");
  });
});

describe("matchPatterns", () => {
  const files = ["src/a.js", "src/lib/b.js", "src/c.css", "tests/a.test.js", ".prettierrc.json"];

  it("glob に当たったファイルと、当たらなかった glob を返す", () => {
    expect(matchPatterns(files, ["src/**/*.js", "README.md"])).toEqual({
      files: ["src/a.js", "src/lib/b.js"],
      unmatched: ["README.md"],
    });
  });

  it("ドットで始まるファイルにも当てる", () => {
    expect(matchPatterns(files, [".prettierrc.json"]).files).toEqual([".prettierrc.json"]);
  });
});

describe("hashFile", () => {
  it("改行コードが違っても同じハッシュになる", async () => {
    const root = await makeTree({ "lf.js": "a\nb\n", "crlf.js": "a\r\nb\r\n" });
    const lf = await hashFile(root, "lf.js");
    const crlf = await hashFile(root, "crlf.js");
    expect(lf.sha256).toBe(crlf.sha256);
    expect(lf.bytes).toBe(4);
    expect(crlf.bytes).toBe(6);
  });
});

describe("課題フォルダーの外を読まない", () => {
  it("シンボリックリンクは一覧に出さず、読もうとしても拒む", async () => {
    const outside = await makeTree({ "secret.txt": "secret" });
    const root = await makeTree({ "a.js": "" });
    await symlink(path.join(outside, "secret.txt"), path.join(root, "link.txt"));
    await symlink(outside, path.join(root, "linked-dir"));
    expect(await listFiles(root)).toEqual(["a.js"]);
    await expect(readFileInRoot(root, "link.txt")).rejects.toBeInstanceOf(UnsafePathError);
    await expect(hashFile(root, "link.txt")).rejects.toBeInstanceOf(UnsafePathError);
    await expect(readFileInRoot(root, "linked-dir/secret.txt")).rejects.toBeInstanceOf(
      UnsafePathError,
    );
    expect(await isFileInRoot(root, "link.txt")).toBe(false);
    expect(await isFileInRoot(root, "../secret.txt")).toBe(false);
    expect(await isFileInRoot(root, "a.js")).toBe(true);
  });
});

describe("上限より大きいファイルは読み込まない", () => {
  it("maxBytes を超えたら FileTooLargeError", async () => {
    const root = await makeTree({ "big.txt": "x".repeat(2048), "small.txt": "x" });
    await expect(readFileInRoot(root, "big.txt", 1024)).rejects.toBeInstanceOf(FileTooLargeError);
    await expect(hashFiles(root, ["small.txt", "big.txt"], 1024)).rejects.toThrow(
      "big.txt が大きすぎます",
    );
    expect((await hashFiles(root, ["small.txt"], 1024)).map((f) => f.path)).toEqual(["small.txt"]);
  });
});

describe("replaceFileInRoot", () => {
  it.each([
    ["短くなる", "const a = 1  ;\n", "const a = 1;\n"],
    ["長くなる", "const a=1;", "const a = 1;\n"],
  ])("内容が%sときもファイル全体を書き換える", async (_label, original, formatted) => {
    const root = await makeTree({ "a.js": original });
    expect(await replaceFileInRoot(root, "a.js", original, formatted, () => true)).toBe(true);
    expect(await readFile(path.join(root, "a.js"), "utf8")).toBe(formatted);
  });

  it("ディスクの内容が違えば書き換えない", async () => {
    const root = await makeTree({ "a.js": "const a = 2;\n" });
    expect(
      await replaceFileInRoot(root, "a.js", "const a = 1;\n", "const a = 1;", () => true),
    ).toBe(false);
    expect(await readFile(path.join(root, "a.js"), "utf8")).toBe("const a = 2;\n");
  });

  it("canWrite が false なら書き換えない", async () => {
    const root = await makeTree({ "a.js": "const a=1;" });
    expect(await replaceFileInRoot(root, "a.js", "const a=1;", "const a = 1;\n", () => false)).toBe(
      false,
    );
    expect(await readFile(path.join(root, "a.js"), "utf8")).toBe("const a=1;");
  });

  it("ファイルへのシンボリックリンクは拒む", async () => {
    const root = await makeTree({ "a.js": "const a=1;" });
    const target = path.join(root, "a.js");
    await symlink(target, path.join(root, "link.js"));
    await expect(
      replaceFileInRoot(root, "link.js", "const a=1;", "const a = 1;\n", () => true),
    ).rejects.toBeInstanceOf(UnsafePathError);
    expect(await readFile(target, "utf8")).toBe("const a=1;");
  });
});

describe("writeStateFile", () => {
  it(".stella が無ければ作って書く", async () => {
    const root = await makeTree({ "a.js": "" });
    await writeStateFile(root, "last-run.json", "{}\n");
    expect(await readFile(path.join(root, ".stella", "last-run.json"), "utf8")).toBe("{}\n");
  });

  it("置かれていたリンクはたどらず、リンクそのものを置き換える", async () => {
    const outside = await makeTree({ "victim.txt": "keep" });
    const root = await makeTree({ ".stella/task.json": "{}" });
    await symlink(path.join(outside, "victim.txt"), path.join(root, ".stella", "last-run.json"));
    await writeStateFile(root, "last-run.json", "{}\n");
    expect(await readFile(path.join(outside, "victim.txt"), "utf8")).toBe("keep");
    const written = path.join(root, ".stella", "last-run.json");
    expect((await lstat(written)).isFile()).toBe(true);
    expect(await readFile(written, "utf8")).toBe("{}\n");
  });

  it("keepExisting は、リンク (先が無くても) があれば何もしない", async () => {
    const outside = await makeTree({});
    const root = await makeTree({ ".stella/task.json": "{}" });
    const target = path.join(outside, "created-by-link.txt");
    await symlink(target, path.join(root, ".stella", ".gitignore"));
    await writeStateFile(root, ".gitignore", "x\n", { keepExisting: true });
    await expect(stat(target)).rejects.toThrow();
  });

  it("createNewFile は先の無いリンクと既存ファイルを拒み、無いパスだけ作る", async () => {
    const outside = await makeTree({});
    const root = await makeTree({ "keep.txt": "old" });
    const target = path.join(outside, "via-link.txt");
    const link = path.join(root, "link.txt");
    await symlink(target, link);
    await expect(createNewFile(link, "x")).rejects.toMatchObject({ code: "EEXIST" });
    await expect(stat(target)).rejects.toThrow();

    const created = path.join(root, "new.txt");
    await createNewFile(created, "body");
    expect(await readFile(created, "utf8")).toBe("body");

    await expect(createNewFile(path.join(root, "keep.txt"), "new")).rejects.toMatchObject({
      code: "EEXIST",
    });
    expect(await readFile(path.join(root, "keep.txt"), "utf8")).toBe("old");
  });

  it(".stella がリンクなら書かない", async () => {
    const outside = await makeTree({});
    const root = await makeTree({ "a.js": "" });
    await symlink(outside, path.join(root, ".stella"));
    await expect(writeStateFile(root, "last-run.json", "{}")).rejects.toBeInstanceOf(
      UnsafePathError,
    );
    await expect(stat(path.join(outside, "last-run.json"))).rejects.toThrow();
  });
});

describe("checkSubmitSizes", () => {
  it("1MB を超えるファイルを報告する", async () => {
    const root = await makeTree({ "big.txt": "x".repeat(1024 * 1024 + 1), "small.txt": "x" });
    const result = await checkSubmitSizes(root, ["big.txt", "small.txt"]);
    expect(result.problems).toEqual([{ path: "big.txt", reason: "too-large" }]);
    expect(result.tooMany).toBe(false);
  });
});

describe("asCliPath", () => {
  it("オプションと読まれないよう ./ を付ける", () => {
    expect(asCliPath("-rf.js")).toBe("./-rf.js");
  });
});
