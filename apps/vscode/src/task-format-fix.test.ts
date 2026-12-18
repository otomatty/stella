import type { TaskManifest } from "@stella/shared/tasks/manifest";
import type {
  CodeAction,
  CodeActionProvider,
  Diagnostic,
  ExtensionContext,
  TextDocument,
} from "vscode";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  provider: undefined as CodeActionProvider | undefined,
  loadTask: vi.fn(),
  formatTaskText: vi.fn(),
  openTextDocument: vi.fn(),
  applyEdit: vi.fn(),
  showTextDocument: vi.fn(),
  showErrorMessage: vi.fn(),
  showInformationMessage: vi.fn(),
  executeCommand: vi.fn(),
  waitForPreparation: vi.fn(),
  withProgress: vi.fn(),
  edits: [] as { uri: unknown; range: unknown; text: string }[],
}));

vi.mock("vscode", () => ({
  EventEmitter: class<T> {
    private listeners = new Set<(value: T) => void>();
    event = (listener: (value: T) => void) => {
      this.listeners.add(listener);
      return { dispose: () => this.listeners.delete(listener) };
    };
    fire(value: T) {
      for (const listener of this.listeners) listener(value);
    }
    dispose() {
      this.listeners.clear();
    }
  },
  Uri: { file: (fsPath: string) => ({ fsPath, scheme: "file" }) },
  Range: class {
    constructor(
      public startLine: number,
      public startCharacter: number,
      public endLine: number,
      public endCharacter: number,
    ) {}
  },
  WorkspaceEdit: class {
    replace(uri: unknown, range: unknown, text: string) {
      state.edits.push({ uri, range, text });
    }
  },
  CodeAction: class {
    diagnostics?: readonly Diagnostic[];
    command?: unknown;
    isPreferred?: boolean;
    constructor(
      public title: string,
      public kind: unknown,
    ) {}
  },
  CodeActionKind: { QuickFix: { value: "quickfix" } },
  languages: {
    registerCodeActionsProvider: (
      _selector: unknown,
      provider: CodeActionProvider,
      _metadata: unknown,
    ) => {
      state.provider = provider;
      return { dispose: vi.fn() };
    },
  },
  workspace: {
    openTextDocument: state.openTextDocument,
    applyEdit: state.applyEdit,
  },
  window: {
    activeTextEditor: undefined as { document: unknown } | undefined,
    showTextDocument: state.showTextDocument,
    showErrorMessage: state.showErrorMessage,
    showInformationMessage: state.showInformationMessage,
    withProgress: state.withProgress,
  },
  ProgressLocation: { Notification: 15 },
  commands: { executeCommand: state.executeCommand },
}));

vi.mock("./task-prepare.js", () => ({
  waitForTaskPreparation: state.waitForPreparation,
}));

vi.mock("./runner/run-task.js", () => ({
  loadTask: state.loadTask,
  formatTaskText: state.formatTaskText,
}));

import * as vscode from "vscode";
import { fixTaskFormatting, registerTaskFormatFix } from "./task-format-fix.js";
import { setTaskBusy, taskBusy } from "./task-run-events.js";

const root = "/workspace/q01";
const file = "src/q01.ts";
const uri = { fsPath: `${root}/${file}`, scheme: "file" };
const sharedTools = { storageDir: "/storage", bunResourcesDir: "/bun" };
const manifest: TaskManifest = {
  schemaVersion: 1,
  problems: [{ id: "q01", title: "問題" }],
  id: "course/unit/q01",
  title: "課題",
  kind: "basic",
  runner: "ts-test",
  submit: { files: ["src/*.ts"] },
  protected: [],
  checks: { lint: true, format: true },
};

function document(text: string): TextDocument {
  const doc = {
    uri,
    isDirty: false,
    lineCount: text.split("\n").length,
    getText: () => text,
  };
  return doc as unknown as TextDocument;
}

/** busy の setContext を除いた、保存コマンドの呼び出し。 */
function saveCalls() {
  return state.executeCommand.mock.calls.filter(
    ([command]) => command === "workbench.action.files.saveWithoutFormatting",
  );
}

/** 開いた文書を、表示するとアクティブになり、保存すると dirty でなくなるものにする。 */
function openDocument(text: string): TextDocument {
  const doc = document(text);
  state.openTextDocument.mockResolvedValue(doc);
  state.showTextDocument.mockImplementation(async () => {
    (vscode.window as { activeTextEditor?: unknown }).activeTextEditor = {
      document: doc,
    };
  });
  return doc;
}

function diagnostic(source: string): Diagnostic {
  return { source, message: "指摘" } as Diagnostic;
}

let context: ExtensionContext;

beforeEach(() => {
  vi.clearAllMocks();
  state.edits = [];
  state.provider = undefined;
  setTaskBusy(undefined);
  context = { subscriptions: [] } as unknown as ExtensionContext;
  state.loadTask.mockResolvedValue({
    ok: true,
    root,
    manifest,
    manifestSha256: "hash",
  });
  state.waitForPreparation.mockReturnValue(undefined);
  state.withProgress.mockImplementation(
    async (_options: unknown, task: (progress: unknown, token: unknown) => Promise<unknown>) =>
      task({ report: vi.fn() }, { onCancellationRequested: vi.fn() }),
  );
  openDocument("const x = 1  ;\n");
  state.applyEdit.mockResolvedValue(true);
  state.executeCommand.mockResolvedValue(undefined);
});

afterEach(() => {
  for (const item of context.subscriptions) item.dispose();
  setTaskBusy(undefined);
});

describe("registerTaskFormatFix", () => {
  it("整形の診断があるときだけ QuickFix を出す", () => {
    registerTaskFormatFix(context);
    expect(state.provider).toBeDefined();
    const format = diagnostic("STELLA (整形)");
    const lint = diagnostic("STELLA (lint)");
    const doc = { uri } as TextDocument;
    const range = {} as never;
    const token = {} as never;
    const none = state.provider?.provideCodeActions?.(
      doc,
      range,
      { diagnostics: [lint], only: undefined, triggerKind: 1 },
      token,
    );
    expect(none).toEqual([]);
    const actions = state.provider?.provideCodeActions?.(
      doc,
      range,
      { diagnostics: [lint, format], only: undefined, triggerKind: 1 },
      token,
    ) as CodeAction[];
    expect(actions).toHaveLength(1);
    expect(actions[0]).toMatchObject({
      title: "STELLA: 確認と同じ道具で整形して直す",
      isPreferred: true,
      diagnostics: [format],
      command: {
        command: "stella.formatWithChecker",
        arguments: [uri],
      },
    });
  });
});

describe("fixTaskFormatting", () => {
  it("確認と同じ道具で整形し、文書を置き換えて保存する", async () => {
    state.formatTaskText.mockResolvedValue({
      ok: true,
      text: "const x = 1;\n",
    });
    await fixTaskFormatting({ root, file, sharedTools });
    expect(state.formatTaskText).toHaveBeenCalledExactlyOnceWith({
      root,
      manifest,
      sharedTools,
      file,
      text: "const x = 1  ;\n",
    });
    expect(state.edits).toEqual([
      {
        uri,
        range: expect.objectContaining({ startLine: 0, endLine: 2 }),
        text: "const x = 1;\n",
      },
    ]);
    expect(state.applyEdit).toHaveBeenCalledOnce();
    expect(state.showTextDocument).toHaveBeenCalledOnce();
    expect(saveCalls()).toHaveLength(1);
    expect(state.showInformationMessage).toHaveBeenCalledExactlyOnceWith(
      "確認と同じ道具で整形しました。「もう一度 確認して提出」を押してください",
    );
  });

  it("整形後が同じなら知らせるだけで置き換えない", async () => {
    state.formatTaskText.mockResolvedValue({
      ok: true,
      text: "const x = 1  ;\n",
    });
    await fixTaskFormatting({ root, file, sharedTools });
    expect(state.applyEdit).not.toHaveBeenCalled();
    expect(saveCalls()).toHaveLength(0);
    expect(state.showInformationMessage).toHaveBeenCalledExactlyOnceWith(
      "整形済みです。「確認して提出」をもう一度押してください",
    );
  });

  it("整形に失敗したらエラーを出す", async () => {
    state.formatTaskText.mockResolvedValue({
      ok: false,
      summary: "構文の誤りがあるため、整形を確かめられませんでした。エラーの行を直してください",
    });
    await fixTaskFormatting({ root, file, sharedTools });
    expect(state.applyEdit).not.toHaveBeenCalled();
    expect(state.showErrorMessage).toHaveBeenCalledExactlyOnceWith(
      "構文の誤りがあるため、整形を確かめられませんでした。エラーの行を直してください",
    );
  });

  it("確認・提出の実行中は何もしない", async () => {
    setTaskBusy("check");
    await fixTaskFormatting({ root, file, sharedTools });
    expect(state.loadTask).not.toHaveBeenCalled();
    expect(state.formatTaskText).not.toHaveBeenCalled();
    expect(state.showInformationMessage).toHaveBeenCalledExactlyOnceWith(
      "確認が終わってから押してください",
    );
  });

  it("整形のあいだは busy を format にし、終わると戻す", async () => {
    const seen: (string | undefined)[] = [];
    state.formatTaskText.mockImplementation(async () => {
      seen.push(taskBusy());
      return { ok: true, text: "const x = 1  ;\n" };
    });
    await fixTaskFormatting({ root, file, sharedTools });
    expect(seen).toEqual(["format"]);
    expect(taskBusy()).toBeUndefined();
    // 失敗しても戻す
    state.formatTaskText.mockRejectedValue(new Error("boom"));
    await expect(fixTaskFormatting({ root, file, sharedTools })).rejects.toThrow("boom");
    expect(taskBusy()).toBeUndefined();
  });

  it("整形中は、もう一度押しても何もしない", async () => {
    setTaskBusy("format");
    await fixTaskFormatting({ root, file, sharedTools });
    expect(state.formatTaskText).not.toHaveBeenCalled();
    expect(taskBusy()).toBe("format");
  });

  it("依存の準備が終わってから整形する", async () => {
    const order: string[] = [];
    state.waitForPreparation.mockImplementation(() =>
      Promise.resolve().then(() => void order.push("prepared")),
    );
    state.loadTask.mockImplementation(async () => {
      order.push("load");
      return { ok: true, root, manifest, manifestSha256: "hash" };
    });
    state.formatTaskText.mockImplementation(async () => {
      order.push("format");
      return { ok: true, text: "const x = 1  ;\n" };
    });
    await fixTaskFormatting({ root, file, sharedTools });
    expect(order).toEqual(["prepared", "load", "format"]);
    expect(state.waitForPreparation).toHaveBeenCalledWith(root, expect.any(AbortSignal));
  });

  it("整形中に文書が変わったら置き換えずに知らせる", async () => {
    let text = "const x = 1  ;\n";
    const doc = {
      ...document(text),
      getText: () => text,
    } as unknown as TextDocument;
    state.openTextDocument.mockResolvedValue(doc);
    state.formatTaskText.mockImplementation(async () => {
      text = "const y = 2;\n";
      return { ok: true, text: "const x = 1;\n" };
    });
    await fixTaskFormatting({ root, file, sharedTools });
    expect(state.applyEdit).not.toHaveBeenCalled();
    expect(state.showErrorMessage).toHaveBeenCalledExactlyOnceWith(
      "整形中にファイルが変わりました。もう一度押してください",
    );
  });

  it("アクティブなエディターが対象でなければ保存せず知らせる", async () => {
    state.formatTaskText.mockResolvedValue({
      ok: true,
      text: "const x = 1;\n",
    });
    state.showTextDocument.mockImplementation(async () => {
      (vscode.window as { activeTextEditor?: unknown }).activeTextEditor = {
        document: {},
      };
    });
    await fixTaskFormatting({ root, file, sharedTools });
    expect(saveCalls()).toHaveLength(0);
    expect(state.showErrorMessage).toHaveBeenCalledExactlyOnceWith(
      "保存できませんでした。保存してから「確認して提出」を押してください",
    );
    expect(state.showInformationMessage).not.toHaveBeenCalled();
  });

  it("保存後も dirty なら成功を出さず知らせる", async () => {
    const doc = openDocument("const x = 1  ;\n");
    (doc as { isDirty: boolean }).isDirty = true;
    state.formatTaskText.mockResolvedValue({
      ok: true,
      text: "const x = 1;\n",
    });
    await fixTaskFormatting({ root, file, sharedTools });
    expect(saveCalls()).toHaveLength(1);
    expect(state.showErrorMessage).toHaveBeenCalledExactlyOnceWith(
      "保存できませんでした。保存してから「確認して提出」を押してください",
    );
    expect(state.showInformationMessage).not.toHaveBeenCalled();
  });

  it("準備中は進み具合を出し、取り消されたら整形も保存もしない", async () => {
    state.waitForPreparation.mockReturnValue(Promise.resolve());
    state.withProgress.mockImplementation(
      async (_options: unknown, task: (progress: unknown, token: unknown) => Promise<unknown>) => {
        let cancel: (() => void) | undefined;
        const token = {
          onCancellationRequested: (listener: () => void) => {
            cancel = listener;
          },
        };
        const running = task({ report: vi.fn() }, token);
        cancel?.();
        return running;
      },
    );
    await fixTaskFormatting({ root, file, sharedTools });
    expect(state.withProgress).toHaveBeenCalledOnce();
    expect(state.withProgress.mock.calls[0]?.[0]).toMatchObject({
      location: 15,
      cancellable: true,
    });
    expect(state.loadTask).not.toHaveBeenCalled();
    expect(state.formatTaskText).not.toHaveBeenCalled();
    expect(state.applyEdit).not.toHaveBeenCalled();
    expect(saveCalls()).toHaveLength(0);
    expect(taskBusy()).toBeUndefined();
  });

  it("準備が無ければ進み具合を出さず、従来どおり整形する", async () => {
    state.formatTaskText.mockResolvedValue({ ok: true, text: "const x = 1;\n" });
    await fixTaskFormatting({ root, file, sharedTools });
    expect(state.withProgress).not.toHaveBeenCalled();
    expect(state.formatTaskText).toHaveBeenCalledOnce();
    expect(saveCalls()).toHaveLength(1);
  });
});
