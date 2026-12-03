import { describe, expect, it } from "vitest";
import {
  isSafeRelativePattern,
  parseTaskManifest,
  readProblemChecks,
  readProblemStaticChecks,
} from "./manifest.js";

function base(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    schemaVersion: 1,
    id: "javascript-data-basics/u03-filter/q01",
    title: "整数から k 以上を選ぶ",
    kind: "basic",
    runner: "node-test",
    submit: { files: ["src/filter.js"] },
    ...overrides,
  };
}

describe("parseTaskManifest", () => {
  it("最小の定義に既定値を埋める", () => {
    const result = parseTaskManifest(base());
    expect(result).toEqual({
      ok: true,
      manifest: {
        schemaVersion: 1,
        id: "javascript-data-basics/u03-filter/q01",
        title: "整数から k 以上を選ぶ",
        kind: "basic",
        runner: "node-test",
        submit: { files: ["src/filter.js"] },
        protected: [],
        checks: { lint: false, format: false },
      },
    });
    if (result.ok) expect(result.manifest).not.toHaveProperty("toolchain");
  });

  it.each([{ lint: true }, { format: true }])("toolchain の 2 を読む (checks: %j)", (checks) => {
    expect(parseTaskManifest(base({ toolchain: 2, checks }))).toMatchObject({
      ok: true,
      manifest: { toolchain: 2 },
    });
  });

  it.each([0, 1, 3, 2.5, "2", null, true])("toolchain の値 %j を受け付けない", (toolchain) => {
    expect(parseTaskManifest(base({ toolchain, checks: { lint: true } }))).toEqual({
      ok: false,
      errors: ["toolchain は数値の 2 で書いてください"],
    });
  });

  it.each([
    { checks: { lint: false, format: false } },
    { runner: "env-diagnose", checks: { lint: true, format: true } },
  ])("toolchain を使えない課題を受け付けない (%j)", (overrides) => {
    expect(parseTaskManifest(base({ toolchain: 2, ...overrides }))).toEqual({
      ok: false,
      errors: [
        "toolchain は Node.js を使い、checks.lint または checks.format が true の課題だけに書けます",
      ],
    });
  });

  it("protected・checks・environment を読む", () => {
    const result = parseTaskManifest(
      base({
        protected: ["tests/**", "vitest.config.js"],
        checks: { lint: true, format: true },
        environment: { id: "web-training-01", node: { min: "22.12.0", maxMajor: 24 } },
      }),
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.manifest.protected).toEqual(["tests/**", "vitest.config.js"]);
    expect(result.manifest.checks).toEqual({ lint: true, format: true });
    expect(result.manifest.environment?.node).toEqual({ min: "22.12.0", maxMajor: 24 });
  });

  it("オブジェクトでなければ落とす", () => {
    expect(parseTaskManifest(null)).toEqual({
      ok: false,
      errors: ["task.json はオブジェクトで書いてください"],
    });
  });

  it("未知の runner と kind をまとめて報告する", () => {
    const result = parseTaskManifest(base({ runner: "bash", kind: "quiz" }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toHaveLength(2);
    expect(result.errors.join("\n")).toMatch(/runner/);
    expect(result.errors.join("\n")).toMatch(/kind/);
  });

  it("id はステージ・単元・課題の形に限る", () => {
    for (const id of ["q01", "Course/Unit/Task", "a//b", "../x/y"]) {
      expect(parseTaskManifest(base({ id })).ok).toBe(false);
    }
  });

  it("課題フォルダーの外を指すパスを受け付けない", () => {
    for (const pattern of [
      "../secret.txt",
      "/etc/passwd",
      "C:/Users/a.txt",
      "src\\a.js",
      "!src/a.js",
    ]) {
      const result = parseTaskManifest(base({ submit: { files: [pattern] } }));
      expect(result.ok, pattern).toBe(false);
    }
  });

  it("提出ファイルが無い課題は env-diagnose だけに許す", () => {
    expect(parseTaskManifest(base({ submit: { files: [] } })).ok).toBe(false);
    expect(parseTaskManifest(base({ runner: "env-diagnose", submit: { files: [] } })).ok).toBe(
      true,
    );
  });

  it("static-preview には検査が要る", () => {
    expect(parseTaskManifest(base({ runner: "static-preview" })).ok).toBe(false);
    const ok = parseTaskManifest(
      base({
        runner: "static-preview",
        submit: { files: ["index.html"] },
        static: {
          checks: [
            { type: "html-document", path: "index.html" },
            { type: "element-text", path: "index.html", tag: "h1", text: "今日の学習予定" },
            { type: "element-count", path: "index.html", tag: "a", min: 1 },
            { type: "links-resolve", path: "index.html" },
            { type: "stylesheet-linked", path: "index.html", href: "style.css" },
            { type: "file-exists", path: "about.html", name: "別ページがある" },
          ],
        },
      }),
    );
    expect(ok.ok).toBe(true);
  });

  it("静的検査の書き間違いを指摘する", () => {
    const result = parseTaskManifest(
      base({
        runner: "static-preview",
        static: {
          checks: [
            { type: "element-text", path: "index.html", tag: "H1", text: "" },
            { type: "element-count", path: "*.html", tag: "a" },
            { type: "screenshot", path: "index.html" },
          ],
        },
      }),
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toEqual([
      'static.checks[0].tag は小文字のタグ名で書いてください (例 "h1")',
      "static.checks[0].text は空でない文字列で書いてください",
      "static.checks[1].path は課題フォルダーからの相対パスで書いてください (glob は使えません)",
      "static.checks[1] には min か max のどちらかが要ります",
      "static.checks[2].type は file-exists / file-absent / file-contains / html-document / element-text / element-count / links-resolve / stylesheet-linked のどれかにしてください",
    ]);
  });

  it("環境の要件の書き間違いを指摘する", () => {
    const result = parseTaskManifest(
      base({ environment: { node: { min: "latest" }, python: {} } }),
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toEqual([
      "environment.python は使えません (使えるのは node / npm / git)",
      'environment.node.min は "22.12.0" のようなバージョン番号で書いてください',
    ]);
  });
});

describe("parseTaskManifest (CI と公開の課題)", () => {
  const ci = (overrides: Record<string, unknown> = {}) =>
    base({
      runner: "ci-deploy",
      submit: { files: [".github/workflows/deploy.yml", "site/**"] },
      protected: ["tests/**"],
      ci: { workflow: ".github/workflows/deploy.yml" },
      ...overrides,
    });

  it("確かめるワークフローを読む", () => {
    const result = parseTaskManifest(ci());
    expect(result.ok && result.manifest.ci).toEqual({ workflow: ".github/workflows/deploy.yml" });
  });

  it("ci-deploy の課題にはワークフローの指定が要る", () => {
    const result = parseTaskManifest(ci({ ci: undefined }));
    expect(result.ok ? [] : result.errors).toEqual([
      "runner が ci-deploy の課題には ci.workflow (確かめる GitHub Actions のワークフロー) が要ります",
    ]);
  });

  it("ほかの runner には書けない", () => {
    const result = parseTaskManifest(base({ ci: { workflow: ".github/workflows/deploy.yml" } }));
    expect(result.ok ? [] : result.errors).toEqual([
      "ci は runner が ci-deploy の課題だけに書けます",
    ]);
  });

  it(".github/workflows/ の下の YAML だけを受け付ける", () => {
    for (const workflow of [
      "deploy.yml",
      ".github/workflows/../deploy.yml",
      ".github/workflows/sub/deploy.yml",
      ".github/workflows/deploy.json",
      "/.github/workflows/deploy.yml",
      ".github/workflows/.yml",
      ".github\\workflows\\deploy.yml",
      42,
    ]) {
      const result = parseTaskManifest(ci({ ci: { workflow } }));
      expect(result.ok, String(workflow)).toBe(false);
    }
    expect(
      parseTaskManifest(
        ci({
          ci: { workflow: ".github/workflows/ci.yaml" },
          submit: { files: [".github/workflows/*.yaml"] },
        }),
      ).ok,
    ).toBe(true);
  });

  it("ワークフローは提出か配布のファイルにする (中身を誰かが確かめる)", () => {
    const result = parseTaskManifest(ci({ submit: { files: ["site/**"] }, protected: [] }));
    expect(result.ok ? [] : result.errors).toEqual([
      "ci.workflow は submit.files か protected に当たるパスにしてください",
    ]);
    expect(
      parseTaskManifest(ci({ submit: { files: ["site/**"] }, protected: [".github/**"] })).ok,
    ).toBe(true);
  });
});

const typescript = (overrides: Record<string, unknown> = {}) =>
  base({
    id: "typescript-basics/u02/t01",
    title: "合計を求める",
    runner: "ts-test",
    submit: { files: ["src/**/*.ts"] },
    protected: [
      "tsconfig.json",
      "package-lock.json",
      "package.json",
      "eslint.config.js",
      "vitest.config.js",
      "tests/**",
    ],
    checks: { lint: true },
    ...overrides,
  });

describe("parseTaskManifest (TypeScript の提出範囲)", () => {
  it("ts-test の定義を通す", () => {
    expect(parseTaskManifest(typescript()).ok).toBe(true);
  });

  it("整形を指定しても lint を省けない", () => {
    const result = parseTaskManifest(typescript({ checks: { lint: false, format: true } }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toContain(
      "runner が ts-test の課題では checks.lint を true にしてください (any や @ts-ignore による型の逃げを ESLint で止めるため)",
    );
  });

  it("protected に tsconfig.json が要る", () => {
    const result = parseTaskManifest(
      typescript({
        protected: [
          "package-lock.json",
          "package.json",
          "eslint.config.js",
          "vitest.config.js",
          "tests/**",
        ],
      }),
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toContain(
      "runner が ts-test の課題では protected に tsconfig.json を入れてください",
    );
  });

  it("submit.files に package-lock.json を入れられない", () => {
    const result = parseTaskManifest(
      typescript({ submit: { files: ["src/**/*.ts", "package-lock.json"] } }),
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toContain(
      "package-lock.json は配布したファイルなので submit.files に入れられません",
    );
  });

  it("protected に tests/** という文字列が要る", () => {
    const message =
      "runner が ts-test の課題では protected に tests/** を入れてください (配布したテストの改変を提出で照合するため)";
    for (const testsPattern of [undefined, "tests/AnswersTests.ts", "tests/*.ts"] as const) {
      const result = parseTaskManifest(
        typescript({
          protected: [
            "tsconfig.json",
            "package-lock.json",
            "package.json",
            "eslint.config.js",
            "vitest.config.js",
            ...(testsPattern === undefined ? [] : [testsPattern]),
          ],
        }),
      );
      expect(result.ok, String(testsPattern)).toBe(false);
      if (result.ok) return;
      expect(result.errors, String(testsPattern)).toContain(message);
    }
    expect(parseTaskManifest(typescript()).ok).toBe(true);
  });

  it("submit.files は src/ の下のパターンだけ", () => {
    const message =
      "runner が ts-test の課題では submit.files を src/ の下のパターンにしてください (tsconfig.json が型を確かめるのは src/ と tests/ のため)";
    for (const pattern of [
      "**/ConsoleOutput.ts",
      "**/*.ts",
      "tests/ConsoleOutput.ts",
      "Answers.ts",
    ]) {
      const result = parseTaskManifest(typescript({ submit: { files: [pattern] } }));
      expect(result.ok, pattern).toBe(false);
      if (result.ok) return;
      expect(result.errors, pattern).toContain(message);
    }
    expect(parseTaskManifest(typescript({ submit: { files: ["src/**/*.ts"] } })).ok).toBe(true);
  });

  it("submit.files に src/**/*.ts という文字列が要る", () => {
    const message =
      "runner が ts-test の課題では submit.files に src/**/*.ts を入れてください (型を確かめる src/ の .ts をすべて提出するため)";
    const result = parseTaskManifest(typescript({ submit: { files: ["src/Answers.ts"] } }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toContain(message);
    expect(parseTaskManifest(typescript({ submit: { files: ["src/**/*.ts"] } })).ok).toBe(true);
  });
});

describe("parseTaskManifest (TypeScript の課題)", () => {
  it("ts-test の定義を通す", () => {
    expect(parseTaskManifest(typescript()).ok).toBe(true);
  });

  it("toolchain 2 の ts-test は .oxlintrc.json を保護する", () => {
    expect(parseTaskManifest(typescript({ toolchain: 2 }))).toEqual({
      ok: false,
      errors: ["runner が ts-test の課題では protected に .oxlintrc.json を入れてください"],
    });
    expect(
      parseTaskManifest(
        typescript({
          toolchain: 2,
          protected: [
            "package.json",
            "package-lock.json",
            "tsconfig.json",
            ".oxlintrc.json",
            "vitest.config.js",
            "tests/**",
          ],
        }),
      ).ok,
    ).toBe(true);
  });

  it("checks.lint は true にする", () => {
    const result = parseTaskManifest(typescript({ checks: { lint: false } }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toContain(
      "runner が ts-test の課題では checks.lint を true にしてください (any や @ts-ignore による型の逃げを ESLint で止めるため)",
    );
  });

  it("protected に tsconfig.json が要る", () => {
    const result = parseTaskManifest(
      typescript({
        protected: [
          "package.json",
          "package-lock.json",
          "eslint.config.js",
          "vitest.config.js",
          "tests/**",
        ],
      }),
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toContain(
      "runner が ts-test の課題では protected に tsconfig.json を入れてください",
    );
  });

  it("protected に tests/** という文字列が要る", () => {
    const message =
      "runner が ts-test の課題では protected に tests/** を入れてください (配布したテストの改変を提出で照合するため)";
    const result = parseTaskManifest(
      typescript({
        protected: [
          "package.json",
          "package-lock.json",
          "tsconfig.json",
          "eslint.config.js",
          "vitest.config.js",
        ],
      }),
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toContain(message);
  });

  it("submit.files は src/ の下のパターンだけ", () => {
    const message =
      "runner が ts-test の課題では submit.files を src/ の下のパターンにしてください (tsconfig.json が型を確かめるのは src/ と tests/ のため)";
    const result = parseTaskManifest(typescript({ submit: { files: ["index.ts"] } }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toContain(message);
  });

  it("submit.files に src/**/*.ts という文字列が要る", () => {
    const message =
      "runner が ts-test の課題では submit.files に src/**/*.ts を入れてください (型を確かめる src/ の .ts をすべて提出するため)";
    const result = parseTaskManifest(typescript({ submit: { files: ["src/greet.ts"] } }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toContain(message);
    expect(parseTaskManifest(typescript({ submit: { files: ["src/**/*.ts"] } })).ok).toBe(true);
  });
});

describe("parseTaskManifest (問題)", () => {
  const problems = [
    { id: "q01-add-tax", title: "税込価格を返す" },
    { id: "q02-split-bill", title: "割り勘" },
  ];

  it("Vitest・TypeScript・HTML の課題は問題を読む", () => {
    const node = parseTaskManifest(base({ problems }));
    expect(node.ok).toBe(true);
    if (!node.ok) return;
    expect(node.manifest.problems).toEqual(problems);
    const typescript = parseTaskManifest(
      base({
        runner: "ts-test",
        submit: { files: ["src/**/*.ts"] },
        protected: [
          "package.json",
          "package-lock.json",
          "tsconfig.json",
          "eslint.config.js",
          "vitest.config.js",
          "tests/**",
        ],
        checks: { lint: true },
        problems,
      }),
    );
    expect(typescript.ok).toBe(true);
    const html = parseTaskManifest(base({ runner: "static-preview", problems }));
    expect(html.ok).toBe(true);
    if (html.ok) expect(html.manifest.problems).toEqual(problems);
  });

  it("問題の無い課題にはキーを足さない", () => {
    const result = parseTaskManifest(base());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.manifest).not.toHaveProperty("problems");
  });

  it(".. と空白と -p: を含む ID は落とす", () => {
    for (const id of ["..", "a b", "-p:b", "a/b", "A", ""]) {
      const result = parseTaskManifest(base({ problems: [{ id, title: "題" }] }));
      expect(result.ok, id).toBe(false);
    }
  });

  it("空・重複・題の無い問題と、書けない runner を落とす", () => {
    expect(parseTaskManifest(base({ problems: [] })).ok).toBe(false);
    expect(
      parseTaskManifest(
        base({
          problems: [
            { id: "a", title: "一つ" },
            { id: "a", title: "二つ" },
          ],
        }),
      ).ok,
    ).toBe(false);
    expect(parseTaskManifest(base({ problems: [{ id: "a", title: "  " }] })).ok).toBe(false);
    for (const runner of ["env-diagnose", "git-record", "ci-deploy"]) {
      const result = parseTaskManifest(base({ runner, problems: [{ id: "a", title: "題" }] }));
      expect(result.ok, runner).toBe(false);
      if (result.ok) return;
      expect(result.errors.join("\n")).toContain("problems[0].check に true を指定してください");
    }
  });
});

describe("isSafeRelativePattern", () => {
  it("相対の glob を通す", () => {
    for (const pattern of [
      "src/**/*.js",
      "index.html",
      "tests/*.test.{js,ts}",
      ".prettierrc.json",
    ]) {
      expect(isSafeRelativePattern(pattern), pattern).toBe(true);
    }
  });

  it("空・末尾の / を落とす", () => {
    expect(isSafeRelativePattern("")).toBe(false);
    expect(isSafeRelativePattern("src/")).toBe(false);
  });
});

describe("ファイルと Git の検査の定義", () => {
  it("新しい検査を読み、Git と static の定義を残す", () => {
    const git = {
      checks: [
        { type: "learning-folder-root" },
        { type: "local-identity" },
        { type: "committed", paths: ["notes.txt"] },
        { type: "commit-count", min: 2 },
        { type: "ignored", path: "node_modules/probe" },
      ],
    };
    const checks = [
      { type: "file-contains", path: "notes.txt", text: "学習", match: "exact" },
      { type: "file-absent", path: "old.txt" },
    ];
    expect(
      parseTaskManifest(base({ runner: "git-record", git, static: { checks } })),
    ).toMatchObject({ ok: true, manifest: { git, static: { checks } } });
  });
  it.each([
    undefined,
    { checks: [] },
    { checks: null },
    { checks: [null] },
    { checks: [{ type: "unknown" }] },
  ])("Git の検査が無い・不正なら拒む: %j", (git) => {
    expect(parseTaskManifest(base({ runner: "git-record", git })).ok).toBe(false);
  });
  it.each([0, -1, 1.5, "1", null])("min が 1 以上の整数でないと拒む: %j", (min) => {
    expect(
      parseTaskManifest(
        base({ runner: "git-record", git: { checks: [{ type: "commit-count", min }] } }),
      ).ok,
    ).toBe(false);
  });
  it.each(["../outside", "/absolute", "C:/file", "a/../../b", "a\\b", "*.txt"])(
    "どの検査も安全でないパスを拒む: %s",
    (path) => {
      for (const check of [
        { type: "file-contains", path, text: "x" },
        { type: "file-absent", path },
      ]) {
        expect(
          parseTaskManifest(base({ runner: "static-preview", static: { checks: [check] } })).ok,
        ).toBe(false);
      }
      for (const check of [
        { type: "committed", paths: [path] },
        { type: "ignored", path },
      ]) {
        expect(parseTaskManifest(base({ runner: "git-record", git: { checks: [check] } })).ok).toBe(
          false,
        );
      }
    },
  );
  it("空のテキストを指定できる", () => {
    expect(
      parseTaskManifest(
        base({
          runner: "static-preview",
          static: {
            checks: [{ type: "file-contains", path: "empty.txt", text: "", match: "exact" }],
          },
        }),
      ).ok,
    ).toBe(true);
  });
  it.each([{ text: 1 }, { text: "x", match: "regex" }])(
    "file-contains の文字と比較方法を検証する: %j",
    (fields) => {
      expect(
        parseTaskManifest(
          base({
            runner: "static-preview",
            static: { checks: [{ type: "file-contains", path: "a.txt", ...fields }] },
          }),
        ).ok,
      ).toBe(false);
    },
  );
});

describe("問題別の HTML の確認", () => {
  const files = { source: "src/q1.html", test: "tests/q1.checks.json" };

  it("static-preview で問題別の確認だけを定義できる", () => {
    expect(
      parseTaskManifest(
        base({
          runner: "static-preview",
          submit: { files: ["src/*.html"] },
          protected: ["tests/**"],
          problems: [{ id: "q1", title: "見出し" }],
        }),
      ).ok,
    ).toBe(true);
  });

  it("その問題の HTML を対象にした StaticCheck の配列を読む", () => {
    const checks = [{ type: "element-text", path: files.source, tag: "h1", text: "見出し" }];
    expect(readProblemStaticChecks(JSON.stringify(checks), files)).toEqual(checks);
    expect(readProblemStaticChecks(`\uFEFF${JSON.stringify(checks)}`, files)).toEqual(checks);
    expect(() => readProblemStaticChecks("{", files)).toThrow("JSON として読めません");
    expect(() => readProblemStaticChecks("[]", files)).toThrow("1 件以上");
    expect(() =>
      readProblemStaticChecks(JSON.stringify([{ ...checks[0], path: "src/q2.html" }]), files),
    ).toThrow('tests/q1.checks.json[0].path は "src/q1.html"');
    expect(() =>
      readProblemStaticChecks(JSON.stringify([{ ...checks[0], tag: "H1" }]), files),
    ).toThrow("小文字のタグ名");
  });
});

describe("確認だけの問題", () => {
  const problem = { id: "git", title: "Git を確認", check: true, statement: "**Git** を入れる。" };
  const task = base({
    runner: "env-diagnose",
    submit: { files: [] },
    protected: ["tests/*.checks.json"],
    problems: [problem],
  });

  it("提出ファイルを持たない確認の定義を読む", () => {
    expect(parseTaskManifest(task)).toMatchObject({ ok: true, manifest: { problems: [problem] } });
  });

  it("folder との併用、長すぎる本文、未保護の確認を落とす", () => {
    for (const invalid of [
      { ...task, problems: [{ ...problem, folder: true }] },
      { ...task, problems: [{ ...problem, statement: "a".repeat(8_001) }] },
      { ...task, protected: [] },
      { ...task, submit: { files: ["src/git.js"] } },
      base({ problems: [{ id: "git", title: "Git", statement: "ファイルに書く。" }] }),
    ])
      expect(parseTaskManifest(invalid).ok).toBe(false);
  });

  it("runner に対応する確認だけを受け付ける", () => {
    const file = "tests/git.checks.json";
    expect(
      readProblemChecks("git-record", '[{"type":"commit-count","min":1}]', file),
    ).toMatchObject({
      runner: "git-record",
      checks: [{ type: "commit-count", min: 1 }],
    });
    expect(() =>
      readProblemChecks("git-record", '[{"type":"ignored","path":"../outside"}]', file),
    ).toThrow();
    expect(() => readProblemChecks("env-diagnose", '{"git":{"min":true}}', file)).toThrow();
    expect(() => readProblemChecks("ci-deploy", '{"workflow":"deploy.yml"}', file)).toThrow();
  });
});
