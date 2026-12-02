// 問2 注文を渡せる条件を直す
// `canCollectOrder(isPaid, isReady)` の引数はどちらも真偽値です。
// `isPaid` は支払い済み、`isReady` は受け取り準備ができていることを表します。
// 注文を渡せるのは両方が `true` のときです。
//
// 症状は、支払いが済んだだけで注文を渡せる判定になることです。
// 期待する結果は `canCollectOrder(true, false) → false` です。

export function canCollectOrder(isPaid, isReady) {
  return isPaid || isReady;
}
