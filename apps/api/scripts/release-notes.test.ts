import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { main } from "./release-notes.js";

const prepareArgs = [
  "prepare",
  "--product",
  "vscode",
  "--version",
  "1.2.0",
  "--changelog",
  "CHANGELOG.md",
  "--commit",
  "abc123",
  "--out-dir",
  "dist",
];

function mockDeps(env: Record<string, string | undefined> = {}) {
  return {
    env,
    readFile: vi.fn<(path: string) => Promise<string>>(),
    writeFile: vi.fn<(path: string, content: string) => Promise<void>>(),
    makeDir: vi.fn<(path: string) => Promise<void>>(),
    createClient: vi.fn<NonNullable<Parameters<typeof main>[1]>["createClient"]>(),
  };
}

beforeEach(() => {
  vi.spyOn(console, "warn").mockImplementation(() => undefined);
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});
afterEach(() => vi.restoreAllMocks());

describe("prepare", () => {
  it("fails before contacting Claude or writing files if the version is missing", async () => {
    const deps = mockDeps({ ANTHROPIC_API_KEY: "test-key" });
    deps.readFile.mockResolvedValue("## 1.2.10\n- 別の版");
    await expect(main(prepareArgs, deps)).resolves.toBe(1);
    expect(console.error).toHaveBeenCalledExactlyOnceWith(
      "::error::CHANGELOG.md に 1.2.0 の節がありません。リリースする前に変更内容を書いてください",
    );
    expect(deps.createClient).not.toHaveBeenCalled();
    expect(deps.writeFile).not.toHaveBeenCalled();
  });

  it("uses CHANGELOG without an API key and writes only the release body", async () => {
    const deps = mockDeps();
    const section = "### 追加\n\n- 新しい機能\n* 表示の改善";
    deps.readFile.mockResolvedValue(`# CHANGELOG\n## [1.2.0]\n\n${section}\n\n## 1.1.0\n- 前の版`);
    await expect(main(prepareArgs, deps)).resolves.toBe(0);
    expect(console.warn).toHaveBeenCalledExactlyOnceWith(
      "::warning::AI の要約を使えなかったので CHANGELOG をそのまま使います",
    );
    expect(deps.createClient).not.toHaveBeenCalled();
    expect(deps.makeDir).toHaveBeenCalledExactlyOnceWith("dist");
    const [[bodyPath, body]] = deps.writeFile.mock.calls;
    expect(bodyPath).toBe(join("dist", "release-body.md"));
    expect(body).toContain(
      `${section}\n\n<details><summary>CHANGELOG の全文</summary>\n\n${section}\n\n</details>`,
    );
    expect(body).toContain("Extensions: Install from VSIX...");
    expect(
      body.endsWith(
        "\n\nこの版を最初に公開したコミット: abc123。同じ版で .vsix を差し替えた場合、ビルド元のコミットは添付ファイルの名前に付いています。",
      ),
    ).toBe(true);
    expect(deps.writeFile).toHaveBeenCalledTimes(1);
  });

  it("continues with CHANGELOG if the SDK cannot be initialized", async () => {
    const deps = mockDeps({ ANTHROPIC_API_KEY: "private-key" });
    deps.readFile.mockResolvedValue("## 1.2.0\n- 追加");
    deps.createClient.mockImplementation(() => {
      throw new Error("private-key");
    });
    await expect(main(prepareArgs, deps)).resolves.toBe(0);
    expect(deps.createClient).toHaveBeenCalledExactlyOnceWith({
      apiKey: "private-key",
      timeout: 60_000,
      maxRetries: 2,
    });
    expect(console.warn).toHaveBeenCalledExactlyOnceWith(
      "::warning::AI の要約を使えなかったので CHANGELOG をそのまま使います",
    );
  });

  it.each([
    ['{"summary":"表示を改善しました。"}', "表示を改善しました。"],
    ['{"summary":""}', "追加しました。"],
  ])("writes the Claude summary when valid and falls back otherwise", async (text, expected) => {
    const deps = mockDeps({ ANTHROPIC_API_KEY: "test-key", RELEASE_NOTES_MODEL: "test-model" });
    deps.readFile.mockResolvedValue("## 1.2.0\n追加しました。");
    const create = vi.fn().mockResolvedValue({
      stop_reason: "end_turn",
      content: [{ type: "text", text }],
    });
    deps.createClient.mockReturnValue({ beta: { messages: { create } } } as unknown as ReturnType<
      typeof deps.createClient
    >);

    await expect(main(prepareArgs, deps)).resolves.toBe(0);
    expect(create).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ model: "test-model" }),
    );
    expect(deps.writeFile.mock.calls[0][1]).toContain(`${expected}\n\n<details>`);
  });

  it("warns for unavailable shots without --images and removes the shot lines", async () => {
    const deps = mockDeps();
    deps.readFile.mockResolvedValue(
      "## 1.2.0\n- 変更\n  ![画面](shot:missing)\n- 続き\n  ![同じ画像](shot:missing)",
    );
    await expect(main(prepareArgs, deps)).resolves.toBe(0);
    expect(console.warn).toHaveBeenCalledWith(
      "::warning::missing のスクリーンショットが無いので、画像なしで載せます",
    );
    expect(console.warn).toHaveBeenCalledTimes(2);
    expect(deps.writeFile.mock.calls[0][1]).not.toContain("shot:");
    expect(deps.writeFile.mock.calls[0][1]).toContain("- 変更\n- 続き");
  });

  it("resolves known shots in the release details and sends only text to Claude", async () => {
    const deps = mockDeps({ ANTHROPIC_API_KEY: "test-key" });
    const url = "https://cdn.example.com/shot.png";
    deps.readFile
      .mockResolvedValueOnce(
        "## 1.2.0\n### 新機能\n\n変更した内容\n  ![説明](shot:known)\n![未撮影](shot:missing)",
      )
      .mockResolvedValueOnce(JSON.stringify({ shots: { known: { url } } }));
    const create = vi.fn().mockResolvedValue({
      stop_reason: "end_turn",
      content: [{ type: "text", text: '{"summary":"AI の要約"}' }],
    });
    deps.createClient.mockReturnValue({ beta: { messages: { create } } } as unknown as ReturnType<
      typeof deps.createClient
    >);
    await expect(main([...prepareArgs, "--images", "images.json"], deps)).resolves.toBe(0);
    expect(deps.readFile).toHaveBeenNthCalledWith(2, "images.json");
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        messages: [
          {
            role: "user",
            content: expect.stringContaining(
              "<changelog>\n### 新機能\n\n変更した内容\n</changelog>",
            ),
          },
        ],
      }),
    );
    const body = deps.writeFile.mock.calls[0][1];
    expect(body).toContain(
      `AI の要約\n\n<details><summary>CHANGELOG の全文</summary>\n\n### 新機能\n\n変更した内容\n  ![説明](${url})\n\n</details>`,
    );
    expect(body).not.toContain("未撮影");
    expect(console.warn).toHaveBeenCalledExactlyOnceWith(
      "::warning::missing のスクリーンショットが無いので、画像なしで載せます",
    );
  });

  it.each([
    "{",
    "{}",
    '{"shots":[]}',
    '{"shots":{"name":12}}',
    '{"shots":{"name":{"url":42}}}',
    '{"shots":{"name":{"url":"http://example.com/img.png"}}}',
    '{"shots":{"name":{"url":"https://"}}}',
  ])("rejects an invalid image manifest before writing %s", async (manifest) => {
    const deps = mockDeps({ ANTHROPIC_API_KEY: "test-key" });
    deps.readFile.mockResolvedValueOnce("## 1.2.0\n- 変更").mockResolvedValueOnce(manifest);
    await expect(main([...prepareArgs, "--images", "images.json"], deps)).resolves.toBe(1);
    expect(console.error).toHaveBeenCalledExactlyOnceWith(
      expect.stringContaining("::error::--images"),
    );
    expect(deps.createClient).not.toHaveBeenCalled();
    expect(deps.makeDir).not.toHaveBeenCalled();
    expect(deps.writeFile).not.toHaveBeenCalled();
  });

  it("rejects inline and repeated --images arguments", async () => {
    const deps = mockDeps();
    await expect(main([...prepareArgs, "--images=images.json"], deps)).resolves.toBe(2);
    await expect(
      main([...prepareArgs, "--images", "a.json", "--images", "b.json"], deps),
    ).resolves.toBe(2);
    expect(deps.readFile).not.toHaveBeenCalled();
  });

  it("logs each changelog error and writes no files", async () => {
    const deps = mockDeps();
    deps.readFile.mockResolvedValue(
      "## 1.2.0\n### 新機能\n![](shot:known)\n![説明](shot:bad--name)",
    );
    await expect(main(prepareArgs, deps)).resolves.toBe(1);
    expect(console.error).toHaveBeenNthCalledWith(1, "::error::「新機能」: 画像の説明が空です");
    expect(console.error).toHaveBeenNthCalledWith(
      2,
      "::error::「新機能」: 画像の名前「bad--name」の形式が不正です",
    );
    expect(deps.makeDir).not.toHaveBeenCalled();
    expect(deps.writeFile).not.toHaveBeenCalled();
  });
});

it.each([
  [],
  ["prepare"],
  ["notify"],
  ["digest"],
  ["prepare", "--unknown"],
  [...prepareArgs, "extra"],
])("prints usage for invalid arguments %j", async (...argv) => {
  const deps = mockDeps();
  await expect(main(argv, deps)).resolves.toBe(2);
  expect(console.error).toHaveBeenCalledExactlyOnceWith(expect.stringContaining("使い方"));
  expect(deps.readFile).not.toHaveBeenCalled();
});
