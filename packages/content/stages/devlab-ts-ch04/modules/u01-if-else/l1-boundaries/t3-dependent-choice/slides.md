---
sourceRefs: [SRC-typescriptbook-statements-if-else, SRC-mdn-js-return-20261119, SRC-typescriptbook-statements-ternary-operator, SRC-mdn-js-logical-not-20261119]
id: 1-1-3
title: 先に除外してから場合を分ける
takeaway: "閉室の案内を先に返すと、残った開室中の場合だけ予約を調べられます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-3 先に除外してから場合を分ける

<!-- ノート: 町の図書室で、予約した本を受け取りに来た人に案内します。開室しているかどうかで、予約を調べる場面が変わります。 -->

---

# 予約があっても閉室中は受け取れない

図書室が閉まっている間は、誰にも本を渡せません。
開いている間は、予約の有無に応じて案内を変えます。

<!-- ノート: 予約した人が閉室中に来ることもあります。そのときも、閉室の案内を出したいと考えます。 -->

---

# 覚えること

閉室の案内を先に返すと、残った開室中の場合だけ予約を調べられます。

<!-- ノート: 閉室中はその場で関数を終えます。次の行まで進んだときは、開室していると分かっています。 -->

---

# 閉室なら先に返す

```ts
// 開室と予約の情報から案内を選ぶ
function pickupNotice(isRoomOpen: boolean, hasHold: boolean): string {
  // 閉室中は予約を調べる前に案内を返す
  if (!isRoomOpen) {
    return "閉室中です";
  }
  // 開室中だけ予約の有無で案内を選ぶ
  return hasHold ? "受け取れます" : "予約なし";
}
// 予約がある場合に、閉室中と開室中を比べる
console.log(pickupNotice(false, true));
// => 閉室中です
// 開室中なら予約本を受け取れる
console.log(pickupNotice(true, true));
// => 受け取れます
```

<!-- ノート: 最初の呼び出しは予約ありですが、閉室の案内で関数が終わります。二つ目は開室中なので、予約ありの案内まで進みます。 -->

---

# 開室中に予約がない場合を確かめる

```ts
// 予約本を受け取りに来た人への案内を選ぶ
function pickupNotice(isRoomOpen: boolean, hasHold: boolean): string {
  // 閉室中はここで終わる
  if (!isRoomOpen) {
    return "閉室中です";
  }
  // 開室中だけ予約の情報を使う
  return hasHold ? "受け取れます" : "予約なし";
}
// 予約なしで開室中に来た場合を確かめる
console.log(pickupNotice(true, false));
// => 予約なし
```

参考資料は[サバイバルTypeScript: if-else文](https://typescriptbook.jp/reference/statements/if-else)、[MDN: return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return#description)、[サバイバルTypeScript: 三項演算子](https://typescriptbook.jp/reference/statements/ternary-operator)です。説明とコード例は教材用に作成しています。

<!-- ノート: 開室中なので、閉室の案内は飛ばします。次に予約の有無を調べ、予約なしの案内を返します。 -->

---

<!-- _class: summary -->
# まとめ

閉室の案内を先に返すと、残った開室中の場合だけ予約を調べられます。

<!-- ノート: 閉室の案内を先に返すと、残った開室中の場合だけ予約を調べられます。 -->
