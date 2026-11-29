import { beforeEach, describe, expect, it, vi } from "vitest";

const vscode = vi.hoisted(() => ({
  getExtension: vi.fn(),
  showInformationMessage: vi.fn(),
  showWarningMessage: vi.fn(),
  executeCommand: vi.fn(),
}));

vi.mock("vscode", () => ({
  extensions: { getExtension: vscode.getExtension },
  window: {
    showInformationMessage: vscode.showInformationMessage,
    showWarningMessage: vscode.showWarningMessage,
  },
  commands: { executeCommand: vscode.executeCommand },
}));

const manifest = { toolchain: 2, checks: { lint: true, format: false } } as const;
const saved = new Map<string, unknown>();
const state = {
  get: <T>(key: string) => saved.get(key) as T | undefined,
  update: vi.fn(async (key: string, value: unknown) => {
    saved.set(key, value);
  }),
};
const loadPrompt = async () => (await import("./oxlint-extension.js")).suggestOxlintExtension;

beforeEach(() => {
  vi.resetModules();
  vi.resetAllMocks();
  saved.clear();
});

describe("oxlint 拡張の案内", () => {
  it("toolchain の指定がない課題と lint を使わない課題では案内しない", async () => {
    const suggest = await loadPrompt();
    await suggest({ checks: manifest.checks }, state);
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
