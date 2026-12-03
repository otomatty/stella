import { describe, expect, it } from "vitest";
import type { TaskManifest } from "./manifest.js";
import {
  encodeProblemHashes,
  problemFingerprints,
  relativeImportSpecifiers,
  readRelativeImports,
  resolveRelativeImport,
} from "./problems.js";

const definition = {
  runner: "ts-test",
  problems: [
    { id: "q1", title: "問1" },
    { id: "q2", title: "問2" },
  ],
  checks: { lint: true, format: false },
} satisfies Pick<TaskManifest, "runner" | "problems" | "checks">;

const files = {
  "src/q1.ts": btoa("first starter"),
  "tests/q1.test.ts": btoa("first test"),
  "src/q2.ts": btoa("second starter"),
  "tests/q2.test.ts": btoa("second test"),
  "package.json": btoa("{}"),
  "src/shared/helpers.ts": btoa("shared helper"),
  "README.md": btoa("read me"),
  ".stella/task.json": btoa("{}"),
  "hints.md": btoa("hints"),
};

describe("問題の指紋", () => {
  it("書き方は条件を追加した問題の版 3 の指紋に入る", async () => {
    const dependencies = { ...files, "src/q2.ts": btoa('import "./q1";') };
    const before = await problemFingerprints(definition, dependencies);
    const [first, second] = definition.problems;
    const after = await problemFingerprints(
      {
        ...definition,
        problems: [
          {
            ...first,
            style: [{ kind: "lint", target: "prefer-const", description: "const を使います" }],
          },
          second,
        ],
      },
      dependencies,
    );
    expect(after.q1).not.toBe(before.q1);
    expect(after.q2).toBe(before.q2);
  });

  it("確認だけの問題の定義と問題文の変更は、その問題の指紋だけを変える", async () => {
    const first = { id: "q1", title: "問1", check: true as const, statement: "Git を入れる。" };
    const second = { id: "q2", title: "問2", check: true as const };
    const checkTask = {
      runner: "env-diagnose" as const,
      checks: definition.checks,
      problems: [first, second],
    };
    const files = {
      "tests/q1.checks.json": btoa('{"git":{}}'),
      "tests/q2.checks.json": btoa('{"npm":{}}'),
    };
    const before = await problemFingerprints(checkTask, files);
    const editedStatement = await problemFingerprints(
      { ...checkTask, problems: [{ ...first, statement: "Git の版を調べる。" }, second] },
      files,
    );
    const editedChecks = await problemFingerprints(checkTask, {
      ...files,
      "tests/q1.checks.json": btoa('{"git":{"min":"2.40.0"}}'),
    });
    for (const result of [editedStatement, editedChecks]) {
      expect(result.q1).not.toBe(before.q1);
      expect(result.q2).toBe(before.q2);
    }
  });

  it.each([
    [
      "ts-test",
      false,
      "src/q1.ts",
      "tests/q1.test.ts",
      "2716b8b80cc2ca5053fb88b3b62d9dd70f5d7e56cada214521b450f69c177070",
    ],
    [
      "ts-test",
      true,
      "src/q1/main.ts",
      "tests/q1.test.ts",
      "0e6ba0a91aacc40e6230e6f6d1a873d34d9addb129a6b5d44b33c87f31304d13",
    ],
    [
      "node-test",
      false,
      "src/q1.js",
      "tests/q1.test.js",
      "2e39936717edf041d5d0d41222239434f798a2899e21c764352e4c3668a4d445",
    ],
    [
      "node-test",
      true,
      "src/q1/main.js",
      "tests/q1.test.js",
      "a6ee0f23d0557c110f3590e2dd218e5b3f7a345436599277a150477f0d3b3d6d",
    ],
    [
      "dom-test",
      false,
      "src/q1.js",
      "tests/q1.test.js",
      "416e76e0633e2b13cd85a0cebb6ba576126e80c1652280c2f764af48909a648b",
    ],
    [
      "dom-test",
      true,
      "src/q1/main.js",
      "tests/q1.test.js",
      "ea6d90e4e69b29cfbb80227171cf49dcb8f7e0e7dda270913d7354eba179fbad",
    ],
    [
      "static-preview",
      false,
      "src/q1.html",
      "tests/q1.checks.json",
      "044022fb092db891e970bc8c0c8353e86c048774d47fc05ebefe192d48812aa4",
    ],
    [
      "static-preview",
      true,
      "src/q1/main.html",
      "tests/q1.checks.json",
      "11a8536804cb5ea14a3c1fc7d5b77f69d527c6796ccc11b897f95304eff7d1c2",
    ],
  ] as const)(
    "退役前の版 3 の指紋と一致する (%s, folder=%s)",
    async (runner, folder, source, test, hash) => {
      const manifest = {
        ...definition,
        runner,
        problems: [{ id: "q1", title: "Question 1", ...(folder ? { folder: true as const } : {}) }],
      };
      const hashes = await problemFingerprints(manifest, {
        [source]: btoa("starter\n"),
        [test]: btoa("test\n"),
        "package.json": btoa('{"devDependencies":{"eslint":"9.0.0","vitest":"5.0.0"}}'),
      });
      expect(encodeProblemHashes(hashes)).toBe(
        JSON.stringify({ version: 3, hashes: { q1: hash } }),
      );
    },
  );

  it("フォルダーの追加・変更・削除は、その問題と参照する問題の指紋を変える", async () => {
    const manifest = {
      ...definition,
      problems: [{ ...definition.problems[0], folder: true as const }, definition.problems[1]],
    };
    const { "src/q1.ts": _removed, ...empty } = files;
    const path = "src/q1/nested/source.ts";
    const emptyHashes = await problemFingerprints(manifest, empty);
    const added = { ...empty, [path]: btoa("export const value = 1;") };
    const addedHashes = await problemFingerprints(manifest, added);
    expect(addedHashes.q1).not.toBe(emptyHashes.q1);
    expect(addedHashes.q2).toBe(emptyHashes.q2);
    const changes = { ...added, "src/q2.ts": btoa('import "./q1/nested/source";') };
    const before = await problemFingerprints(manifest, changes);
    const after = await problemFingerprints(manifest, {
      ...changes,
      [path]: btoa("export const value = 2;"),
    });
    expect(after.q1).not.toBe(before.q1);
    expect(after.q2).not.toBe(before.q2);
  });

  const folderDefinition = {
    ...definition,
    problems: [{ ...definition.problems[0], folder: true as const }],
  };
  const folderTests = { "tests/q1.test.ts": files["tests/q1.test.ts"] };

  it.each(["ts", "tsx", "js", "jsx", "mjs", "cjs"])(
    "フォルダーの .%s は行コメントと空行を除いて比べる",
    async (extension) => {
      const path = `src/q1/nested/source.${extension}`;
      const fingerprint = (code: string) =>
        problemFingerprints(folderDefinition, { ...folderTests, [path]: btoa(code) });
      const original = await fingerprint("// Before\nexport const value = 1;\n");
      expect(await fingerprint("// After\r\n\r\nexport const value = 1;\r\n")).toEqual(original);
      expect(await fingerprint("// Before\nexport const value = 2;\n")).not.toEqual(original);
    },
  );

  it.each(["txt", "json", "md", "css"])("フォルダーの .%s は内容をそのまま比べる", async (ext) => {
    const path = `src/q1/note.${ext}`;
    const fingerprint = (text: string) =>
      problemFingerprints(folderDefinition, { ...folderTests, [path]: btoa(text) });
    expect(await fingerprint("// B\n")).not.toEqual(await fingerprint("// A\n"));
  });

  it("フォルダーの HTML は行全体のコメントを除いて比べる", async () => {
    const manifest = { ...folderDefinition, runner: "static-preview" as const };
    const fingerprint = (html: string) =>
      problemFingerprints(manifest, {
        "src/q1/index.html": btoa(html),
        "tests/q1.checks.json": btoa("[]"),
      });
    const original = await fingerprint("<!-- Before -->\n<h1>Title</h1>");
    expect(await fingerprint("<!-- After\n  detail -->\n<h1>Title</h1>")).toEqual(original);
    expect(await fingerprint("<!-- Before -->\n<h1>Heading</h1>")).not.toEqual(original);
  });

  it("after・problemSteps・課題文とファイル一覧の順序は指紋に影響しない", async () => {
    const original = await problemFingerprints(definition, files);
    const changedDefinition = {
      ...definition,
      problemSteps: true as const,
      problems: definition.problems.map((problem) => ({ ...problem, after: "video" })).reverse(),
    };
    const changed = Object.fromEntries(Object.entries(files).reverse());
    changed["README.md"] = btoa("new instructions");
    changed[".stella/task.json"] = btoa("new manifest");
    changed["hints.md"] = btoa("new hints");
    expect(await problemFingerprints(changedDefinition, changed)).toEqual(original);
    expect(original).toEqual({
      q1: "5de688037f758ee318eaf26714babb5ecdc7291ce461bb79a76b1ade270cac82",
      q2: "e0dfe45968bc9bd9b21cf95226eee03e5fe6233e9f00c9f98c369ea17c21f7e5",
    });
  });

  it.each(["src/q1.ts", "tests/q1.test.ts"])(
    "%s が変わると、その問題の指紋だけ変わる",
    async (path) => {
      const original = await problemFingerprints(definition, files);
      const changed = await problemFingerprints(definition, { ...files, [path]: btoa("changed") });
      expect(changed.q1).not.toBe(original.q1);
      expect(changed.q2).toBe(original.q2);
    },
  );

  it.each(["package.json", "src/shared/helpers.ts", "vitest.config.js", "tsconfig.json"])(
    "共通の %s が変わると全問の指紋が変わる",
    async (path) => {
      const original = await problemFingerprints(definition, { ...files, [path]: btoa("{}") });
      const changed = await problemFingerprints(definition, { ...files, [path]: btoa("changed") });
      expect(changed.q1).not.toBe(original.q1);
      expect(changed.q2).not.toBe(original.q2);
    },
  );

  it("lint・整形・型の道具の入れ替えでは全問の指紋が変わらない", async () => {
    const oldFiles = {
      ...files,
      "package.json": btoa(
        JSON.stringify({
          scripts: { lint: "eslint .", format: "prettier .", test: "vitest run" },
          dependencies: { eslint: "9.0.0", "@eslint/js": "9.0.0", globals: "16.0.0" },
          devDependencies: {
            "typescript-eslint": "8.0.0",
            prettier: "3.0.0",
            typescript: "6.0.3",
            vitest: "4.0.0",
          },
          engines: { node: ">=22", npm: ">=10" },
        }),
      ),
      "package-lock.json": btoa("old lockfile"),
      "eslint.config.js": btoa("old config"),
      "config/ESLINT.CONFIG.MJS": btoa("old config"),
      "config/eslint.config.cjs": btoa("old config"),
      ".prettierrc": btoa("old config"),
      "config/.PRETTIERRC.JSON": btoa("old config"),
      ".prettierignore": btoa("old ignore"),
    };
    const newFiles = {
      ...files,
      "package.json": btoa(
        JSON.stringify({
          engines: { npm: ">=10", node: ">=22" },
          devDependencies: {
            vitest: "4.0.0",
            oxlint: "1.0.0",
            "oxlint-tsgolint": "0.1.0",
            bun: "1.3.0",
            typescript: "7.0.2",
          },
          scripts: {
            test: "vitest run",
            lint: "oxlint",
            format: "bun fmt",
            typecheck: "tsc --noEmit",
          },
        }),
      ),
      "package-lock.json": btoa("new lockfile"),
      "config/.oxlintrc.json": btoa("new config"),
    };
    expect(await problemFingerprints(definition, newFiles)).toEqual(
      await problemFingerprints(definition, oldFiles),
    );
  });

  it("サブフォルダーの package.json でも Vitest の版は全問の指紋に含める", async () => {
    const path = "config/Package.json";
    const fingerprint = (vitest: string, typescript: string) =>
      problemFingerprints(definition, {
        ...files,
        [path]: btoa(JSON.stringify({ devDependencies: { vitest, typescript } })),
      });
    const original = await fingerprint("4.0.0", "6.0.3");
    expect(await fingerprint("4.0.0", "7.0.2")).toEqual(original);
    const changed = await fingerprint("4.0.1", "7.0.2");
    expect(changed.q1).not.toBe(original.q1);
    expect(changed.q2).not.toBe(original.q2);
  });

  it("BOM 付きの package.json も JSON として読み、同じ指紋になる", async () => {
    const manifest = '{"devDependencies":{"vitest":"4.0.0"}}';
    const original = await problemFingerprints(definition, {
      ...files,
      "package.json": btoa(manifest),
    });
    const withBom = await problemFingerprints(definition, {
      ...files,
      "package.json": Buffer.from(`\uFEFF${manifest}`, "utf8").toString("base64"),
    });
    expect(withBom).toEqual(original);
  });

  it("JSON として読めない package.json は元の値を指紋に含める", async () => {
    const original = await problemFingerprints(definition, {
      ...files,
      "package.json": btoa("{ invalid"),
    });
    const changed = await problemFingerprints(definition, {
      ...files,
      "package.json": btoa("{  invalid"),
    });
    expect(changed.q1).not.toBe(original.q1);
    expect(changed.q2).not.toBe(original.q2);
  });

  it.each(["src/q1.ts", "tests/q1.test.ts"])(
    "%s から依存する問題の雛形・テストも指紋に含める",
    async (source) => {
      const dependent = { ...files, [source]: btoa('import "../src/q2.js";') };
      const original = await problemFingerprints(definition, dependent);
      for (const path of ["src/q2.ts", "tests/q2.test.ts"]) {
        const changed = await problemFingerprints(definition, {
          ...dependent,
          [path]: btoa("changed"),
        });
        expect(changed.q1).not.toBe(original.q1);
      }
    },
  );

  it("間接依存をたどり、循環しても無関係な問題に影響しない", async () => {
    const expanded = {
      ...definition,
      problems: [...definition.problems, { id: "q3", title: "問3" }, { id: "q4", title: "問4" }],
    };
    const dependent = {
      ...files,
      "src/q1.ts": btoa('export { value } from "./q2";'),
      "tests/q2.test.ts": btoa('void import("../src/q3");'),
      "src/q3.ts": btoa('import "./q1";'),
      "tests/q3.test.ts": btoa("third test"),
      "src/q4.ts": btoa("fourth starter"),
      "tests/q4.test.ts": btoa("fourth test"),
    };
    const original = await problemFingerprints(expanded, dependent);
    const changed = await problemFingerprints(expanded, {
      ...dependent,
      "tests/q3.test.ts": btoa("changed"),
    });
    expect(changed.q1).not.toBe(original.q1);
    expect(changed.q2).not.toBe(original.q2);
    expect(changed.q4).toBe(original.q4);
  });

  it("共有ファイルを経由して問題の指紋を含める", async () => {
    const withBridge = {
      ...files,
      "src/q1.ts": btoa('import "./shared/bridge";'),
      "src/shared/bridge/index.tsx": btoa('export { value } from "../../q2";'),
    };
    const before = await problemFingerprints(definition, withBridge);
    const after = await problemFingerprints(definition, {
      ...withBridge,
      "tests/q2.test.ts": btoa("changed test"),
    });
    expect(after.q1).not.toBe(before.q1);
  });

  it("問題の題名と実行手順を指紋に含める", async () => {
    const original = await problemFingerprints(definition, files);
    const renamed = await problemFingerprints(
      {
        ...definition,
        problems: [{ id: "q1", title: "新しい題名" }, definition.problems[1]],
      },
      files,
    );
    expect(renamed.q1).not.toBe(original.q1);
    expect(renamed.q2).toBe(original.q2);

    const differentRunner = await problemFingerprints(
      { ...definition, runner: "http-mock" },
      files,
    );
    expect(differentRunner.q1).not.toBe(original.q1);
    const differentChecks = await problemFingerprints(
      { ...definition, checks: { lint: false, format: false } },
      files,
    );
    expect(differentChecks.q1).not.toBe(original.q1);
  });
});

describe("相対 import", () => {
  it("from の後ろのブロックコメントと行コメントを読み飛ばす", () => {
    expect(
      relativeImportSpecifiers(
        [
          'import { a } from /* "dummy" */ "./q2";',
          'export { b } from // "./dummy"',
          '  "../q3";',
          'import { c } from "./q4";',
        ].join("\n"),
      ),
    ).toEqual(["./q2", "../q3", "./q4"]);
  });

  it.each([
    'import { value }from "./q2";',
    'import { value }from"./q2";',
    'export * from"./q2";',
    'export*from"./q2";',
    'export * /* comment */from"./q2";',
    "import(`./q2`);",
    "require(`./q2`);",
    'import(/* comment */ "./q2", { with: { type: "json" } });',
  ])("相対 import の依存を確定できる (%s)", (code) => {
    expect(readRelativeImports(code)).toEqual({
      specifiers: ["./q2"],
      unresolvedDynamicImport: false,
    });
  });

  it.each([`import(\`./\${name}\`);`, "import(name);", "require(name);"])(
    "引数が固定の文字列でない呼び出しを区別する (%s)",
    (code) => {
      expect(readRelativeImports(`${code} import "./other";`)).toEqual({
        specifiers: ["./other"],
        unresolvedDynamicImport: true,
      });
    },
  );

  it("文字列で始まる式も依存は未確定とし、従来の抽出候補は控える", () => {
    expect(readRelativeImports('import("./q" + number);')).toEqual({
      specifiers: ["./q"],
      unresolvedDynamicImport: true,
    });
  });

  it("index.tsx に解決し、index.ts や明示のファイルを先に選ぶ", () => {
    const tsx = "src/bridge/index.tsx";
    const ts = "src/bridge/index.ts";
    const direct = "src/bridge.tsx";
    expect(resolveRelativeImport("src/q1.ts", "./bridge", new Set([tsx]))).toBe(tsx);
    expect(resolveRelativeImport("src/q1.ts", "./bridge", new Set([tsx, ts]))).toBe(ts);
    expect(resolveRelativeImport("src/q1.ts", "./bridge", new Set([tsx, ts, direct]))).toBe(direct);
  });

  it("JavaScript の問題は拡張子を省いた相対 import も解決する", () => {
    const files = new Set(["src/bridge.js", "src/bridge/index.js", "src/bridge.ts"]);
    expect(resolveRelativeImport("src/q1.js", "./bridge", files, true)).toBe("src/bridge.js");
    expect(resolveRelativeImport("src/q1.ts", "./bridge", files)).toBe("src/bridge.ts");
    files.delete("src/bridge.js");
    files.delete("src/bridge.ts");
    expect(resolveRelativeImport("src/q1.js", "./bridge", files, true)).toBe("src/bridge/index.js");
  });

  it("雛形の行コメントと空行だけでは指紋が変わらず、雛形のコードとテストのコメントでは変わる", async () => {
    const original = await problemFingerprints(definition, files);
    const commented = {
      ...files,
      "src/q1.ts": btoa("// keep\n\nfirst starter\n"),
      "src/q2.ts": btoa("second starter\r\n\r\n// note"),
    };
    expect(await problemFingerprints(definition, commented)).toEqual(original);
    expect(
      await problemFingerprints(definition, {
        ...files,
        "src/q1.ts": btoa("first starter changed"),
      }),
    ).not.toEqual(original);
    expect(
      await problemFingerprints(definition, {
        ...files,
        "tests/q1.test.ts": btoa("// c\nfirst test"),
      }),
    ).not.toEqual(original);
  });

  it("雛形のコメント行に書いた import では指紋が変わらない", async () => {
    const original = await problemFingerprints(definition, files);
    expect(
      await problemFingerprints(definition, {
        ...files,
        "src/q1.ts": btoa('// import "./q2";\nfirst starter'),
      }),
    ).toEqual(original);
  });
});
