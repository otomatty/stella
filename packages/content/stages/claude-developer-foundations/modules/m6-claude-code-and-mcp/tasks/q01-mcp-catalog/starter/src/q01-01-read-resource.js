// 問1 URI から分類表を読む
//
// 倉庫の担当者が URI を指定して分類表を読めるようにしてください。MCP 2026-07-28 の resources/read に対応する、結果部分を組み立てます。テストは関数を直接呼びます。
//
// `readResource(uri, text)` は公開する URI `catalog://warehouse/categories` と一致したら、次の形で現在の分類表を返します。`text` はサーバーが用意した本文です。別の URI なら `Error("unknown_resource")` を投げます。
//
// ```js
// readResource("catalog://warehouse/categories", "A は部品");
// // => { resultType: "complete", contents: [
// //   { uri: "catalog://warehouse/categories", mimeType: "text/plain", text: "A は部品" }
// // ] }
// ```

/** resources/read に渡す結果を作る。text はサーバーが用意した分類表。 */
export function readResource(uri, text) {
  // 要求された URI と本文の種類を確かめてください。
  return { resultType: "complete", contents: [{ uri, text }] };
}
