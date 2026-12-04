// 問4 在庫検索を一覧に出して実行する
//
// 閲覧権限のある担当者にだけ在庫検索を提供してください。MCP 2026-07-28 の tools/list と tools/call に対応する、結果部分を組み立てます。テストは関数を直接呼びます。
//
// 在庫検索を一覧に出す
//
// `listTools(scopes)` の `scopes` は、認証層が確認して渡す文字列の配列です。`"stock:read"` があれば `find_stock` だけを `tools` に載せ、なければ空の配列を返します。結果には `resultType: "complete"` を付けます。
//
// ツールに名前・用途が伝わる `description`・`inputSchema` を書きます。引数は `sku` のみ必須のオブジェクトです。品番は英大文字 1 字、ハイフン、数字 3 桁の文字列です。スキーマの `pattern` にこの規則を書き、`additionalProperties: false` を指定します。
//
// 品番から在庫を調べる
//
// `callTool(params, scopes, lookup)` の `params` は `{ name, arguments }` です。`lookup(sku)` は手元の台帳を読む関数で、登録済みなら 0 以上の個数、未登録なら `null` を返します。下の順で調べます。
//
// | 条件 | 返すもの | 台帳を読む回数 |
// | --- | --- | ---: |
// | 閲覧権限がない | `Error("forbidden")` を投げる | 0 |
// | 名前が `find_stock` 以外 | `Error("unknown_tool")` を投げる | 0 |
// | 引数が未指定、品番の形式違い、余分な項目あり | `isError: true` と、`sku` をどう直すかを伝える文 | 0 |
// | 品番が未登録 | `isError: true` と、どの品番を見つけられなかったかを伝える文 | 1 |
// | 品番が登録済み | 品番と個数の JSON を表すテキスト | 1 |
//
// ツールが返す結果は `{ resultType: "complete", content: [{ type: "text", text }] }` です。入力違いと未登録の場合だけ `isError: true` を加えます。例えば在庫ゼロの成功例で、`text` は `{"sku":"A-100","count":0}` です。権限は関数の第 2 引数で判定します。この演習の例外文は、呼び出し元に失敗の種類を知らせるための取り決めです。

/** MCP の tools/list に渡す結果を作る。scopes は認証層が確認した権限。 */
export function listTools(scopes) {
  // 検索を選ぶための説明と入力スキーマを足してください。
  const tools = scopes.includes("stock:read") ? [{ name: "find_stock" }] : [];
  return { resultType: "complete", tools };
}

/** tools/call に渡す結果を作る。lookup は品番を受け、個数か null を返す。 */
export function callTool(params, scopes, lookup) {
  if (!scopes.includes("stock:read")) throw new Error("forbidden");
  // いまは名前と引数を調べず、台帳の値をそのまま文字列にしています。
  const count = lookup(params.arguments.sku);
  return {
    resultType: "complete",
    content: [{ type: "text", text: String(count) }],
  };
}
