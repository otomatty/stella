/**
 * 接続の切り替えと課題パネルの競合 (#36)。拡張の本物の AuthStore と API クライアントを通し、
 * 受講者の切り替えの途中で、前の受講者の操作が新しい受講者の名前で送られないことを確かめる。
 */
import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  handlers: new Map<string, (...args: unknown[]) => Promise<void> | void>(),
  folders: [] as string[],
  html: [] as string[],
}));

vi.mock("vscode", () => {
  class EventEmitter<T> {
    private listeners: ((value: T) => void)[] = [];
    event = (listener: (value: T) => void) => {
      this.listeners.push(listener);
      return { dispose: () => undefined };
    };
    fire = (value: T) => {
      for (const listener of [...this.listeners]) listener(value);
    };
    dispose = () => {
      this.listeners = [];
    };
  }
  return {
    EventEmitter,
    Uri: {
      file: (fsPath: string) => ({ scheme: "file", fsPath }),
    },
    ViewColumn: { Beside: 2 },
    window: {
      activeTextEditor: undefined,
      createWebviewPanel: () => ({
        title: "",
        reveal: () => undefined,
        onDidDispose: () => ({ dispose: () => undefined }),
        dispose: () => undefined,
        webview: {
          set html(value: string) {
            state.html.push(value);
          },
        },
      }),
      showErrorMessage: vi.fn(),
      showInformationMessage: vi.fn(),
    },
    workspace: {
      get workspaceFolders() {
        return state.folders.map((fsPath) => ({ uri: { fsPath } }));
      },
      getConfiguration: () => ({ inspect: () => undefined }),
    },
    commands: {
      registerCommand: (id: string, handler: (...args: unknown[]) => Promise<void> | void) => {
        state.handlers.set(id, handler);
        return { dispose: () => undefined };
      },
      executeCommand: vi.fn(),
    },
  };
});

const { AuthStore } = await import("./auth.js");
const { initApi } = await import("./api.js");
const { registerTaskReviewPanel } = await import("./task-review-panel.js");

const TASK_ID = "dev-env-basics/u02-first-task/q01-first-page";
const HASH = "a".repeat(64);
function secretStorage(token: string) {
  const values = new Map([["stella.accessToken", token]]);
  let releaseDelete: () => void = () => undefined;
  let holdDelete = false;
  return {
    values,
    hold() {
      holdDelete = true;
    },
    release() {
      holdDelete = false;
      releaseDelete();
    },
    storage: {
      onDidChange: () => ({ dispose: () => undefined }),
      get: async (key: string) => values.get(key),
      store: async (key: string, value: string) => {
        values.set(key, value);
      },
      delete: (key: string) =>
        new Promise<void>((resolve) => {
          const done = () => {
            values.delete(key);
            resolve();
          };
          if (holdDelete) releaseDelete = done;
          else done();
        }),
    },
  };
}

const fetchMock = vi.fn<typeof fetch>();
const tokensOf = (url: string) =>
  fetchMock.mock.calls
    .filter(([input]) => String(input).includes(url))
    .map(([, init]) => new Headers(init?.headers).get("Authorization"));

describe("接続の切り替えと課題パネル (本物の AuthStore と API クライアント)", () => {
  let root: string;
  let secrets: ReturnType<typeof secretStorage>;
  let store: InstanceType<typeof AuthStore>;
  beforeEach(async () => {
    state.handlers.clear();
    state.html = [];
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
    root = await mkdtemp(path.join(tmpdir(), "stella-review-auth-"));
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
    state.folders = [root];
    secrets = secretStorage("OLD-TOKEN");
    store = new AuthStore(secrets.storage as never);
    initApi(store, () => "https://stella.saedgewell.workers.dev");
    registerTaskReviewPanel({ subscriptions: [] } as never);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("切り替えの途中 (古いキーの削除を待つ間) の開く操作を、新しい受講者のトークンで送らない", async () => {
    fetchMock.mockImplementation(async () =>
      Response.json({ status: "not-started", latestSubmission: null }),
    );
    // 前の受講者がレビューを開こうとした直後に、別の受講者が接続し始める。
    const opening = state.handlers.get("stella.showTaskReview")?.(root);
    secrets.hold();
    const switching = store.setToken("NEW-TOKEN");
    await opening;
    expect(tokensOf("/api/tasks/review-status")).not.toContain("Bearer NEW-TOKEN");
    secrets.release();
    await switching;
    // 切り替えのあとに始めた操作は、新しい受講者のトークンで送る。
    await state.handlers.get("stella.showTaskReview")?.(root);
    expect(tokensOf("/api/tasks/review-status")).toEqual(["Bearer NEW-TOKEN"]);
  });
});
