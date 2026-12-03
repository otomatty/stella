import type { TaskBundle } from "../tasks/catalog.js";
import type { TaskManifest } from "../tasks/manifest.js";
import { problemCheckPath, problemFiles, isCheckProblemRunner } from "../tasks/problems.js";
import { contentHash, type TaskSubmissionInput } from "../tasks/submission.js";

export async function submissionFixture(manifestOverride: Partial<TaskManifest> = {}) {
  const runner = manifestOverride.runner ?? "static-preview";
  const check = isCheckProblemRunner(runner);
  const problem = { id: "page", title: "ページを作る", ...(check ? { check: true as const } : {}) };
  const paths = problemFiles(runner, problem.id);
  const checkPath = problemCheckPath(problem) ?? paths?.test ?? "tests/page.test.js";
  const sourcePath = paths?.source ?? "src/page.html";
  const manifest: TaskManifest = {
    schemaVersion: 1,
    id: "dev-env-basics/u01/page",
    title: "ページを作る",
    kind: "basic",
    runner,
    problems: [problem],
    submit: { files: check ? [] : [sourcePath] },
    protected: [checkPath],
    checks: { lint: false, format: false },
    ...manifestOverride,
  };
  const manifestText = JSON.stringify(manifest, null, 2);
  const source = "<!doctype html><html><head><title>課題</title></head><body>hello</body></html>\n";
  const test = JSON.stringify([{ type: "html-document", path: sourcePath }]);
  const bytes = new TextEncoder();
  const files = check
    ? []
    : [
        {
          path: sourcePath,
          sha256: await contentHash(bytes.encode(source)),
          bytes: bytes.encode(source).length,
        },
      ];
  const protectedFiles = [
    {
      path: checkPath,
      sha256: await contentHash(bytes.encode(test)),
      bytes: bytes.encode(test).length,
    },
  ];
  const bundle: TaskBundle = {
    manifest,
    contentHash: "a".repeat(64),
    files: {
      ...(check ? {} : { [sourcePath]: Buffer.from(source).toString("base64") }),
      [checkPath]: Buffer.from(test).toString("base64"),
      ".stella/task.json": Buffer.from(manifestText).toString("base64"),
    },
  };
  const input: TaskSubmissionInput = {
    taskId: manifest.id,
    contentHash: bundle.contentHash,
    mode: "submit",
    problemId: problem.id,
    files: files.map(({ path }) => ({ path, content: bundle.files[path] })),
    explanation: "見出しを配置しました",
    protected: protectedFiles,
    localResult: {
      schemaVersion: 1,
      taskId: manifest.id,
      problemId: problem.id,
      runner: manifest.runner,
      outcome: "passed",
      startedAt: "2026-10-05T00:00:00Z",
      durationMs: 10,
      platform: "linux",
      toolVersions: {},
      steps: [
        { id: "static", label: "HTML の確認", status: "passed", durationMs: 10, summary: "通過" },
        { id: "files", label: "ファイル", status: "passed", durationMs: 0, summary: "通過" },
      ],
      files,
      protected: protectedFiles,
      manifestSha256: await contentHash(bytes.encode(manifestText)),
    },
  };
  return { bundle, input, source, manifestText, test };
}
