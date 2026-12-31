// 問題
// ネットショップの注文を、status で見分けるユニオン型で表す。
// 型を6つ、注文の状態を進めたり表示したりする関数を5つ書く。すべて export する。
// 注文の状態を変えるときは、元の注文を変更せず、新しいオブジェクトを返す。
// 失敗の error には、何がなぜできないかを書く。
// 例は「注文1は発送済みなのでキャンセルできません」。
//
// 1. 型 PendingOrder
//   status は "pending"。id（number）、amount（number）を持つ。
//
// 2. 型 PaidOrder
//   status は "paid"。id（number）、amount（number）、paidAt（Date）を持つ。
//
// 3. 型 ShippedOrder
//   status は "shipped"。id（number）、amount（number）、paidAt（Date）を持つ。
//   shippedAt（Date）と trackingNumber（string）も持つ。
//
// 4. 型 CancelledOrder
//   status は "cancelled"。id（number）、amount（number）、reason（string）を持つ。
//
// 5. 型 Order
//   PendingOrder、PaidOrder、ShippedOrder、CancelledOrder のユニオン型。
//
// 6. 型 Transition
//   ok が true → order（Order）
//   ok が false → error（string）
//
// 7. pay
//   引数: order（Order）
//   引数: paidAt（Date）※ 支払日時
//   戻り値: Transition
//     未払い → 成功。id と amount を保ち、支払日時を入れた支払済みの注文
//     それ以外 → 失敗
//   例:
//     order: { status: "pending", id: 1, amount: 1200 }
//     paidAt: new Date(1)
//     結果: { ok: true, order: { status: "paid", id: 1, amount: 1200, paidAt: new Date(1) } }
//
// 8. ship
//   引数: order（Order）
//   引数: shippedAt（Date）※ 発送日時
//   引数: trackingNumber（string）※ 追跡番号
//   戻り値: Transition
//     支払済み → 成功。id、amount、paidAt を保ち、発送日時と追跡番号を入れた発送済みの注文
//     キャンセル済み → 失敗。error は "注文1はキャンセル済みなので発送できません" の形
//     それ以外 → 失敗
//   例:
//     order: { status: "cancelled", id: 1, amount: 3, reason: "不要" }
//     shippedAt: new Date(2)
//     trackingNumber: "X"
//     結果: { ok: false, error: "注文1はキャンセル済みなので発送できません" }
//
// 9. cancel
//   引数: order（Order）
//   引数: reason（string）※ キャンセル理由
//   戻り値: Transition
//     未払いか支払済み → 成功。id と amount を保ち、理由を入れたキャンセル済みの注文
//     発送済みかキャンセル済み → 失敗
//   例:
//     order: { status: "paid", id: 1, amount: 1200, paidAt: new Date(1) }
//     reason: "在庫切れ"
//     結果: { ok: true, order: { status: "cancelled", id: 1, amount: 1200, reason: "在庫切れ" } }
//
// 10. statusText
//   引数: order（Order）
//   戻り値: string
//     未払い → "注文1: 未払い（1,200円）" の形
//     支払済み → "注文1: 支払済み（1,200円）" の形
//     発送済み → "注文1: 発送済み（追跡番号 ABC123）" の形
//     キャンセル済み → "注文1: キャンセル（在庫切れ）" の形
//   条件:
//     - 注文番号、金額、追跡番号、キャンセル理由には注文の値を使う
//     - 金額は3桁ごとにカンマで区切る
//   例: statusText({ status: "pending", id: 1, amount: 1200 }) → "注文1: 未払い（1,200円）"
//
// 11. fulfill
//   引数: order（Order）
//   引数: paidAt（Date）※ 未払いの注文を支払済みにするときの日時
//   引数: shippedAt（Date）※ 発送日時
//   引数: tracking（string）※ 追跡番号
//   戻り値: Transition
//     発送済みかキャンセル済み → ship の失敗をそのまま返す
//     発送日時が支払日時より前 → { ok: false, error: "日時エラー" }
//     追跡番号の前後の空白を除くと空 → { ok: false, error: "番号なし" }
//     それ以外 → 空白を除いた追跡番号を渡した ship の結果
//   条件:
//     - 未払いなら pay を使う。支払済みなら元の支払日時を保つ
//     - 上から順に確かめる。発送日時と支払日時が同じでもよい
//   例:
//     order: { status: "pending", id: 2, amount: 80 }
//     paidAt: new Date(2)
//     shippedAt: new Date(2)
//     tracking: " "
//     結果: { ok: false, error: "番号なし" }
//   例:
//     order: { status: "pending", id: 2, amount: 80 }
//     paidAt: new Date(1)
//     shippedAt: new Date(2)
//     tracking: " X "
//     結果: {
//       ok: true,
//       order: {
//         status: "shipped", id: 2, amount: 80,
//         paidAt: new Date(1), shippedAt: new Date(2), trackingNumber: "X",
//       },
//     }
//   （図は Web の問題ページにあります）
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
