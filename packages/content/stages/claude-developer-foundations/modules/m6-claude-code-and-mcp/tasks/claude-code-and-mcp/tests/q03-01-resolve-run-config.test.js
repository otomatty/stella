import { describe, expect, test } from "vitest";
import { resolveRunConfig } from "../src/q03-01-resolve-run-config.js";

const settings = { modelAlias: "opus", pinnedModelId: "claude-opus-5-5" };

describe("resolveRunConfig", () => {
  test("開発では使い慣れたモデルの別名を渡す", () => {
    const config = resolveRunConfig({
      env: "development",
      settings,
      promptVersion: "stock-v4",
    });
    expect(config.model).toBe("opus");
  });

  test("CI では完全なモデル ID を渡す", () => {
    const config = resolveRunConfig({
      env: "ci",
      settings,
      promptVersion: "stock-v4",
    });
    expect(config.model).toBe("claude-opus-5-5");
  });

  test("本番の固定先は設定から選ぶ", () => {
    const config = resolveRunConfig({
      env: "production",
      settings: { ...settings, pinnedModelId: "claude-sonnet-5-5" },
      promptVersion: "stock-v4",
    });
    expect(config.model).toBe("claude-sonnet-5-5");
  });

  test("起動に渡すモデル ID とプロンプトの版を評価の記録に残す", () => {
    const config = resolveRunConfig({
      env: "ci",
      settings,
      promptVersion: "stock-v5",
    });
    expect(config.record).toEqual({
      env: "ci",
      model: "claude-opus-5-5",
      promptVersion: "stock-v5",
    });
  });

  test("開発の記録にも起動時の指定とプロンプトの版を残す", () => {
    const config = resolveRunConfig({
      env: "development",
      settings,
      promptVersion: "stock-draft",
    });
    expect(config.record).toEqual({
      env: "development",
      model: "opus",
      promptVersion: "stock-draft",
    });
  });
});
