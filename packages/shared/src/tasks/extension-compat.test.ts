import { describe, expect, it } from "vitest";
import {
  EXTENSION_VERSION_PARAM,
  extensionSatisfies,
  extensionUpgradeMessage,
  requiredExtensionVersion,
  requiredExtensionVersionForFiles,
} from "./extension-compat.js";
import type { TaskManifest } from "./manifest.js";
import { RUNNER_IDS } from "./runners.js";

function manifest(overrides: Partial<TaskManifest> = {}): TaskManifest {
  return {
    schemaVersion: 1,
    id: "typescript-basics/u01-types/q01",
    title: "型を付ける",
    kind: "basic",
    runner: "ts-test",
    submit: { files: ["src/main.ts"] },
    protected: [],
    checks: { lint: false, format: false },
    ...overrides,
  };
}

describe("requiredExtensionVersion", () => {
  it.each([
    manifest({ runner: "git-record", problems: [{ id: "q01", title: "確認する", check: true }] }),
    manifest({ problems: [{ id: "q01", title: "作る", folder: true, statement: "問題文" }] }),
  ])("確認だけの問題と問題文は 0.19.0 以上が要る", (task) => {
    expect(requiredExtensionVersion(task)).toBe("0.19.0");
    expect(requiredExtensionVersionForFiles(task, [".stella/task.json"])).toBe("0.19.0");
    expect(extensionSatisfies("0.18.0", "0.19.0")).toBe(false);
  });

  it("toolchain 2 は拡張 0.14.0 以上が要る", () => {
    const task = manifest({
      toolchain: 2,
      checks: { lint: true, format: true },
      problems: [{ id: "q01", title: "型を付ける" }],
      problemSteps: true,
    });
    expect(requiredExtensionVersion(task)).toBe("0.14.0");
    expect(requiredExtensionVersion(task, [".stella/task.json"])).toBe("0.14.0");
    expect(extensionSatisfies("0.13.0", "0.14.0")).toBe(false);
    expect(extensionSatisfies("0.14.0", "0.14.0")).toBe(true);
  });

  it.each([
    ["ts-test", "0.6.0"],
    ["git-record", "0.7.0"],
  ] as const)("%s は %s 以上が要る", (runner, version) => {
    expect(requiredExtensionVersion(manifest({ runner }))).toBe(version);
  });

  it.each([
    ["ts-test", "0.8.0"],
    ["node-test", "0.17.0"],
  ] as const)("%s の問題つき課題は %s 以上が要る", (runner, version) => {
    expect(
      requiredExtensionVersion(
        manifest({ runner, problems: [{ id: "q01", title: "型を付ける" }] }),
      ),
    ).toBe(version);
  });

  it("git-record は 0.7.0 以上が要る", () => {
    expect(requiredExtensionVersion(manifest({ runner: "git-record" }))).toBe("0.7.0");
  });

  it("ほかの runner には最低版の要件がない", () => {
    for (const runner of RUNNER_IDS) {
      if (runner === "ts-test" || runner === "git-record") continue;
      expect(requiredExtensionVersion(manifest({ runner })), runner).toBeNull();
    }
  });

  it("runner の要件がなくても、問題つきなら 0.8.0 以上が要る", () => {
    expect(
      requiredExtensionVersion(
        manifest({ runner: "http-mock", problems: [{ id: "q01", title: "型を付ける" }] }),
      ),
    ).toBe("0.8.0");
  });

  it.each(["node-test", "dom-test", "static-preview"] as const)(
    "%s の問題つき課題は配布に 0.17.0 以上が要る",
    (runner) => {
      const task = manifest({ runner, problems: [{ id: "q01", title: "実装する" }] });
      expect(requiredExtensionVersion(task)).toBe("0.17.0");
      for (const paths of [[".stella/task.json"], ["README.md", ".stella/task.json"]]) {
        expect(requiredExtensionVersion(task, paths)).toBe("0.17.0");
        expect(requiredExtensionVersionForFiles(task, paths)).toBe("0.17.0");
      }
      expect(extensionSatisfies("0.16.2", "0.17.0")).toBe(false);
      expect(extensionSatisfies("0.17.0", "0.17.0")).toBe(true);
    },
  );

  it.each([
    [undefined, "0.8.0"],
    [true, "0.11.0"],
  ] as const)(
    "README のない問題つき課題は 0.12.0 以上が要る (problemSteps: %s)",
    (problemSteps, previousMinimum) => {
      const task = manifest({ problems: [{ id: "q01", title: "型を付ける" }], problemSteps });
      expect(requiredExtensionVersion(task)).toBe(previousMinimum);
      expect(requiredExtensionVersion(task, ["README.md", ".stella/task.json"])).toBe(
        previousMinimum,
      );
      expect(requiredExtensionVersion(task, ["docs/README.md", ".stella/task.json"])).toBe(
        "0.12.0",
      );
    },
  );

  it("問題のない課題の最低版はファイル一覧で変わらない", () => {
    expect(requiredExtensionVersion(manifest(), [".stella/task.json"])).toBe("0.6.0");
  });
});

describe("extensionSatisfies", () => {
  it("版の申告がなければ要件を満たさない", () => {
    expect(extensionSatisfies(undefined, "0.6.0")).toBe(false);
  });

  it.each([
    "",
    "0.8",
    "0.8.0.1",
    "v0.8.0",
    "0.8.0-pre",
    "0.8.0+build",
    " 0.8.0",
    "0.8.0 ",
    "0.8.0\n",
    "0.8.0\r\n",
    "0.8. 0",
    "0.-8.0",
    "0.a.0",
  ])("数字 3 つでない申告 %j は要件を満たさない", (declared) => {
    expect(extensionSatisfies(declared, "0.6.0")).toBe(false);
  });

  it.each([
    ["0.8.0", "0.8.0", true],
    ["0.7.9", "0.8.0", false],
    ["0.8.0", "0.8.1", false],
    ["0.8.2", "0.8.0", true],
    ["1.0.0", "0.8.0", true],
    ["0.99.99", "1.0.0", false],
    ["0.10.0", "0.9.0", true],
    ["0.9.0", "0.10.0", false],
  ])("%s が %s 以上かを数字で比べる", (declared, required, expected) => {
    expect(extensionSatisfies(declared, required)).toBe(expected);
  });

  it("不正な最低版を渡しても許可しない", () => {
    expect(extensionSatisfies("0.8.2", "0.8")).toBe(false);
  });
});

describe("extensionUpgradeMessage", () => {
  it("必要な版と、更新して Web から開き直す手順を案内する", () => {
    expect(extensionUpgradeMessage("0.8.0")).toBe(
      "この課題を開くには、VS Code の STELLA 拡張をバージョン 0.8.0 以上に更新してください。VS Code の拡張機能ビュー (Ctrl+Shift+X、Mac は Cmd+Shift+X) で「STELLA」を開いて更新し、もう一度 Web の「VS Code で開く」から開いてください。",
    );
    expect(EXTENSION_VERSION_PARAM).toBe("extension");
  });
});
