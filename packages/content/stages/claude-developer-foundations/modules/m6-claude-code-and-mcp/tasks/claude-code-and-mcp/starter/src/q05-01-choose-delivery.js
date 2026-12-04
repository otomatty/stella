// 問5 機能の提供先を選び直す
//
// 施設案内チームは、新機能の申請を受ける画面を作っています。`chooseDelivery(feature)` が提供手段と採用理由を返し、担当者はその結果から実装を始めます。
//
// 障害の報告
//
// > 部屋番号を探す関数は受付アプリにもうあります。申請画面に MCP と出たので別サーバーに移しましたが、受付アプリの担当にはその運用が引き継がれていません。
//
// 証拠
//
// ```text
// feature=room-number
// kind=lookup  location=app  maintainer=app-team  appCount=1
// delivery=mcp  reason="共有サービスのチームが保守し、サーバーがツール一覧を返します。"
//
// feature=facility-ledger
// kind=lookup  location=shared-service  maintainer=service-team  appCount=3
// delivery=mcp  reason="共有サービスのチームが保守し、サーバーがツール一覧を返します。"
// ```
//
// 直したあとの動き
//
// - 手順（`kind: "procedure"`）は `skill`。説明で見つけ、必要なときに手順を読みます。
// - 公開サイトの標準的な検索（`location: "public-web"`）は `server-tool`。Anthropic 側で実行します。
// - 共有サービス（`location: "shared-service"`）のチーム（`maintainer: "service-team"`）が保守し、複数アプリが使う検索は `mcp`。サーバーがツール一覧を返します。
// - 残りの検索は `client-tool`。使うアプリの担当がツールを定義し、アプリで実行します。
// - `{ delivery, reason }` を返します。`reason` には選んだ手段に合う理由を書きます。
//
// 同じ `kind: "lookup"` でも、受付アプリだけが使う部屋番号の照会と、複数アプリが使う共有台帳では提供先が異なります。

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

  if (feature.kind === "lookup") {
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
