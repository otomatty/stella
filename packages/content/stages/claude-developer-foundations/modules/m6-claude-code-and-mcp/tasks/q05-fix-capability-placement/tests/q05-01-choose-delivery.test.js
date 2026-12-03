import { describe, expect, test } from "vitest";
import { chooseDelivery } from "../src/q05-01-choose-delivery.js";

const lookup = {
  kind: "lookup",
  location: "app",
  maintainer: "app-team",
  appCount: 1,
};

describe("chooseDelivery", () => {
  test("受付アプリ内の検索にはアプリが定義するツールを選ぶ", () => {
    const result = chooseDelivery(lookup);
    expect(result.delivery).toBe("client-tool");
    expect(result.reason).toContain("アプリ");
  });

  test("複数のアプリで使う共有台帳には MCP を選ぶ", () => {
    const result = chooseDelivery({
      ...lookup,
      location: "shared-service",
      maintainer: "service-team",
      appCount: 3,
    });
    expect(result.delivery).toBe("mcp");
    expect(result.reason).toContain("ツール一覧");
  });

  test("共有サービスでも使うアプリが 1 つならクライアントツールを選ぶ", () => {
    const result = chooseDelivery({
      ...lookup,
      location: "shared-service",
      maintainer: "service-team",
    });
    expect(result.delivery).toBe("client-tool");
  });

  test("共有用の保守担当が決まっていなければクライアントツールを選ぶ", () => {
    const result = chooseDelivery({
      ...lookup,
      location: "shared-service",
      appCount: 3,
    });
    expect(result.delivery).toBe("client-tool");
  });

  test("公開サイトの標準検索にはサーバーツールを選ぶ", () => {
    const result = chooseDelivery({
      ...lookup,
      location: "public-web",
      maintainer: "anthropic",
    });
    expect(result.delivery).toBe("server-tool");
    expect(result.reason).toContain("Anthropic");
  });

  test("複数のアプリでも報告の手順には Skill を選ぶ", () => {
    const result = chooseDelivery({
      ...lookup,
      kind: "procedure",
      location: "shared-service",
      maintainer: "service-team",
      appCount: 3,
    });
    expect(result.delivery).toBe("skill");
    expect(result.reason).toContain("説明");
  });
});
