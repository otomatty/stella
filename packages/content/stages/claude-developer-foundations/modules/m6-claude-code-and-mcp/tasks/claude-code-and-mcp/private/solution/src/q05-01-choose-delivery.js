export function chooseDelivery(feature) {
  if (feature.kind === "procedure") {
    return {
      delivery: "skill",
      reason: "説明で見つけ、必要なときに手順を読みます。",
    };
  }

  if (feature.location === "public-web") {
    return {
      delivery: "server-tool",
      reason: "標準の検索を Anthropic 側で実行します。",
    };
  }

  if (
    feature.location === "shared-service" &&
    feature.maintainer === "service-team" &&
    feature.appCount > 1
  ) {
    return {
      delivery: "mcp",
      reason: "共有サービスのチームが保守し、サーバーがツール一覧を返します。",
    };
  }

  return {
    delivery: "client-tool",
    reason: "アプリの担当がツールを定義し、アプリで実行します。",
  };
}
