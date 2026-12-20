/**
 * 課題を開いたときに見せる「進め方」と、編集するファイルの割り出し。
 *
 * パネルには全問の進み具合、いま取り組む問題とその確認結果を出す。
 *
 * 教材のスクリプトは動かさない。リンクは、このファイルが組み立てる固定のコマンド
 * (`GUIDE_COMMANDS`) だけで、引数 (課題フォルダー・ファイル) はコマンドの側で改めて検証する。
 */

import {
  readProblemChecks,
  readProblemStaticChecks,
  type GitCheck,
  type StaticCheck,
  type TaskManifest,
} from "@stella/shared/tasks/manifest";
import {
  LEGACY_PROBLEM_PASS_LABEL,
  problemStepLabel,
  type TaskRefSummary,
} from "@stella/shared/tasks/problem-steps";
import {
  describeRequirement,
  ENVIRONMENT_TOOLS,
  ENVIRONMENT_TOOL_LABELS,
} from "@stella/shared/tasks/environment";
import {
  isCheckProblemRunner,
  type ProblemPaths,
  problemCheckPath,
  problemFiles,
} from "@stella/shared/tasks/problems";
import type { RunResult, TestCaseResult } from "@stella/shared/tasks/run-result";
import type { OsName } from "@stella/shared/markdown/os-blocks";
import { escapeHtml, markdownToHtml } from "./markdown-html.js";
import { type ProblemFigure, statementParts } from "@stella/shared/tasks/problem-figures";
import { checkProgressHtml, type TaskCheckView } from "./task-check-progress-view.js";
import { listFiles, matchEditableFiles } from "./runner/files.js";
import type { SqlPreview } from "./runner/parsers.js";
import {
  PROBLEM_STATUS_LABELS,
  problemSource,
  problemToWorkOn,
  type ProblemState,
  type ProblemResults,
} from "./task-problems.js";
import {
  countTests,
  renderFailedTest,
  RUN_SUMMARY_CSS,
  sqlPreviewHtml,
  shortStepLabel,
  stepChips,
  type StepSummary,
} from "./task-run-summary.js";

/** 課題文のパネルが開けるコマンド。WebView の `enableCommandUris` にも同じものを渡す。 */
export const GUIDE_COMMANDS = [
  "stella.openTaskFile",
  "stella.openProblemLocation",
  "stella.openTaskWebPage",
  "stella.runTask",
  "stella.submitTask",
  "stella.consultTask",
  "stella.showTaskReadme",
  "stella.showRunLog",
  "stella.openWalkthrough",
  "stella.formatWithChecker",
] as const;
type GuideCommand = (typeof GUIDE_COMMANDS)[number];

/** 画像・フォント・音声・動画・アーカイブなど、テキストのエディターでは開けないファイル。 */
const BINARY_EXTENSIONS =
  /\.(png|jpe?g|gif|webp|avif|ico|bmp|tiff?|pdf|woff2?|ttf|otf|eot|zip|gz|tgz|mp3|mp4|wav|ogg|webm|mov|wasm|sqlite3?|db)$/i;

/** テキストのエディターで開けそうなファイルか (課題を開いたときに自動で開くのはこれだけ)。 */
export function opensAsText(rel: string): boolean {
  return !BINARY_EXTENSIONS.test(rel);
}

export interface EditFiles {
  /** 編集するファイル (課題フォルダーからの `/` 区切りの相対パス)。 */
  files: string[];
  /** どのファイルにも当たらなかった提出の指定 (まだ作っていないファイル)。 */
  missing: string[];
}

/**
 * 編集するファイル = 提出するファイル (`submit.files`) に当たり、配布したテスト・設定
 * (`protected`) ではないファイル。歩くのは課題フォルダーの中だけで、node_modules などには入らない。
 */
export async function resolveEditFiles(root: string, manifest: TaskManifest): Promise<EditFiles> {
  let all: string[];
  try {
    all = await listFiles(root);
  } catch {
    return { files: [], missing: [...manifest.submit.files] };
  }
  const { files, unmatched } = matchEditableFiles(all, manifest);
  return { files, missing: unmatched };
}

export interface TaskGuideInput {
  root: string;
  manifest: TaskManifest;
  /** 問題つきの課題の、問題ごとの状態。未指定なら一覧を未提出として出す。 */
  problems?: ProblemState[];
  selectedProblemId?: string;
  problemProgress?: { passed: number; total: number };
  /** 古い配布の控えを書き出せなかったとき。 */
  releaseError?: string;
  problemResults?: ProblemResults;
  problemRun?: RunResult;
  sqlPreview?: SqlPreview;
  problemImages?: ReadonlyMap<string, Buffer>;
  problemTestLines?: ReadonlyMap<TestCaseResult, number>;
  /** いまの問題のテストまたは checks.json の本文。手元のファイルだけで、サーバーには送らない。 */
  problemTestSource?: { problemId: string; source: string };
  stageId?: string;
  nextProblemReason?: string;
  problemPreparationError?: string;
  os: OsName;
  check?: TaskCheckView;
}

function commandHref(id: GuideCommand, args: unknown[] = []): string {
  const query = args.length > 0 ? `?${encodeURIComponent(JSON.stringify(args))}` : "";
  return escapeHtml(`command:${id}${query}`);
}

function link(id: GuideCommand, args: unknown[], label: string, className = ""): string {
  return `<a${className ? ` class="${className}"` : ""} href="${commandHref(id, args)}">${label}</a>`;
}

function consultLink(root: string, problemId?: string): string {
  return link("stella.consultTask", problemId ? [root, problemId] : [root], "管理者に相談");
}

function logLink(): string {
  return link("stella.showRunLog", [], "実行ログ");
}

export function guideProblems(input: TaskGuideInput) {
  const states = new Map(input.problems?.map((problem) => [problem.id, problem]));
  const server = new Map(input.problemResults?.problems.map((problem) => [problem.id, problem]));
  // 飛び級テストの受験者は、指定の問題だけを解く。
  const target = input.problemResults?.placement
    ? new Set(input.problemResults.placement.problemIds)
    : undefined;
  const all = (input.manifest.problems ?? []).map((problem, index) => ({ problem, index }));
  return all
    .filter(({ problem }) => !target || target.has(problem.id))
    .map(({ problem: { id, title, folder, check, statement, figures }, index }) => {
      const local = states.get(id);
      const remote = server.get(id);
      const lock: "locked-video" | "locked-previous" | "waiting" | undefined =
        remote?.state === "locked-video" || remote?.state === "locked-previous"
          ? remote.state
          : local?.lockReason
            ? "locked-previous"
            : input.problems && !local
              ? "waiting"
              : undefined;
      return {
        id,
        title,
        check,
        statement,
        figures,
        index,
        label: problemStepLabel(title, index),
        source: local?.source ?? problemSource(input.manifest, id),
        folder: folder ? (local?.folder ?? problemSource(input.manifest, id)) : undefined,
        hasLocalSource: local?.onDisk === true,
        lockReason: local?.lockReason,
        status:
          local?.status ??
          (remote?.styleStatus === "pending"
            ? "pending-style"
            : remote?.styleStatus === "fix"
              ? "fix-style"
              : remote?.status === "passed"
                ? "submitted"
                : "not-submitted"),
        resultSource: remote?.source,
        styleFeedback: remote?.styleFeedback,
        failed: local?.failed,
        lock,
      };
    });
}

type GuideProblem = ReturnType<typeof guideProblems>[number];

export function problemNow(input: TaskGuideInput, items = guideProblems(input)) {
  if (input.releaseError) return { kind: "waiting", current: undefined } as const;
  const selected = items.find(
    ({ id, status }) => id === input.selectedProblemId && status !== "pending-style",
  );
  const currentId = selected?.id ?? (input.problems && problemToWorkOn(input.problems)?.id);
  const current = items.find(
    (item) =>
      !item.lock &&
      (item.source || item.check) &&
      item.status !== "pending-style" &&
      (input.problems ? item.id === currentId : item.status !== "submitted"),
  );
  if (current) {
    const run = input.problemRun?.problemId === current.id ? input.problemRun : undefined;
    const kind =
      run?.outcome === "error" || run?.outcome === "failed"
        ? run.outcome
        : run?.outcome === "passed" || current.status === "local-passed"
          ? "passed"
          : "edit";
    return { kind, current, run } as const;
  }
  const pending = items.filter(
    ({ status }) => status !== "submitted" && status !== "pending-style",
  );
  if (!pending.length)
    return {
      kind: items.some(({ status }) => status === "pending-style") ? "style-pending" : "done",
      current: undefined,
    } as const;
  if (input.problemPreparationError) return { kind: "waiting", current: undefined } as const;
  const next = input.problemResults?.problems.find(({ id }) =>
    pending.some((item) => item.id === id),
  );
  const item = pending.find(({ id }) => id === next?.id) ?? pending[0];
  if (item.lock === "locked-video" && next)
    return { kind: "video", current: undefined, item, next } as const;
  return { kind: "waiting", current: undefined } as const;
}

export function problemCellGroups(
  items: readonly GuideProblem[],
  now: ReturnType<typeof problemNow>,
) {
  const drills: { label: string; style: string; text: string }[] = [];
  const advanced: typeof drills = [];
  for (const item of items) {
    const active = item.id === now.current?.id;
    const status =
      item.status === "submitted"
        ? {
            style: "submitted",
            text: item.resultSource === "legacy-pass" ? LEGACY_PROBLEM_PASS_LABEL : "提出済み",
          }
        : item.status === "pending-style"
          ? { style: "style-pending", text: "AI が確認中" }
          : item.status === "fix-style"
            ? { style: "failed", text: "書き方を直す" }
            : item.lock
              ? { style: "locked", text: "未解放" }
              : item.failed || (active && (now.kind === "failed" || now.kind === "error"))
                ? { style: "failed", text: active ? "いまの問題・要確認" : "要確認" }
                : active
                  ? { style: "current", text: "いまの問題" }
                  : { style: "pending", text: PROBLEM_STATUS_LABELS[item.status] };
    (item.label === "応用" ? advanced : drills).push({ label: item.label, ...status });
  }
  return { drills, advanced };
}

export function problemRefText(ref: TaskRefSummary) {
  const kind =
    ref.lessonType === "problem"
      ? "復習問題"
      : ref.lessonType === "slides" || ref.lessonType === "video"
        ? "動画"
        : "読み物";
  return {
    title: `${kind}『${ref.lessonType === "problem" && ref.stageTitle ? `${ref.stageTitle}　` : ""}${ref.title}』`,
    suffix: ref.accessible
      ? ref.completed
        ? " ✓"
        : ""
      : `${ref.completed ? " ✓" : ""}${ref.stageTitle ? `（『${ref.stageTitle}』を受講すると見られます）` : ""}`,
  };
}

function problemRefsHtml(refs?: readonly TaskRefSummary[]): string {
  if (!refs?.length) return "";
  const items = refs.map((ref) => {
    const { title, suffix } = problemRefText(ref);
    const text = escapeHtml(title);
    return (
      (ref.accessible ? link("stella.openTaskWebPage", [ref.stageId, ref.lessonId], text) : text) +
      escapeHtml(suffix)
    );
  });
  return `<p class="problem-refs">手がかり: ${items.join(" ・ ")}</p>`;
}

function problemProgressHtml(
  items: readonly GuideProblem[],
  now: ReturnType<typeof problemNow>,
  runner: TaskManifest["runner"],
): string {
  const { drills, advanced } = problemCellGroups(items, now);
  const group = (cells: typeof drills) =>
    cells.length > 0
      ? `<span class="problem-cells">${cells
          .map(
            ({ label, style, text }) =>
              `<i class="problem-cell ${style}" role="img" aria-label="${label} ${text}" title="${label} ${text}"></i>`,
          )
          .join("")}</span>`
      : "";
  const submitted = items.filter(({ status }) => status === "submitted").length;
  const hasChecks =
    runner === "db" &&
    !advanced.length &&
    drills.length > 2 &&
    items.at(-2)?.title.startsWith("確認A　") &&
    items.at(-1)?.title.startsWith("確認B　");
  const cells = hasChecks
    ? group(drills.slice(0, -2)) +
      group(
        drills.slice(-2).map((cell, i) => ({
          ...cell,
          label: `${cell.label} 確認${i === 0 ? "A" : "B"}`,
        })),
      )
    : group(drills) + group(advanced);
  const counts = hasChecks
    ? `練習 ${drills.length - 2} 問 ・ 確認A・B`
    : `ドリル ${drills.length} ・ 応用 ${advanced.length}`;
  return `<div class="problem-progress" role="group" aria-label="${items.length} 問中 ${submitted} 問を提出済み">${cells}</div>
<p class="problem-count"><strong>提出 ${submitted} / ${items.length} 問</strong><span>${counts}</span></p>`;
}

export type ProblemTestExample =
  | { kind: "value"; call: string; expected: string }
  | { kind: "throws"; call: string }
  | { kind: "parameters"; name: string; type: string }
  | { kind: "returns"; name: string; type: string };

const VALUE_EXPECT = /^\s*expect\((.*)\)\s*\.\s*(?:toBe|toEqual|toStrictEqual)\s*\((.*)\)\s*;?\s*$/;
const THROW_EXPECT = /^\s*expect\(\s*\(\s*\)\s*=>\s*(.*)\)\s*\.\s*toThrow\s*\((.*)\)\s*;?\s*$/;
const PARAM_EXPECT =
  /^\s*expectTypeOf\((.*)\)\s*\.\s*parameters\s*\.\s*toEqualTypeOf\s*<(.+)>\s*\(\s*\)\s*;?\s*$/;
const RETURN_EXPECT =
  /^\s*expectTypeOf\((.*)\)\s*\.\s*returns\s*\.\s*toEqualTypeOf\s*<(.+)>\s*\(\s*\)\s*;?\s*$/;

/** テスト本文の 1 行に収まる確認だけを表にする。取れない expect は件数だけ数える。 */
export function problemTestExamples(source: string): {
  examples: ProblemTestExample[];
  other: number;
} {
  const examples: ProblemTestExample[] = [];
  let other = 0;
  for (const line of source.split(/\r?\n/)) {
    const value = VALUE_EXPECT.exec(line);
    if (value?.[1] !== undefined && value[2] !== undefined) {
      examples.push({ kind: "value", call: value[1], expected: value[2] });
      continue;
    }
    const thrown = THROW_EXPECT.exec(line);
    if (thrown?.[1] !== undefined) {
      examples.push({ kind: "throws", call: thrown[1] });
      continue;
    }
    const parameters = PARAM_EXPECT.exec(line);
    if (parameters?.[1] !== undefined && parameters[2] !== undefined) {
      examples.push({ kind: "parameters", name: parameters[1].trim(), type: parameters[2] });
      continue;
    }
    const returns = RETURN_EXPECT.exec(line);
    if (returns?.[1] !== undefined && returns[2] !== undefined) {
      examples.push({ kind: "returns", name: returns[1].trim(), type: returns[2] });
      continue;
    }
    const trimmed = line.trim();
    if (trimmed.startsWith("//") || /^import\s/.test(trimmed)) continue;
    if (/\b(?:await\s+)?expect(?:TypeOf)?\s*[(<]/.test(line)) other += 1;
  }
  return { examples, other };
}

function staticCheckExample(check: StaticCheck, folder?: string): [string, string] {
  const named = (label: string, expected: string): [string, string] => [
    check.name || (folder ? `${check.path.slice(folder.length + 1)} の${label}` : label),
    expected,
  ];
  switch (check.type) {
    case "html-document":
      return named("HTML の文書の形", "整っている");
    case "element-text":
      return named(
        `<${check.tag}> の文字`,
        check.match === "contains" ? `「${check.text}」を含む` : check.text,
      );
    case "element-count": {
      const { min, max } = check;
      const expected =
        min === max
          ? `${min} 個`
          : min === undefined
            ? `${max} 個以下`
            : max === undefined
              ? `${min} 個以上`
              : `${min}〜${max} 個`;
      return named(`<${check.tag}> の数`, expected);
    }
    case "file-contains":
      return named(
        "ファイルの内容",
        check.match === "exact" ? check.text : `「${check.text}」を含む`,
      );
    case "file-exists":
      return [check.name || (folder ? check.path.slice(folder.length + 1) : "ファイル"), "ある"];
    case "file-absent":
      return [check.name || (folder ? check.path.slice(folder.length + 1) : "ファイル"), "ない"];
    case "links-resolve":
      return named("相対リンクのリンク先", "ファイルがある");
    case "stylesheet-linked":
      return named("スタイルシート", `${check.href} を読み込む`);
  }
}

function staticProblemExamplesHtml(files: ProblemPaths, source: string): string {
  let checks: StaticCheck[];
  try {
    checks = readProblemStaticChecks(source, files);
  } catch {
    return "";
  }
  const rows = checks.map((check) => {
    const [label, expected] = staticCheckExample(check, files.folder ? files.source : undefined);
    return `<tr><td>${escapeHtml(label)}</td><td>${escapeHtml(expected)}</td></tr>`;
  });
  return `<h2 class="test-examples-title">テストで確かめる例</h2><table class="test-examples"><thead><tr><th>確認する項目</th><th>期待する結果</th></tr></thead><tbody>${rows.join("")}</tbody></table>`;
}

function gitCheckExample(check: GitCheck): [string, string] {
  switch (check.type) {
    case "learning-folder-root":
      return [check.name || "リポジトリの位置", "学習フォルダーがリポジトリの一番上になっている"];
    case "local-identity":
      return [check.name || "Git の名前とメールアドレス", "リポジトリにローカル設定している"];
    case "committed":
      return [
        check.name || "コミット済みのファイル",
        `${check.paths.join("、")} をコミットしている`,
      ];
    case "commit-count":
      return [check.name || "コミットの回数", `課題の変更を ${check.min} 回以上コミットしている`];
    case "ignored":
      return [check.name || "記録から除くファイル", `${check.path} が Git の記録から除かれている`];
  }
}

function checkProblemExamplesHtml(
  input: TaskGuideInput,
  problem: GuideProblem,
  source: string,
): string {
  const { runner } = input.manifest;
  const test = problemCheckPath(problem);
  if (!test || !isCheckProblemRunner(runner)) return "";
  let rows: [string, string][];
  try {
    const definition = readProblemChecks(runner, source, test);
    switch (definition.runner) {
      case "git-record":
        rows = definition.checks.map(gitCheckExample);
        break;
      case "env-diagnose":
        rows = ENVIRONMENT_TOOLS.flatMap((tool) => {
          const requirement = definition.environment[tool];
          return requirement
            ? [
                [
                  ENVIRONMENT_TOOL_LABELS[tool],
                  describeRequirement(requirement) || "インストール済み",
                ],
              ]
            : [];
        });
        break;
      case "ci-deploy":
        rows = [
          ["GitHub Actions", `${definition.workflow} の実行が手元のコミットで成功している`],
          ["公開先", "公開したページの HTTPS URL を入力する"],
        ];
        break;
    }
  } catch (error) {
    return `<p>${escapeHtml(error instanceof Error ? error.message : String(error))}</p>`;
  }
  return `<h2 class="test-examples-title">確認すること</h2><table class="test-examples"><thead><tr><th>確認する項目</th><th>期待する結果</th></tr></thead><tbody>${rows.map(([name, expected]) => `<tr><td>${escapeHtml(name)}</td><td>${escapeHtml(expected)}</td></tr>`).join("")}</tbody></table>`;
}

function problemTestExamplesHtml(
  input: TaskGuideInput,
  now: ReturnType<typeof problemNow>,
): string {
  const current = now.current;
  const loaded = input.problemTestSource;
  if (!current || !loaded || loaded.problemId !== current.id) return "";
  if (current.check) return checkProblemExamplesHtml(input, current, loaded.source);
  const files = problemFiles(input.manifest.runner, current.id, current.folder ? true : undefined);
  if (input.manifest.runner === "static-preview" && files) {
    return staticProblemExamplesHtml(files, loaded.source);
  }
  const { examples, other } = problemTestExamples(loaded.source);
  if (!examples.length && other === 0) return "";
  const rows = examples.flatMap((example) => {
    if (example.kind === "value") {
      return [
        `<tr><td><code>${escapeHtml(example.call)}</code></td><td><code>${escapeHtml(example.expected)}</code></td></tr>`,
      ];
    }
    if (example.kind === "throws") {
      return [`<tr><td><code>${escapeHtml(example.call)}</code></td><td>エラーを投げる</td></tr>`];
    }
    return [];
  });
  const types = new Map<string, { parameters?: string; returns?: string }>();
  for (const example of examples) {
    if (example.kind !== "parameters" && example.kind !== "returns") continue;
    const slot = types.get(example.name) ?? {};
    slot[example.kind] = example.type;
    types.set(example.name, slot);
  }
  const typeLines = [...types].map(([, slot]) => {
    const parts = [
      slot.parameters ? `引数の型 <code>${escapeHtml(slot.parameters)}</code>` : "",
      slot.returns ? `戻り値の型 <code>${escapeHtml(slot.returns)}</code>` : "",
    ].filter(Boolean);
    return `<p class="test-example-types">${parts.join(" ・ ")}</p>`;
  });
  const table = rows.length
    ? `<table class="test-examples"><thead><tr><th>呼び出し</th><th>期待する答え</th></tr></thead><tbody>${rows.join("")}</tbody></table>`
    : "";
  const testPath = files?.test;
  const more =
    other > 0
      ? `<p class="test-examples-more">ほかに ${other} 件の確認があります${
          testPath
            ? ` ${link("stella.openTaskFile", [input.root, testPath], "テストファイルを開く")}`
            : ""
        }</p>`
      : "";
  return `<h2 class="test-examples-title">テストで確かめる例</h2>${table}${typeLines.join("")}${more}`;
}

function problemFileLocation(root: string, problemId: string, file: string, line: number): string {
  return link(
    "stella.openProblemLocation",
    [root, problemId, file, line],
    `<code>${escapeHtml(file)}:${line}</code>`,
  );
}

export function styleChecksHtml(manifest: TaskManifest, run: RunResult): string {
  const conditions = manifest.problems.find(({ id }) => id === run.problemId)?.style;
  if (!conditions || !Array.isArray(run.style)) return "";
  const rows = run.style.flatMap((finding) => {
    const item = finding && conditions[finding.condition];
    if (!item || typeof finding.matched !== "boolean") return [];
    const text = item.description ?? item.target;
    return [
      `<li>${finding.matched ? "✓ 条件に一致" : "△ 条件に合っていない"} ・ ${escapeHtml(text)}</li>`,
    ];
  });
  return rows.length ? `<ul class="style-conditions">${rows.join("")}</ul>` : "";
}

function problemChecks(input: TaskGuideInput, run?: RunResult): string {
  if (!run) return "";
  const chips: StepSummary[] = [];
  const details: string[] = [];
  for (const step of run.steps) {
    if (step.status === "skipped" || (step.id === "deps" && step.status === "passed")) continue;
    const { passed, total } = countTests(step.tests);
    const lint = Array.isArray(step.lint)
      ? step.lint.filter(
          (item) =>
            item &&
            typeof item.message === "string" &&
            typeof item.file === "string" &&
            (typeof item.ruleId === "string" || item.ruleId === null) &&
            Number.isSafeInteger(item.line),
        )
      : [];
    const labels: Partial<Record<typeof step.id, string>> = {
      lint: "書き方",
      typecheck: "型",
      format: "整形",
    };
    const label = total
      ? `テスト ${passed} / ${total}`
      : step.id === "lint" && lint.length
        ? `書き方 ${lint.length} 件`
        : (labels[step.id] ?? shortStepLabel(step.label));
    chips.push({ label, status: step.status });
    for (const test of step.tests ?? []) {
      if (test.status !== "failed") continue;
      const line = input.problemTestLines?.get(test) ?? 1;
      const file = typeof test.file === "string" ? test.file : undefined;
      const safeTest = {
        ...test,
        file,
        message: typeof test.message === "string" ? test.message : undefined,
      };
      details.push(
        renderFailedTest(
          safeTest,
          file && run.problemId
            ? problemFileLocation(input.root, run.problemId, file, line)
            : undefined,
        ),
      );
    }
    for (const { file, line, ruleId, message } of lint) {
      const location = run.problemId
        ? problemFileLocation(input.root, run.problemId, file, Math.max(line, 1))
        : "";
      details.push(
        `<p>${escapeHtml(message)}${ruleId ? ` <code>${escapeHtml(ruleId)}</code>` : ""} ${location}</p>`,
      );
    }
    if (
      step.status === "error" ||
      (step.status === "failed" &&
        (step.id === "format" ||
          (!lint.length && !step.tests?.some(({ status }) => status === "failed"))))
    ) {
      details.push(`<p>${escapeHtml(step.summary)}</p>`);
    }
    if (step.id === "format" && step.status === "failed") {
      for (const file of step.files ?? []) {
        if (typeof file !== "string") continue;
        details.push(
          link("stella.formatWithChecker", [input.root, file], "整形して直す", "button"),
        );
      }
    }
  }
  return (
    stepChips(chips) +
    (details.length ? `<div class="problem-check-details">${details.join("")}</div>` : "")
  );
}

function problemFigureHtml(figure: ProblemFigure, images?: ReadonlyMap<string, Buffer>) {
  const alt = escapeHtml(figure.alt);
  const png = images?.get(figure.sha256);
  if (!png)
    return `<figure class="problem-figure"><figcaption>図の説明　${alt}</figcaption></figure>`;
  return `<figure class="problem-figure">
    <div class="figure-scroll"><img src="data:image/png;base64,${png.toString("base64")}" alt="${alt}"></div>
    <figcaption><button type="button" class="figure-zoom" aria-pressed="false">図を拡大</button><span aria-hidden="true">${alt}</span></figcaption>
  </figure>`;
}

function problemNowHtml(input: TaskGuideInput, now: ReturnType<typeof problemNow>): string {
  const { root } = input;
  const card = (style: string, title: string, body = "", action = "", secondary = "") =>
    `<section class="now-card ${style}" aria-label="いまやること"><p class="now-label">いまやること</p><h2 class="now-title">${title}</h2>${body}${action ? `<p class="actions">${action}${secondary ? ` ${secondary}` : ""}</p>` : ""}</section>`;
  if (now.kind === "done")
    return card(
      "passed",
      input.problemResults?.taskPassed ? "この課題に合格しました" : "全部の問題を提出しました",
      input.problemResults?.problems.some(({ source }) => source === "legacy-pass")
        ? `<p>${LEGACY_PROBLEM_PASS_LABEL}した分を含みます。</p>`
        : "",
      input.stageId
        ? link("stella.openTaskWebPage", [input.stageId], "Web で次の課題を選ぶ", "button")
        : "",
    );
  if (now.kind === "style-pending")
    return card(
      "waiting",
      "AI が書き方を確認中",
      "<p>確認が終わると Web の通知に結果が届きます。</p>",
    );
  if (now.kind === "video") {
    const { next, item } = now;
    const video = next.refs?.find(({ auto, lessonId }) => auto && lessonId === next.afterLessonId);
    const stageId = video?.stageId ?? input.stageId;
    const lessonId = next.afterLessonId;
    return card(
      "video",
      next.afterTitle ? `動画『${escapeHtml(next.afterTitle)}』を見る` : "指定された動画を見る",
      `<p>解ける問題はすべて提出しました。動画を見終えると、${item.label}『${escapeHtml(item.title)}』がここに出ます。</p>`,
      stageId && lessonId
        ? link("stella.openTaskWebPage", [stageId, lessonId], "動画を開く", "button")
        : link("stella.showTaskReadme", [root], "表示を更新する", "button"),
    );
  }
  if (!now.current)
    return card(
      "waiting",
      "問題を準備しています",
      `<p>${escapeHtml(input.releaseError ?? input.problemPreparationError ?? input.nextProblemReason ?? "解放の状態を確かめるには、表示を更新してください。")}</p>`,
      link("stella.showTaskReadme", [root], "表示を更新する", "button"),
    );
  const { id, label, title, source, check, statement } = now.current;
  const sqlFile = input.manifest.runner === "db" && source?.endsWith(".sql");
  const instructions = statement
    ? statementParts(statement, now.current.figures)
        .map((part) =>
          typeof part === "string"
            ? markdownToHtml(part, { os: input.os })
            : problemFigureHtml(part, input.problemImages),
        )
        .join("")
    : "";
  const details =
    instructions +
    (now.run ? sqlPreviewHtml(input.sqlPreview) : "") +
    (now.run ? styleChecksHtml(input.manifest, now.run) : "") +
    problemChecks(input, now.run);
  const submit = (text: string) => link("stella.submitTask", [root, id], text, "button");
  if (now.current.status === "fix-style") {
    const feedback = now.current.styleFeedback;
    const examples =
      feedback?.examples
        .map(
          ({ before, after }) =>
            `<div><p>いまの書き方</p><pre>${escapeHtml(before)}</pre><p>直した書き方の例</p><pre>${escapeHtml(after)}</pre></div>`,
        )
        .join("") ?? "";
    return card(
      "failed",
      `${label} の書き方を直す`,
      `<p>${escapeHtml(feedback?.reason ?? "書き方の条件を確かめてください。")}</p>${examples}${details}`,
      submit("直して確認して提出"),
      consultLink(root, id),
    );
  }
  if (now.kind === "error")
    return card(
      "error",
      "環境の問題で確認できませんでした",
      details,
      submit("もう一度 確認して提出"),
      consultLink(root, id),
    );
  if (now.kind === "failed")
    return card(
      "failed",
      `${label} に直すところがあります`,
      `${details}${check ? "" : "<p>左のエディターにも波線で出ています。直して保存し、もう一度確かめます。</p>"}`,
      submit("もう一度 確認して提出"),
      consultLink(root, id),
    );
  if (now.kind === "passed")
    return card(
      "passed",
      `${label} は確認が通りましたが、まだ提出していません`,
      details,
      submit(check ? "確認して提出" : "提出する"),
    );
  if (check)
    return card("edit", `${label} ${escapeHtml(title)}`, instructions, submit("確認して提出"));
  const file = link(
    "stella.openTaskFile",
    [root, source],
    `<code>${escapeHtml(source ?? "")}</code>`,
  );
  return card(
    "edit",
    `${label} ${escapeHtml(title)}`,
    instructions +
      (now.current.folder && !sqlFile
        ? `<p><code>${escapeHtml(now.current.folder)}/</code> の中で作業して保存したら、確認して提出します。${now.current.hasLocalSource ? ` ${file}` : ""}</p>`
        : `<p>左の ${file} に書いて保存したら、確認して提出します。</p>`),
    submit("確認して提出"),
    sqlFile ? link("stella.runTask", [root, id], "実行して結果を見る") : "",
  );
}

function checkProgressSlot(check: TaskCheckView | undefined): string {
  return `<div id="check-progress">${check ? checkProgressHtml(check.progress, check) : ""}</div>`;
}

function buildProblemGuideHtml(input: TaskGuideInput): string {
  const { root, manifest, problemResults } = input;
  const items = guideProblems(input);
  const now = problemNow(input, items);
  const reviewing = items
    .filter(({ status }) => status === "pending-style")
    .map(({ label }) => label);
  const reviewingBanner =
    reviewing.length && now.kind !== "style-pending"
      ? `<p class="style-reviewing">${reviewing.join("・")} は AI が書き方を確認中です。次の問題に進めます。</p>`
      : "";
  const activeId = now.current?.id ?? (now.kind === "video" ? now.item.id : undefined);
  const refs = problemResults?.problems.find(({ id }) => id === activeId)?.refs;
  return [
    `<header class="problem-header"><h1>${escapeHtml(manifest.title)}</h1>${link("stella.showTaskReadme", [root], "表示を更新する")}</header>`,
    '<div class="guide problem-guide">',
    problemResults?.placement
      ? '<p class="placement-note">飛び級テストの問題です。対象の問題を確認して提出すると、Web の飛び級テストの画面に反映されます。</p>'
      : "",
    problemProgressHtml(items, now, manifest.runner),
    checkProgressSlot(input.check),
    reviewingBanner,
    problemNowHtml(input, now),
    problemTestExamplesHtml(input, now),
    input.releaseError ? `<p>${escapeHtml(input.releaseError)}</p>` : "",
    problemRefsHtml(refs),
    `<footer><p class="help">${consultLink(root, now.current?.id)} ・ ${logLink()}</p>${problemRefsHtml(problemResults?.refs)}</footer>`,
    "</div>",
  ].join("\n");
}

/** 課題文のパネルの先頭に出す「進め方」。 */
export function buildTaskGuideHtml(input: TaskGuideInput): string {
  return buildProblemGuideHtml(input);
}

/** 課題文のパネルの「進め方」の見た目。 */
export const GUIDE_CSS = `
    .meta { color: var(--vscode-descriptionForeground); margin-top: 0; }
    .guide { margin: 1rem 0 1.5rem; }
    .stepper { list-style: none; display: flex; padding: 0; margin: 0 0 0.7rem; }
    .stepper li {
      flex: 1;
      position: relative;
      text-align: center;
      font-size: 0.85em;
      color: var(--vscode-descriptionForeground);
      padding-top: 26px;
      line-height: 1.35;
    }
    .stepper li::before {
      content: "";
      position: absolute;
      z-index: 1;
      top: 3px;
      left: 50%;
      transform: translateX(-50%);
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 1.5px solid var(--vscode-descriptionForeground);
      background: var(--vscode-editor-background);
      font-size: 11px;
      line-height: 16px;
      color: var(--vscode-editor-background);
    }
    .stepper li::after {
      content: "";
      position: absolute;
      top: 12px;
      left: -50%;
      width: 100%;
      height: 2px;
      background: var(--vscode-panel-border);
    }
    .stepper li:first-child::after { display: none; }
    .stepper li.done::before {
      content: "✓";
      background: var(--vscode-testing-iconPassed);
      border-color: var(--vscode-testing-iconPassed);
    }
    .stepper li.done::after, .stepper li.now::after {
      background: var(--vscode-testing-iconPassed);
    }
    .stepper li.now { color: var(--vscode-foreground); font-weight: 600; }
    .stepper li.now::before {
      background: var(--vscode-focusBorder);
      border-color: var(--vscode-focusBorder);
    }
    .now-card {
      padding: 0.7rem 0.9rem 0.75rem;
      border: 1px solid var(--vscode-panel-border);
      border-left: 3px solid var(--vscode-focusBorder);
      border-radius: 4px;
      background: var(--vscode-textBlockQuote-background);
    }
    .now-card.failed { border-left-color: var(--vscode-testing-iconFailed); }
    .now-card.error { border-left-color: var(--vscode-editorWarning-foreground); }
    .now-card.review { border-left-color: var(--vscode-editorWarning-foreground); }
    .now-card.passed { border-left-color: var(--vscode-testing-iconPassed); }
    .now-card p { margin: 0.3rem 0; }
    .now-title { font-weight: 600; font-size: 1.05em; }
    .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem 0.9rem; }
    .button {
      display: inline-block;
      padding: 0.3rem 0.9rem;
      border-radius: 3px;
      color: var(--vscode-button-foreground);
      background: var(--vscode-button-background);
      text-decoration: none;
    }
    .button:hover { background: var(--vscode-button-hoverBackground); }
    .first, .rest { font-size: 0.9em; color: var(--vscode-descriptionForeground); }${RUN_SUMMARY_CSS}
    .all-steps { margin-top: 0.6rem; }
    .all-steps summary { cursor: pointer; }
    kbd {
      padding: 0 0.3rem;
      border: 1px solid var(--vscode-panel-border);
      border-radius: 3px;
      font-family: var(--vscode-editor-font-family);
      font-size: 0.9em;
    }
    .files { color: var(--vscode-descriptionForeground); }
    .count { margin: 0.25rem 0; font-weight: bold; }
    .problem-header, .problem-count {
      display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 0.3rem 1rem;
    }
    .problem-header a, .problem-count, .problem-refs { font-size: 0.9em; }
    .problem-progress { display: flex; gap: 0.55rem; }
    .problem-cells { display: flex; gap: 3px; flex-wrap: wrap; }
    .problem-cells:first-child { flex: 0 1 auto; min-width: 0; }
    .problem-cell {
      display: block; width: 0.85rem; height: 0.55rem; border-radius: 2px; box-sizing: border-box;
      background: var(--vscode-panel-border);
      border: 1px solid var(--vscode-contrastBorder, transparent);
    }
    .problem-cell.locked { background: var(--vscode-editor-inactiveSelectionBackground); }
    .problem-cell.submitted { background: var(--vscode-testing-iconPassed); }
    .style-reviewing { color: var(--vscode-editorWarning-foreground); }
    .problem-cell.style-pending { background: var(--vscode-editorWarning-foreground); }
    .problem-cell.current { background: var(--vscode-focusBorder); }
    .problem-cell.failed { background: var(--vscode-testing-iconFailed); }
    .problem-count { color: var(--vscode-descriptionForeground); margin: 0.3rem 0 0.9rem; }
    .problem-count strong { color: var(--vscode-foreground); }
    .problem-guide .now-title { margin: 0.25rem 0; }
    .problem-guide .now-label, .problem-refs { color: var(--vscode-descriptionForeground); }
    .problem-check-details { max-height: 16rem; overflow: auto; overflow-wrap: anywhere; }
    .test-examples-title { font-size: 1em; margin: 1rem 0 0.25rem; }
    .test-examples { width: 100%; table-layout: auto; border-collapse: collapse; margin: 0 0 0.6rem; }
    .test-examples th, .test-examples td {
      border-bottom: 1px solid var(--vscode-panel-border);
      text-align: left; padding: 0.2rem 0.4rem; vertical-align: top;
    }
    .test-examples code, .test-example-types code { overflow-wrap: anywhere; }
    .test-example-types, .test-examples-more { margin: 0.25rem 0 0.6rem; }
    .problem-guide footer { border-top: 1px solid var(--vscode-panel-border); padding-top: 0.4rem; }
    .help { margin: 0.5rem 0 0.25rem; }
    .readme-title { margin-top: 1.5rem; }`;
