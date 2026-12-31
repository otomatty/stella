// 問16 型 ApiResponseを定義して export し、responseText を書く
//
// 型を1つと関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `ApiResponse`
//
// 成功と失敗の応答を表す型を定義します。
//
// | 応答 | `ok` | ほかのプロパティ |
// | --- | --- | --- |
// | 成功 | `true` | 応答の内容 `data: string` |
// | 失敗 | `false` | 状態を表す番号 `status: number` |
//
// **条件**
//
// - `type` と `|` を使い、判別可能なユニオン型を定義する
//
// ## 2. `responseText`
//
// 応答を表示する文字列を返します。
//
// ```ts
// responseText(response: ApiResponse): string
// ```
//
// | `ok` | 返す値 |
// | --- | --- |
// | `true` | `data` |
// | `false` | `"エラー 404"` の形。`404` の部分に `status` を入れる |
//
// - `エラー` と番号の間には、半角スペースを1つ入れます。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// responseText({ ok: false, status: 404 })
// → "エラー 404"
// ```
//
// ## 3. `readResponse`
//
// 応答の一覧から1件を選んで表示します。
//
// ```ts
// readResponse(log: readonly ApiResponse[]): string | null
// ```
//
// 1. 成功があれば、最初の成功を選びます。
// 2. 成功がなく失敗があれば、最後の失敗を選びます。
// 3. 一覧が空なら `null` を返します。
//
// - 選んだ応答は `responseText` で表示します。
// - `data` が空の文字列でも、成功として扱います。
//
// **例**
//
// ```ts
// readResponse([
//   { ok: false, status: 500 },
//   { ok: true, data: "" },
//   { ok: true, data: "後" },
// ])
// → ""
// ```
//
// 復習 問9、問10、問11、03章Q02問17、03章Q03問12

// ここに型 ApiResponse と関数 responseText を書く
