/**
 * 道具の出力 (Vitest・ESLint・oxlint・Playwright の JSON、.NET の TRX と MSBuild、tsc) を、
 * 実行結果の形に読み替える。依存パッケージは足さず、正規表現で読む。
 * 形は各道具の実際の出力から取ったフィクスチャ (`__fixtures__/`) で確かめている。
 */

import path from "node:path";
import { pathToFileURL } from "node:url";
import { isSafeRelativePattern } from "@stella/shared/tasks/manifest";
import type { LintFinding, StepStatus, TestCaseResult } from "@stella/shared/tasks/run-result";
import { stripAnsi } from "./process.js";

/** 失敗メッセージの先頭だけ。スタックトレースや絶対パスを受講者に見せない。 */
export function cleanMessage(message: string, root: string, maxLines = 8): string {
  const lines = stripAnsi(message)
    .replace(/\r\n/g, "\n")
    .split("\n")
    .filter((line) => !/^\s+at\s/.test(line));
  const text = lines.slice(0, maxLines).join("\n").trimEnd();
  return relativize(text, root);
}

/** 文中の課題フォルダーの絶対パスを相対パスにする。 */
export function relativize(text: string, root: string): string {
  const slashed = root.replace(/\\/g, "/");
  // 長い書き方から外す (短い書き方を先に外すと、file URL の途中だけが消えて残る)。
  // 置き換えは文字列のまま行うので、フォルダー名の `%`・`#`・`?` も文字どおりに扱う。
  const variants = [...new Set([...fileUrlForms(root, slashed), root, slashed])]
    .flatMap(withBothDriveCases)
    .filter((variant) => variant.length > 0)
    .sort((a, b) => b.length - a.length);
  let out = text;
  for (const variant of variants) {
    out = out.split(`${variant}/`).join("").split(`${variant}\\`).join("");
  }
  return out;
}

const WINDOWS_ROOT = /^(?:[A-Za-z]:[\\/]|\\\\)/;

/**
 * 課題フォルダーの file URL の書き方。道具によって符号化の仕方が違うので、すべて外す。
 * - 符号化しない (`file:///C:/Users/山田 太郎/…`)
 * - 空白・日本語だけを符号化する (encodeURI と同じ。`#`・`?` はそのまま)
 * - Node.js の pathToFileURL (`#`・`?`・`%` も符号化する)
 * Windows のパスかどうかは、拡張が動く OS ではなく課題フォルダーの書き方で決める。
 */
function fileUrlForms(root: string, slashed: string): string[] {
  const plain = slashed.startsWith("/") ? `file://${slashed}` : `file:///${slashed}`;
  const forms = [plain];
  // 対にならないサロゲートを含む名前は符号化できない。
  try {
    forms.push(encodeURI(plain));
  } catch {
    // 符号化できない名前。この書き方は省く。
  }
  try {
    const href = pathToFileURL(root, { windows: WINDOWS_ROOT.test(root) }).href;
    forms.push(href.replace(/\/+$/, ""));
  } catch {
    // 同上。
  }
  return forms;
}

const DRIVE = /^(file:\/\/\/)?([A-Za-z]):/;

/**
 * Windows のドライブ文字は、VS Code からは `c:`、道具の出力では `C:` のように大小が
 * 混ざって届く。どちらの書き方でも課題フォルダーと分かるよう、両方を返す。
 */
function withBothDriveCases(text: string): string[] {
  const match = DRIVE.exec(text);
  if (!match) return [text];
  const rest = text.slice(match[0].length);
  const prefix = match[1] ?? "";
  const drive = match[2] ?? "";
  return [`${prefix}${drive.toLowerCase()}:${rest}`, `${prefix}${drive.toUpperCase()}:${rest}`];
}

function upperDrive(text: string): string {
  return text.replace(DRIVE, (_, prefix: string | undefined, drive: string) => {
    return `${prefix ?? ""}${drive.toUpperCase()}:`;
  });
}

export function relativePath(file: string, root: string): string {
  const normalizedRoot = upperDrive(root.replace(/\\/g, "/").replace(/\/+$/, ""));
  const normalized = upperDrive(file.replace(/\\/g, "/"));
  return normalized.startsWith(`${normalizedRoot}/`)
    ? normalized.slice(normalizedRoot.length + 1)
    : file.replace(/\\/g, "/");
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export interface ParsedTests {
  status: StepStatus;
  summary: string;
  tests: TestCaseResult[];
}

/** Vitest の `--reporter=json` (Jest 互換の形)。読めなければ null。 */
export function parseVitestReport(raw: unknown, root: string): ParsedTests | null {
  if (!isObject(raw) || !Array.isArray(raw.testResults)) return null;
  const tests: TestCaseResult[] = [];
  for (const suite of raw.testResults) {
    if (!isObject(suite)) continue;
    const file = typeof suite.name === "string" ? relativePath(suite.name, root) : undefined;
    const assertions = Array.isArray(suite.assertionResults) ? suite.assertionResults : [];
    for (const assertion of assertions) {
      if (!isObject(assertion)) continue;
      const titles = [
        ...(Array.isArray(assertion.ancestorTitles) ? assertion.ancestorTitles : []),
        assertion.title,
      ].filter((t): t is string => typeof t === "string" && t.length > 0);
      const status =
        assertion.status === "passed"
          ? "passed"
          : assertion.status === "failed"
            ? "failed"
            : "skipped";
      const failures = Array.isArray(assertion.failureMessages) ? assertion.failureMessages : [];
      const first = failures.find((m): m is string => typeof m === "string");
      tests.push({
        name: titles.join(" › "),
        ...(file ? { file } : {}),
        status,
        ...(status === "failed" && first ? { message: cleanMessage(first, root) } : {}),
      });
    }
    // テストファイル自体が読めなかった (構文の誤り・import の誤り)。
    if (assertions.length === 0 && suite.status === "failed") {
      tests.push({
        name: `${file ?? "テストファイル"} を読み込めませんでした`,
        ...(file ? { file } : {}),
        status: "failed",
        message:
          typeof suite.message === "string" && suite.message
            ? cleanMessage(suite.message, root)
            : "テストファイルの読み込みに失敗しました",
      });
    }
  }
  return summarizeTests(tests, raw.success === false);
}

function summarizeTests(tests: TestCaseResult[], reportedFailure: boolean): ParsedTests {
  const passed = tests.filter((t) => t.status === "passed").length;
  const failed = tests.filter((t) => t.status === "failed").length;
  const counted = tests.filter((t) => t.status !== "skipped").length;
  if (tests.length === 0) {
    return { status: "error", summary: "テストが見つかりませんでした", tests };
  }
  if (failed > 0) {
    return { status: "failed", summary: `${counted} 件中 ${passed} 件が通りました`, tests };
  }
  // すべて省略 (test.skip など) なら、何も確かめていないので通さない。
  if (counted === 0) {
    return {
      status: "failed",
      summary:
        "実行されたテストがありません (すべて省略されています)。テストの skip を外してください",
      tests,
    };
  }
  if (reportedFailure) {
    return {
      status: "failed",
      summary: "テストは通りましたが、実行中にエラーが出ました。ログを確認してください",
      tests,
    };
  }
  return { status: "passed", summary: `${counted} 件すべて通りました`, tests };
}

/** Playwright の JSON レポーター。読めなければ null。 */
export function parsePlaywrightReport(raw: unknown, root: string): ParsedTests | null {
  if (!isObject(raw) || !Array.isArray(raw.suites)) return null;
  const tests: TestCaseResult[] = [];
  const walk = (suite: Record<string, unknown>, titles: string[], depth: number) => {
    // 一番外の suite はファイル名なので題名に含めない。
    const own = depth > 0 && typeof suite.title === "string" ? [...titles, suite.title] : titles;
    for (const spec of Array.isArray(suite.specs) ? suite.specs : []) {
      if (!isObject(spec)) continue;
      const file = typeof spec.file === "string" ? spec.file : undefined;
      for (const test of Array.isArray(spec.tests) ? spec.tests : []) {
        if (!isObject(test)) continue;
        const results = Array.isArray(test.results) ? test.results.filter(isObject) : [];
        const last = results[results.length - 1];
        const status =
          test.status === "skipped"
            ? "skipped"
            : test.status === "unexpected"
              ? "failed"
              : "passed";
        const error = last && isObject(last.error) ? last.error : undefined;
        tests.push({
          name: [...own, typeof spec.title === "string" ? spec.title : ""]
            .filter(Boolean)
            .join(" › "),
          ...(file ? { file } : {}),
          status,
          ...(status === "failed" && typeof error?.message === "string"
            ? { message: cleanMessage(error.message, root) }
            : {}),
        });
      }
    }
    for (const child of Array.isArray(suite.suites) ? suite.suites : []) {
      if (isObject(child)) walk(child, own, depth + 1);
    }
  };
  for (const suite of raw.suites) {
    if (isObject(suite)) walk(suite, [], 0);
  }
  const errors = Array.isArray(raw.errors) ? raw.errors.filter(isObject) : [];
  if (tests.length === 0 && errors.length > 0) {
    const message = errors
      .map((e) => (typeof e.message === "string" ? cleanMessage(e.message, root, 4) : ""))
      .filter(Boolean)
      .join("\n");
    return {
      status: "error",
      summary: "テストを始められませんでした",
      tests: [{ name: "Playwright の設定・起動", status: "failed", message }],
    };
  }
  return summarizeTests(tests, errors.length > 0);
}

/** ESLint の `--format json`。読めなければ null。 */
export function parseEslintReport(
  raw: unknown,
  root: string,
): { status: StepStatus; summary: string; lint: LintFinding[] } | null {
  if (!Array.isArray(raw)) return null;
  const lint: LintFinding[] = [];
  for (const result of raw) {
    if (!isObject(result) || typeof result.filePath !== "string") continue;
    const file = relativePath(result.filePath, root);
    for (const message of Array.isArray(result.messages) ? result.messages : []) {
      if (!isObject(message)) continue;
      lint.push({
        file,
        line: typeof message.line === "number" ? message.line : 0,
        column: typeof message.column === "number" ? message.column : 0,
        ruleId: typeof message.ruleId === "string" ? message.ruleId : null,
        message: typeof message.message === "string" ? message.message : "",
        severity: message.severity === 2 ? "error" : "warning",
      });
    }
  }
  return summarizeLint(lint);
}

export function summarizeLint(lint: LintFinding[]): {
  status: StepStatus;
  summary: string;
  lint: LintFinding[];
} {
  const errors = lint.filter((f) => f.severity === "error").length;
  const warnings = lint.length - errors;
  return {
    status: errors > 0 ? "failed" : "passed",
    summary:
      errors === 0 && warnings === 0
        ? "違反はありません"
        : `エラー ${errors} 件・警告 ${warnings} 件`,
    lint,
  };
}

/** 道具の出力に絶対パスが混ざっても、課題の中にあるファイルの相対パスだけを残す。 */
function relativeToolPath(file: string, root: string): string | null {
  const rel = relativePath(file, root).replace(/^\.\//, "");
  return isSafeRelativePattern(rel) ? rel : null;
}

/** oxlint の `-f json`。読めなければ null。 */
export function parseOxlintReport(stdout: string, root: string): LintFinding[] | null {
  let raw: unknown;
  try {
    raw = JSON.parse(stdout);
  } catch {
    return null;
  }
  if (!isObject(raw) || !Array.isArray(raw.diagnostics)) return null;
  const lint: LintFinding[] = [];
  for (const diagnostic of raw.diagnostics) {
    if (
      !isObject(diagnostic) ||
      typeof diagnostic.filename !== "string" ||
      typeof diagnostic.message !== "string" ||
      (diagnostic.severity !== "error" && diagnostic.severity !== "warning")
    ) {
      return null;
    }
    const file = relativeToolPath(diagnostic.filename, root);
    if (file === null) return null;
    const label: unknown = Array.isArray(diagnostic.labels) ? diagnostic.labels[0] : undefined;
    const span = isObject(label) && isObject(label.span) ? label.span : undefined;
    lint.push({
      file,
      line: typeof span?.line === "number" ? span.line : 0,
      column: typeof span?.column === "number" ? span.column : 0,
      ruleId: typeof diagnostic.code === "string" ? diagnostic.code : null,
      message: diagnostic.message,
      severity: diagnostic.severity,
    });
  }
  return lint;
}

/** lint の設定をソース内で切り替えるコメントを指摘する。 */
export function findInlineLintConfig(source: string, file: string): LintFinding[] {
  const lint: LintFinding[] = [];
  let previous = 0;
  let line = 1;
  let column = 1;
  // 引用符で囲まれた普通の文字列を読み飛ばし、URL 中の // をコメントの始まりと誤認しない。
  const tokens =
    /"(?:[^"\\\r\n]|\\[\s\S])*"|'(?:[^'\\\r\n]|\\[\s\S])*'|(\/\/[^\r\n\u2028\u2029]*|\/\*[\s\S]*?(?:\*\/|$))/g;
  for (const token of source.matchAll(tokens)) {
    const comment = token[1];
    if (comment === undefined) continue;
    for (const directive of comment.matchAll(
      /(?<![\w-])(?:eslint|oxlint)-(?:disable|enable)(?:-next-line|-line)?(?![\w-])/g,
    )) {
      const offset = token.index + directive.index;
      const lines = source.slice(previous, offset).split(/\r\n|[\r\n\u2028\u2029]/);
      line += lines.length - 1;
      column = lines.length === 1 ? column + lines[0].length : (lines.at(-1)?.length ?? 0) + 1;
      previous = offset;
      lint.push({
        file,
        line,
        column,
        ruleId: "stella/no-inline-config",
        message:
          "規則を切るコメント (eslint-disable・oxlint-disable) は使えません。コメントを消して、指摘された書き方を直してください",
        severity: "error",
      });
    }
  }
  return lint;
}

/** Prettier の `--list-different` の出力 (整形が必要なファイルが 1 行ずつ)。 */
export function parsePrettierList(stdout: string): string[] {
  return stripAnsi(stdout)
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim().replace(/^\.\//, ""))
    .filter((line) => line.length > 0 && !line.startsWith("["));
}

/** bun fmt の一覧は 1 行に 1 パス。ファイル名の空白や角括弧もそのまま読む。 */
export function parseBunFormatList(stdout: string, root: string): string[] {
  return stripAnsi(stdout)
    .split(/\r?\n/)
    .map((file) => relativeToolPath(file, root))
    .filter((file) => file !== null);
}

const XML_ENTITY = /&(#x[0-9a-fA-F]+|#\d+|lt|gt|amp|quot|apos);/g;

/** TRX の文字参照を戻す。`&amp;lt;` は `&lt;` のまま (1 回だけ戻す)。 */
function decodeXml(text: string): string {
  return text.replace(XML_ENTITY, (all, body: string) => {
    if (body === "lt") return "<";
    if (body === "gt") return ">";
    if (body === "amp") return "&";
    if (body === "quot") return '"';
    if (body === "apos") return "'";
    const code = body.startsWith("#x")
      ? Number.parseInt(body.slice(2), 16)
      : Number.parseInt(body.slice(1), 10);
    if (!Number.isInteger(code) || code < 0 || code > 0x10ffff) return all;
    try {
      return String.fromCodePoint(code);
    } catch {
      return all;
    }
  });
}

const UNIT_TEST_RESULT = /<UnitTestResult\b([^>]*?)(?:\/>|>([\s\S]*?)<\/UnitTestResult>)/g;
const XML_ATTR = /([\w:.-]+)\s*=\s*"([^"]*)"/g;
const MESSAGE_ELEMENT = /<Message\b[^>]*>([\s\S]*?)<\/Message>/;

function xmlAttrs(raw: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  for (const match of raw.matchAll(XML_ATTR)) {
    const name = match[1];
    if (name) attrs[name] = match[2] ?? "";
  }
  return attrs;
}

function trxStatus(outcome: string): TestCaseResult["status"] {
  if (outcome === "Passed") return "passed";
  if (outcome === "NotExecuted" || outcome === "Inconclusive" || outcome === "Pending") {
    return "skipped";
  }
  return "failed";
}

const PATH_CONTINUES = /[A-Za-z0-9._~+-]/;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** 空、または区切りだけなら null。区切りは `\` と `/` のどちらでも当てる。 */
function pathRegExp(abs: string, platform: NodeJS.Platform): RegExp | null {
  const trimmed = abs.replace(/[\\/]+$/, "");
  if (trimmed.length === 0) return null;
  const parts = trimmed.split(/[\\/]+/).filter((part) => part.length > 0);
  if (parts.length === 0) return null;
  const body = parts.map(escapeRegExp).join("[\\\\/]+");
  const pattern = /^[\\/]/.test(trimmed) ? `[\\\\/]+${body}` : body;
  const flags = platform === "win32" ? "gi" : "g";
  // 後ろがパスの続き (task と task2) なら当てない。日本語や空白は区切りにする。
  return new RegExp(`${pattern}(?:([\\\\/]+)|(?![A-Za-z0-9._~+-]))`, flags);
}

function replaceAbs(
  text: string,
  abs: string,
  platform: NodeJS.Platform,
  mode: "root" | "home",
): string {
  const re = pathRegExp(abs, platform);
  if (!re) return text;
  let out = "";
  let last = 0;
  for (const match of text.matchAll(re)) {
    const index = match.index;
    if (index === undefined) continue;
    const found = match[0];
    const sep = match[1];
    const next = text[index + found.length];
    const continues = sep !== undefined && next !== undefined && PATH_CONTINUES.test(next);
    out += text.slice(last, index);
    if (continues && sep) out += mode === "root" ? "" : `~${sep}`;
    else out += mode === "root" ? "." : "~";
    last = index + found.length;
  }
  return out + text.slice(last);
}

/**
 * 提出に残る文字列から、課題フォルダーとホームの絶対パスを外す。
 * 課題フォルダーの中は相対パス、課題フォルダーそのものは `.`、ホームは `~`。
 * Windows は大文字小文字を区別せず、`\` と `/` のどちらも当てる。空の root・home は何もしない。
 */
export function redactLocalPaths(
  text: string,
  options: { root: string; home: string; platform: NodeJS.Platform },
): string {
  const { root, home, platform } = options;
  return replaceAbs(replaceAbs(text, root, platform, "root"), home, platform, "home");
}

/**
 * `dotnet test` の TRX (VSTest の XML)。`<TestRun` が無ければ null。
 * テストが 1 件も無ければ空配列 (0 件は呼び出し側が環境の問題にする)。
 * 失敗メッセージは `<Message>` だけを使い、StackTrace と xUnit の RunInfo は読まない。
 * 第 2 引数があるときは、テスト名と失敗メッセージの絶対パスを外す。
 */
export function parseTrxReport(
  xml: string,
  redact?: { root: string; home: string; platform: NodeJS.Platform },
): TestCaseResult[] | null {
  if (!xml.includes("<TestRun")) return null;
  const clean = (value: string) => (redact ? redactLocalPaths(value, redact) : value);
  const tests: TestCaseResult[] = [];
  for (const match of xml.matchAll(UNIT_TEST_RESULT)) {
    const attrs = xmlAttrs(match[1] ?? "");
    const testName = attrs.testName;
    const outcome = attrs.outcome;
    if (!testName || !outcome) continue;
    const status = trxStatus(outcome);
    const body = match[2];
    let message: string | undefined;
    if (status === "failed" && body) {
      const found = MESSAGE_ELEMENT.exec(body);
      if (found?.[1]) {
        const text = clean(decodeXml(found[1]).replace(/\r\n/g, "\n").trim()).slice(0, 2000);
        if (text) message = text;
      }
    }
    tests.push({
      name: clean(decodeXml(testName)),
      status,
      ...(message ? { message } : {}),
    });
  }
  return tests;
}

const MSBUILD_ERROR =
  /^\s*(.+?)\((\d+),(\d+)(?:,\d+,\d+)?\)\s*:\s*error\s+([A-Z]{2,}\d+)\s*:\s*(.*?)(?:\s+\[[^\]]*\])?\s*$/;

/**
 * MSBuild の `error` 行 (warning は読まない)。課題フォルダーの中は相対パスにし、
 * 外のファイルはファイル名だけにする。結果は提出で LMS に送られるので、
 * 受講者のユーザー名を含む絶対パスを残さない。
 */
export function parseMsbuildDiagnostics(
  output: string,
  root: string,
  platform: NodeJS.Platform,
): LintFinding[] {
  const findings: LintFinding[] = [];
  const seen = new Set<string>();
  for (const line of output.split(/\r?\n/)) {
    const match = MSBUILD_ERROR.exec(line);
    if (!match) continue;
    const file = msbuildFile(match[1] ?? "", root, platform);
    const finding: LintFinding = {
      file,
      line: Number(match[2]),
      column: Number(match[3]),
      ruleId: match[4] ?? "",
      message: (match[5] ?? "").trim(),
      severity: "error",
    };
    const key = [finding.file, finding.line, finding.column, finding.ruleId, finding.message].join(
      "\0",
    );
    if (seen.has(key)) continue;
    seen.add(key);
    findings.push(finding);
  }
  return findings;
}

const TSC_DIAGNOSTIC = /^(.+?)\((\d+),(\d+)\): error (TS\d+): (.*)$/;
const TSC_MESSAGE_MAX = 2000;

/**
 * tsc (`--pretty false`) の `error TS` 行。warning と、位置の無い設定の誤りは読まない。
 * 直後の空白で始まる行は、そのエラーの説明として message につなぐ (2000 文字まで)。
 * パスは MSBuild と同じく、課題フォルダーの中は相対パス、外はファイル名だけにする。
 */
export function parseTscDiagnostics(
  output: string,
  root: string,
  platform: NodeJS.Platform,
): LintFinding[] {
  const findings: LintFinding[] = [];
  const seen = new Set<string>();
  let current: LintFinding | null = null;

  const finish = () => {
    if (!current) return;
    const finding: LintFinding = {
      ...current,
      message: current.message.slice(0, TSC_MESSAGE_MAX),
    };
    current = null;
    const key = [finding.file, finding.line, finding.column, finding.ruleId, finding.message].join(
      "\0",
    );
    if (seen.has(key)) return;
    seen.add(key);
    findings.push(finding);
  };

  for (const line of output.split(/\r?\n/)) {
    // 診断の直後に字下げされた説明が続く。位置の行そのものは字下げされない。
    if (current && /^\s/.test(line)) {
      const extra = line.trim();
      if (extra) current.message = `${current.message}\n${extra}`;
      continue;
    }
    const match = TSC_DIAGNOSTIC.exec(line);
    if (match) {
      finish();
      current = {
        file: msbuildFile(match[1] ?? "", root, platform),
        line: Number(match[2]),
        column: Number(match[3]),
        ruleId: match[4] ?? "",
        message: (match[5] ?? "").trim(),
        severity: "error",
      };
      continue;
    }
    finish();
  }
  finish();
  return findings;
}

function msbuildFile(file: string, root: string, platform: NodeJS.Platform): string {
  const p = platform === "win32" ? path.win32 : path.posix;
  const normalized = p.normalize(file);
  if (!p.isAbsolute(normalized)) {
    const rel = normalized.split(/[/\\]/).join("/");
    return rel.startsWith("../") || rel === ".." ? p.basename(normalized) : rel;
  }
  const base = p.normalize(root).replace(/[\\/]+$/, "");
  const fold = (value: string) => (platform === "win32" ? value.toLowerCase() : value);
  const prefix = `${fold(base)}${p.sep}`;
  if (!fold(normalized).startsWith(prefix)) return p.basename(normalized);
  return normalized
    .slice(base.length)
    .replace(/^[/\\]+/, "")
    .split(/[/\\]/)
    .join("/");
}
