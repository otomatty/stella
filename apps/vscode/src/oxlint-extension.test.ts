import { beforeEach, describe, expect, it, vi } from "vitest";

const vscode = vi.hoisted(() => ({
  getExtension: vi.fn(),
  showInformationMessage: vi.fn(),
  showWarningMessage: vi.fn(),
  executeCommand: vi.fn(),
  getCommands: vi.fn(),
  getConfiguration: vi.fn(),
  inspect: vi.fn(),
  update: vi.fn(),
  withProgress: vi.fn(),
  trusted: true,
  prepare: vi.fn(),
}));

vi.mock("vscode", () => ({
  extensions: { getExtension: vscode.getExtension },
  window: {
    showInformationMessage: vscode.showInformationMessage,
    showWarningMessage: vscode.showWarningMessage,
    withProgress: vscode.withProgress,
  },
  commands: { executeCommand: vscode.executeCommand, getCommands: vscode.getCommands },
  workspace: {
    get isTrusted() {
      return vscode.trusted;
    },
    getConfiguration: vscode.getConfiguration,
  },
  ConfigurationTarget: { Global: 1 },
  ProgressLocation: { Notification: 15 },
}));

vi.mock("./runner/shared-tools.js", () => ({ prepareSharedTsgolint: vscode.prepare }));
vi.mock("./runner/toolchain.js", () => ({
  findExecutable: async () => "/node",
  resolveNpm: async () => ({ file: "/node", prefixArgs: ["/npm-cli.js"] }),
}));

const manifest = {
  toolchain: 2,
  checks: { lint: true, format: false },
  runner: "node-test",
} as const;
const typescript = { ...manifest, runner: "ts-test" } as const;
const location = { storageDir: "/storage", extensionPath: "/extension" };
const newPath = "/storage/tools/tsgolint-7.0.2007/hash/tsgolint";
const oldPath = "/storage/tools/tsgolint-7.0.2006/hash/tsgolint";
const settings = new Map<string, unknown>();
const saved = new Map<string, unknown>();
const state = {
  get: <T>(key: string) => saved.get(key) as T | undefined,
  update: vi.fn(async (key: string, value: unknown) => {
    saved.set(key, value);
  }),
};
async function loadPrompt() {
  const { suggestOxlintExtension } = await import("./oxlint-extension.js");
  return (task: Parameters<typeof suggestOxlintExtension>[0], store: typeof state) =>
    suggestOxlintExtension(task, store, location);
}

beforeEach(() => {
  vi.resetModules();
  vi.resetAllMocks();
  saved.clear();
  settings.clear();
  vscode.trusted = true;
  vscode.getCommands.mockResolvedValue([]);
  vscode.getConfiguration.mockReturnValue({ inspect: vscode.inspect, update: vscode.update });
  vscode.inspect.mockImplementation((key: string) => ({ globalValue: settings.get(key) }));
  vscode.update.mockImplementation(async (key: string, value: unknown) => {
    settings.set(key, value);
  });
  vscode.withProgress.mockImplementation(async (_options, task: () => Promise<string>) => task());
  vscode.prepare.mockResolvedValue(newPath);
});

describe("oxlint 拡張の案内", () => {
  it("toolchain の指定がない課題と lint を使わない課題では案内しない", async () => {
    const suggest = await loadPrompt();
    await suggest({ checks: manifest.checks, runner: manifest.runner }, state);
    await suggest({ ...manifest, checks: { lint: false, format: true } }, state);
    expect(vscode.showInformationMessage).not.toHaveBeenCalled();
  });

  it("oxlint 拡張が入っていれば案内しない", async () => {
    vscode.getExtension.mockReturnValue({});
    await (await loadPrompt())(manifest, state);
    expect(vscode.getExtension).toHaveBeenCalledWith("oxc.oxc-vscode");
    expect(vscode.showInformationMessage).not.toHaveBeenCalled();
  });

  it("閉じたあとは同じ起動中には出さず、次の起動でまた案内する", async () => {
    const suggest = await loadPrompt();
    await Promise.all([suggest(manifest, state), suggest(manifest, state)]);
    expect(vscode.showInformationMessage).toHaveBeenCalledExactlyOnceWith(
      expect.stringContaining("入力中に lint (oxlint) の指摘を表示"),
      "入れる",
      "今後表示しない",
    );
    expect(state.update).not.toHaveBeenCalled();
    expect(vscode.executeCommand).not.toHaveBeenCalled();

    vi.resetModules();
    await (await loadPrompt())(manifest, state);
    expect(vscode.showInformationMessage).toHaveBeenCalledTimes(2);
  });

  it("「今後表示しない」を選ぶと次の起動でも案内しない", async () => {
    vscode.showInformationMessage.mockResolvedValueOnce("今後表示しない");
    await (await loadPrompt())(manifest, state);
    expect(state.update).toHaveBeenCalledTimes(1);
    expect(vscode.executeCommand).not.toHaveBeenCalled();

    vi.resetModules();
    await (await loadPrompt())(manifest, state);
    expect(vscode.showInformationMessage).toHaveBeenCalledTimes(1);
  });

  it("「入れる」を選ぶとインストールして結果を知らせる", async () => {
    vscode.showInformationMessage.mockResolvedValueOnce("入れる");
    await (await loadPrompt())(manifest, state);
    expect(vscode.executeCommand).toHaveBeenCalledExactlyOnceWith(
      "workbench.extensions.installExtension",
      "oxc.oxc-vscode",
    );
    expect(vscode.showInformationMessage).toHaveBeenLastCalledWith("oxlint の拡張を入れました");
  });

  it("インストールに失敗したら案内し、選ぶと拡張機能ビューで ID を検索する", async () => {
    vscode.showInformationMessage.mockResolvedValueOnce("入れる");
    vscode.executeCommand.mockRejectedValueOnce(new Error("オフライン"));
    vscode.showWarningMessage.mockResolvedValueOnce("拡張機能を検索");
    await (await loadPrompt())(manifest, state);
    expect(vscode.showWarningMessage).toHaveBeenCalledWith(
      expect.stringContaining("oxlint の拡張を入れられませんでした"),
      "拡張機能を検索",
    );
    expect(vscode.executeCommand).toHaveBeenNthCalledWith(
      2,
      "workbench.extensions.search",
      "oxc.oxc-vscode",
    );
    expect(vscode.showInformationMessage).toHaveBeenCalledTimes(1);
  });
});

describe("Oxc 拡張で型を使う lint の設定", () => {
  it("TypeScript の lint 課題で、同意を得てから進行状況を出しユーザー設定に書く", async () => {
    vscode.getExtension.mockReturnValue({});
    vscode.getCommands.mockResolvedValue(["oxc.restartServer"]);
    vscode.showInformationMessage.mockImplementationOnce(async () => {
      expect(vscode.prepare).not.toHaveBeenCalled();
      expect(vscode.update).not.toHaveBeenCalled();
      return "設定する";
    });
    await (await loadPrompt())(typescript, state);

    expect(vscode.showInformationMessage).toHaveBeenCalledExactlyOnceWith(
      expect.stringContaining("ほかのフォルダー"),
      "設定する",
      "今後表示しない",
    );
    expect(vscode.getConfiguration).toHaveBeenCalledWith("oxc");
    expect(vscode.withProgress).toHaveBeenCalledWith(
      { location: 15, title: expect.stringContaining("tsgolint") },
      expect.any(Function),
    );
    expect(vscode.update.mock.calls).toEqual([
      ["path.tsgolint", newPath, 1],
      ["typeAware", true, 1],
    ]);
    expect(vscode.executeCommand).not.toHaveBeenCalled();
  });

  it("インストールを選んだ直後に Oxc 拡張が見つかれば設定を案内する", async () => {
    vscode.showInformationMessage.mockResolvedValueOnce("入れる").mockResolvedValueOnce("設定する");
    vscode.executeCommand.mockImplementationOnce(async () => {
      vscode.getExtension.mockReturnValue({});
    });
    await (await loadPrompt())(typescript, state);

    expect(vscode.showInformationMessage).toHaveBeenCalledTimes(2);
    expect(vscode.update).toHaveBeenCalledWith("typeAware", true, 1);
    expect(vscode.executeCommand).toHaveBeenCalledExactlyOnceWith(
      "workbench.extensions.installExtension",
      "oxc.oxc-vscode",
    );
  });

  it("インストールの案内を閉じた起動中は、別の操作で拡張を入れても続けて案内しない", async () => {
    const suggest = await loadPrompt();
    await suggest(typescript, state);
    vscode.getExtension.mockReturnValue({});
    await suggest(typescript, state);
    expect(vscode.showInformationMessage).toHaveBeenCalledTimes(1);
    expect(vscode.prepare).not.toHaveBeenCalled();
    expect(vscode.update).not.toHaveBeenCalled();
  });

  it("同じ起動では 1 回だけ案内し、拒否を選んだら次の起動でも案内しない", async () => {
    vscode.getExtension.mockReturnValue({});
    vscode.showInformationMessage.mockResolvedValueOnce("今後表示しない");
    const suggest = await loadPrompt();
    await Promise.all([suggest(typescript, state), suggest(typescript, state)]);
    await suggest(typescript, state);
    vi.resetModules();
    await (await loadPrompt())(typescript, state);
    expect(vscode.showInformationMessage).toHaveBeenCalledTimes(1);
    expect(vscode.prepare).not.toHaveBeenCalled();
    expect(vscode.update).not.toHaveBeenCalled();
  });

  it("信頼していないフォルダーでは設定の照会や案内をしない", async () => {
    vscode.trusted = false;
    vscode.getExtension.mockReturnValue({});
    await (await loadPrompt())(typescript, state);
    expect(vscode.getConfiguration).not.toHaveBeenCalled();
    expect(vscode.showInformationMessage).not.toHaveBeenCalled();
    expect(vscode.prepare).not.toHaveBeenCalled();
  });

  it("Oxc 拡張がないときは設定を照会しない", async () => {
    await (await loadPrompt())(typescript, state);
    expect(vscode.getConfiguration).not.toHaveBeenCalled();
    expect(vscode.update).not.toHaveBeenCalled();
  });

  it("受講者が設定した別のパスは既存の同意があっても上書きしない", async () => {
    vscode.getExtension.mockReturnValue({});
    saved.set("oxlintManagedTsgolintPath", oldPath);
    settings.set("path.tsgolint", `\${userHome}/tools/tsgolint`);
    await (await loadPrompt())(typescript, state);
    expect(vscode.showInformationMessage).not.toHaveBeenCalled();
    expect(vscode.prepare).not.toHaveBeenCalled();
    expect(vscode.update).not.toHaveBeenCalled();
  });

  it("準備に失敗したら理由を表示し、設定を書かない", async () => {
    vscode.getExtension.mockReturnValue({});
    vscode.showInformationMessage.mockResolvedValueOnce("設定する");
    vscode.prepare.mockRejectedValueOnce(new Error("npm が見つかりません"));
    await (await loadPrompt())(typescript, state);
    expect(vscode.showWarningMessage).toHaveBeenCalledWith(
      expect.stringContaining("npm が見つかりません"),
    );
    expect(vscode.update).not.toHaveBeenCalled();
  });

  it("準備の間に受講者がパスを設定したら書き込まない", async () => {
    vscode.getExtension.mockReturnValue({});
    vscode.showInformationMessage.mockResolvedValueOnce("設定する");
    vscode.prepare.mockImplementationOnce(async () => {
      settings.set("path.tsgolint", "/custom/tsgolint");
      return newPath;
    });
    await (await loadPrompt())(typescript, state);
    expect(vscode.update).not.toHaveBeenCalled();
  });

  it("STELLA が設定したパスだけを新版の場所に移し、同じ版なら再設定しない", async () => {
    vscode.getExtension.mockReturnValue({});
    vscode.getCommands.mockResolvedValue(["oxc.restartServer"]);
    settings.set("path.tsgolint", oldPath);
    settings.set("typeAware", true);
    saved.set("oxlintManagedTsgolintPath", oldPath);
    const suggest = await loadPrompt();
    await suggest(typescript, state);
    await suggest(typescript, state);
    expect(vscode.showInformationMessage).not.toHaveBeenCalled();
    expect(vscode.update).toHaveBeenCalledExactlyOnceWith("path.tsgolint", newPath, 1);
    expect(saved.get("oxlintManagedTsgolintPath")).toBe(newPath);
    expect(vscode.executeCommand).not.toHaveBeenCalled();
  });
});
