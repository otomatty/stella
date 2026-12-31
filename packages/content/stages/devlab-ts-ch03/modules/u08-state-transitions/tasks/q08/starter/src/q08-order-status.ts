// 問題
//
// ネットショップの注文を表す型を6つと、注文を扱う関数を5つ作ります。すべて同じファイルから export します。
//
// ## 1. 注文と操作結果の型
//
// 次の4つの注文の型には、注文番号 `id` と金額 `amount` が入ります。どちらも `number` です。
//
// | 型 | `status` | `id` と `amount` 以外に持つ値 |
// | --- | --- | --- |
// | `PendingOrder`（未払い） | `"pending"` | なし |
// | `PaidOrder`（支払済み） | `"paid"` | 支払日時 `paidAt`（`Date`） |
// | `ShippedOrder`（発送済み） | `"shipped"` | `paidAt`、発送日時 `shippedAt`（`Date`）、追跡番号 `trackingNumber`（`string`） |
// | `CancelledOrder`（キャンセル） | `"cancelled"` | 理由 `reason`（`string`） |
//
// - `Transition` は操作結果の型です。成功の `{ ok: true; order: Order }` と失敗の `{ ok: false; error: string }` のユニオン型です。
// - 成功して状態を変えるときは、新しい注文オブジェクトを返します。
// - どの関数でも、元の注文オブジェクトは変更しません。
// - 失敗の `error` には、何がなぜできないのかが分かる文を書きます。
//
// **条件**
//
// - `Order` は、注文の4つの型をまとめた判別可能なユニオン型にする
//
// ## 2. `pay`
//
// 注文の支払いを記録する操作の結果を返します。
//
// （図は Web の問題ページにあります）
//
// | 注文の状態 | 返す値 |
// | --- | --- |
// | 未払い（`"pending"`） | 支払いに成功。注文を `"paid"` にして、支払日時 `paidAt` を記録する |
// | それ以外 | 失敗 |
//
// ## 3. `ship`
//
// 注文の発送を記録する操作の結果を返します。
//
// | 注文の状態 | 返す値 |
// | --- | --- |
// | 支払済み（`"paid"`） | 発送に成功。注文を `"shipped"` にして、`shippedAt` と `trackingNumber` を記録する |
// | それ以外 | 失敗 |
//
// ## 4. `cancel`
//
// 注文をキャンセルする操作の結果を返します。
//
// | 注文の状態 | 返す値 |
// | --- | --- |
// | 未払い（`"pending"`）または支払済み（`"paid"`） | キャンセルに成功。注文を `"cancelled"` にして、理由 `reason` を記録する |
// | 発送済み（`"shipped"`）またはキャンセル済み（`"cancelled"`） | 失敗 |
//
// **例**
//
// ```ts
// cancel(
//   {
//     status: "shipped",
//     id: 1,
//     amount: 1200,
//     paidAt: new Date("2026-12-01T10:00:00Z"),
//     shippedAt: new Date("2026-12-02T15:00:00Z"),
//     trackingNumber: "ABC123",
//   },
//   "在庫切れ",
// )
// → { ok: false, error: "注文1は発送済みなのでキャンセルできません" }
// ```
//
// ## 5. `statusText`
//
// 注文の状態を表示する文字列を返します。
//
// | 注文の状態 | 表示する内容 |
// | --- | --- |
// | 未払い | `未払い` と金額 |
// | 支払済み | `支払済み` と金額 |
// | 発送済み | `発送済み` と追跡番号 |
// | キャンセル | `キャンセル` と理由 |
//
// - `注文` に注文番号 `id` を続け、`:` と半角スペースのあとに状態を書きます。
// - 金額は3桁ごとにカンマを入れ、末尾に `円` を付けます。
// - 金額・追跡番号・理由は全角のかっこに入れます。
// - `追跡番号` と実際の番号は半角スペースでつなぎます。
//
// **例**
//
// ```ts
// statusText({ status: "pending", id: 1, amount: 1200 })
// → "注文1: 未払い（1,200円）"
// ```
//
// ```ts
// statusText({
//   status: "paid", id: 1, amount: 1200, paidAt: new Date("2026-12-01T10:00:00Z"),
// })
// → "注文1: 支払済み（1,200円）"
// ```
//
// ```ts
// statusText({
//   status: "shipped",
//   id: 1,
//   amount: 1200,
//   paidAt: new Date("2026-12-01T10:00:00Z"),
//   shippedAt: new Date("2026-12-02T15:00:00Z"),
//   trackingNumber: "ABC123",
// })
// → "注文1: 発送済み（追跡番号 ABC123）"
// ```
//
// ```ts
// statusText({ status: "cancelled", id: 1, amount: 1200, reason: "在庫切れ" })
// → "注文1: キャンセル（在庫切れ）"
// ```
//
// ## 6. `fulfill`
//
// 支払いから発送までを進める操作の結果を返します。
//
// ```ts
// fulfill(order: Order, paidAt: Date, shippedAt: Date, tracking: string): Transition
// ```
//
// | 注文の状態 | 最初にすること |
// | --- | --- |
// | 未払い | `pay` で支払済みにする |
// | 支払済み | 元の支払日時を保つ |
// | 発送済みまたはキャンセル済み | `ship` の失敗を返して終わる |
//
// 発送できる状態では、次の順で処理します。
//
// 1. 発送日時が支払日時より前なら `{ ok: false, error: "日時エラー" }` を返します。
// 2. 追跡番号 `tracking` の前後の空白を除きます。空の文字列なら `{ ok: false, error: "番号なし" }` を返します。
// 3. 空白を除いた追跡番号で `ship` を使い、その結果を返します。
//
// **例**
//
// ```ts
// fulfill({ status: "pending", id: 2, amount: 80 }, new Date(1), new Date(2), " X ")
// → {
//   ok: true,
//   order: {
//     status: "shipped",
//     id: 2,
//     amount: 80,
//     paidAt: new Date(1),
//     shippedAt: new Date(2),
//     trackingNumber: "X",
//   },
// }
// ```
//
// 復習 問10、問11、問19、03章Q04問16、03章Q05問10、03章Q06問17、03章Q07問16

export type PendingOrder = unknown;
export type PaidOrder = unknown;
export type ShippedOrder = unknown;
export type CancelledOrder = unknown;
export type Order = unknown;
export type Transition = unknown;

export function pay() {}

export function ship() {}

export function cancel() {}

export function statusText() {}
