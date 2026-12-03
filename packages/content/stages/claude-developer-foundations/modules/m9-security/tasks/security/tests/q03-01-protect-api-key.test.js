import { expect, test } from "vitest";
import {
  describeKey,
  loadConfig,
  publicConfig,
} from "../src/q03-01-protect-api-key.js";

const env = {
  ANTHROPIC_API_KEY: "fake-shared-X777",
  ANTHROPIC_API_KEY_DEVELOPMENT: "fake-dev-D111",
  ANTHROPIC_API_KEY_PRODUCTION: "fake-prod-P222",
};

test("開発のサーバー設定には開発用のキーを入れる", () => {
  expect(loadConfig(env, "development")).toEqual({
    stage: "development",
    serviceName: "注文サポート",
    apiKey: "fake-dev-D111",
  });
});

test("本番のサーバー設定には本番用のキーを入れる", () => {
  expect(loadConfig(env, "production")).toEqual({
    stage: "production",
    serviceName: "注文サポート",
    apiKey: "fake-prod-P222",
  });
});

test("本番用のキーが未設定なら共用キーや開発用のキーに戻さない", () => {
  const envWithoutProductionKey = {
    ANTHROPIC_API_KEY: env.ANTHROPIC_API_KEY,
    ANTHROPIC_API_KEY_DEVELOPMENT: env.ANTHROPIC_API_KEY_DEVELOPMENT,
  };
  expect(() => loadConfig(envWithoutProductionKey, "production")).toThrow(
    "ANTHROPIC_API_KEY_PRODUCTION",
  );
});

test("開発用のキーが空なら環境変数名を含むエラーで止まる", () => {
  expect(() =>
    loadConfig({ ...env, ANTHROPIC_API_KEY_DEVELOPMENT: "" }, "development"),
  ).toThrow("ANTHROPIC_API_KEY_DEVELOPMENT");
});

test("画面への応答に表示用の項目だけを含める", () => {
  const config = {
    stage: "production",
    serviceName: "注文サポート",
    apiKey: "fake-prod-P222",
    internalNote: "サーバー用のメモ",
  };
  expect(publicConfig(config)).toEqual({
    stage: "production",
    serviceName: "注文サポート",
  });
  expect(config.apiKey).toBe("fake-prod-P222");
});

test("ログには末尾 4 文字だけを出し、短い値はすべて隠す", () => {
  expect(describeKey("fake-prod-P222")).toBe("…P222");
  expect(describeKey("P222")).toBe("[非表示]");
});
