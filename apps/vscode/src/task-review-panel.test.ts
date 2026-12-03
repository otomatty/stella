import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  handlers: new Map<string, (...args: unknown[]) => Promise<void> | void>(),
  folders: [] as string[],
  html: [] as string[],
  /** 拡張の接続が変わったときのリスナー (`onDidChangeAuthSession`)。 */
  authListeners: [] as (() => void)[],
  /** 接続の世代 (`authSession()`)。 */
  session: 0,
  /** 開いたレビューのパネル。閉じたかを見る。 */
  panels: [] as { disposed: boolean }[],
}));
const mocks = vi.hoisted(() => ({
  apiRequest: vi.fn(),
  executeCommand: vi.fn(),
  showErrorMessage: vi.fn(),
}));

vi.mock("vscode", () => ({
  EventEmitter: class {
    event = vi.fn();
    fire = vi.fn();
    dispose = vi.fn();
  },
  Uri: {
    file: (fsPath: string) => ({ scheme: "file", fsPath }),
  },
  ViewColumn: { Beside: 2 },
  window: {
    get activeTextEditor() {
      return undefined;
    },
    createWebviewPanel: () => {
      const onDispose: (() => void)[] = [];
      const record = { disposed: false };
      state.panels.push(record);
      const panel = {
        title: "",
        reveal: vi.fn(),
        onDidDispose: (listener: () => void) => {
          onDispose.push(listener);
          return { dispose: vi.fn() };
        },
        dispose: () => {
          record.disposed = true;
          for (const listener of onDispose) listener();
        },
        webview: {
          set html(value: string) {
            state.html.push(value);
          },
        },
      };
      return panel;
    },
    showErrorMessage: mocks.showErrorMessage,
    showInformationMessage: vi.fn(),
  },
  workspace: {
    get workspaceFolders() {
      return state.folders.map((fsPath) => ({ uri: { fsPath } }));
    },
  },
  commands: {
    registerCommand: (id: string, handler: (...args: unknown[]) => Promise<void> | void) => {
      state.handlers.set(id, handler);
      return { dispose: vi.fn() };
    },
    executeCommand: mocks.executeCommand,
  },
}));
vi.mock("./api.js", () => ({ apiRequest: mocks.apiRequest, apiSession: () => state.session }));
vi.mock("./auth.js", () => ({
  authSession: () => state.session,
  AuthSessionChanged: class extends Error {},
  onDidChangeAuthSession: (listener: () => void) => {
    state.authListeners.push(listener);
    return { dispose: vi.fn() };
  },
}));
/** 接続を切り替える (auth.ts と同じく、世代を進めてから同期的に知らせる)。 */
function switchLearner(): void {
  state.session += 1;
  for (const listener of state.authListeners) listener();
}

const { buildTaskReviewHtml, registerTaskReviewPanel } = await import("./task-review-panel.js");

const TASK_ID = "dev-env-basics/u02-first-task/q01-first-page";
/** 配布記録 (`.stella/distribution.json`) の版。 */
const HASH = "a".repeat(64);
const MANIFEST = {
  schemaVersion: 1 as const,
  id: TASK_ID,
  title: "最初のページを作る",
  kind: "basic" as const,
  runner: "static-preview" as const,
  submit: { files: ["index.html"] },
  checks: { lint: false, format: false },
  protected: [],
};
const REVIEW_STATUS = { status: "resubmit" as const, latestSubmission: { id: "s1" } };

describe("buildTaskReviewHtml", () => {
  it("レビューの結果は判定・総評・採用した指摘・AI の所見を文字として出す", () => {
    const html = buildTaskReviewHtml(MANIFEST.title, "/work/q01", MANIFEST, REVIEW_STATUS, {
      attempt: 2,
      submitted_at: "2026-10-05T00:00:00Z",
      verdict: "resubmit",
      review_notes: "<i>見出しを確認</i>",
      ai_suggestions: [
        { line: 3, body: "h1 は 1 つに", adopted: true },
        { line: 4, body: "採用しなかった指摘", adopted: false },
      ],
      ai_feedback: {
        message: "よくできています",
        goodPoints: ["保存した"],
        nextSteps: ["見出しを確かめる"],
        findings: [
          { file: "index.html", startLine: 1, endLine: 2, severity: "minor", comment: "<x>" },
        ],
      },
    });
    expect(html).toContain("2 回目の提出: 再提出");
    expect(html).toContain("&lt;i&gt;見出しを確認&lt;/i&gt;");
    expect(html).toContain("3 行目: h1 は 1 つに");
    expect(html).not.toContain("採用しなかった指摘");
    expect(html).toContain("index.html:1-2");
    expect(html).toContain("&lt;x&gt;");
  });

  it("AI の再提出の補足は見出しとエスケープした本文を出す", () => {
    const html = buildTaskReviewHtml(MANIFEST.title, "/work/q01", MANIFEST, REVIEW_STATUS, {
      attempt: 2,
      submitted_at: "2026-10-05T00:00:00Z",
      verdict: "resubmit",
      review_notes: "",
      ai_suggestions: [],
      ai_feedback: {
        verdict: "resubmit",
        message: "",
        goodPoints: [],
        nextSteps: [],
        findings: [],
        notes: ["<b>段落を分ける</b>", "文を短くする"],
      },
    });
    expect(html).toContain(
      "<p>あわせて直すと良いところ</p><ul><li>&lt;b&gt;段落を分ける&lt;/b&gt;</li><li>文を短くする</li></ul>",
    );
  });
});

describe("課題パネルのコマンド", () => {
  let root: string;
  beforeEach(async () => {
    vi.clearAllMocks();
    mocks.apiRequest.mockReset();
    state.handlers.clear();
    state.html = [];
    state.authListeners = [];
    root = await mkdtemp(path.join(tmpdir(), "stella-review-"));
    await mkdir(path.join(root, ".stella"), { recursive: true });
    await writeFile(
      path.join(root, ".stella", "task.json"),
      JSON.stringify({
        schemaVersion: 1,
        id: TASK_ID,
        title: "最初のページを作る",
        kind: "basic",
        runner: "static-preview",
        submit: { files: ["index.html"] },
        static: { checks: [{ type: "html-document", path: "index.html" }] },
      }),
    );
    await writeFile(
      path.join(root, ".stella", "distribution.json"),
      JSON.stringify({ taskId: TASK_ID, contentHash: HASH }),
    );
    await writeFile(path.join(root, "index.html"), "<h1>ここを変更します</h1>");
    state.folders = [root];
    registerTaskReviewPanel({ subscriptions: [] } as never);
  });
  const run = (id: string, ...args: unknown[]) => state.handlers.get(id)?.(...args);

  it("レビューの取得中に接続が変われば、前の受講者の所見を描かない", async () => {
    let reply: (value: unknown) => void = () => undefined;
    mocks.apiRequest.mockResolvedValueOnce(REVIEW_STATUS).mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          reply = resolve;
        }),
    );
    const reading = run("stella.showTaskReview", root);
    await vi.waitFor(() => expect(mocks.apiRequest).toHaveBeenCalledTimes(2));
    switchLearner();
    reply({ row: { review_notes: "PREVIOUS_LEARNER_REVIEW" } });
    await reading;
    expect(state.panels).toHaveLength(0);
    expect(state.html).toEqual([]);
  });

  it("ワークスペースの外・配布記録の無い課題フォルダーは受け付けない", async () => {
    await run("stella.showTaskReview", path.join(tmpdir(), "elsewhere"));
    expect(mocks.showErrorMessage).toHaveBeenLastCalledWith(
      expect.stringContaining("ワークスペースの中の課題フォルダー"),
    );
    await writeFile(path.join(root, ".stella", "distribution.json"), "");
    await run("stella.showTaskReview", root);
    expect(mocks.apiRequest).not.toHaveBeenCalled();
  });
});
