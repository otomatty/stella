---
sourceRefs: [SRC-typescriptbook-statements-if-else, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-return-20261119, SRC-mdn-js-comparison-20261119]
id: 1-1-1
title: 重なる条件を順に調べる
takeaway: "延滞日数の条件が重なるときは、30 日以上のように範囲が狭い条件を先に調べます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-1 重なる条件を順に調べる

<!-- ノート: 町の図書室で、延滞日数に合う案内を出します。複数の条件に当てはまる日に、どの案内が出るかを見ます。 -->

---

# 延滞日数によって案内が変わる

町の図書室では、延滞が 7 日に達すると返却をお願いします。
30 日に達したら、窓口への連絡を案内します。

<!-- ノート: 延滞 30 日は、7 日以上でもあります。窓口への案内を出すには、どちらを先に調べればよいでしょうか。 -->

---

# 覚えること

延滞日数の条件が重なるときは、30 日以上のように範囲が狭い条件を先に調べます。

<!-- ノート: 30 日以上の人は全員、7 日以上にも当てはまります。対象が少ない方から調べると、必要な案内を先に返せます。 -->

---

# 30 日以上を先に調べる

```ts
// 延滞の日数から案内を選ぶ
function overdueNotice(overdueDays: number): string {
  // 30 日以上なら窓口の案内を返す
  if (overdueDays >= 30) {
    return "窓口へ連絡";
  }
  // ここに来た日数のうち、7 日以上なら返却をお願いする
  if (overdueDays >= 7) {
    return "返却のお願い";
  }
  // 7 日未満なら連絡は不要
  return "連絡なし";
}
// 7 日の前後を確かめる
console.log(overdueNotice(6), overdueNotice(7), overdueNotice(8));
// => 連絡なし 返却のお願い 返却のお願い
// 30 日に達したときに案内が切り替わる
console.log(overdueNotice(29), overdueNotice(30), overdueNotice(31));
// => 返却のお願い 窓口へ連絡 窓口へ連絡
```

<!-- ノート: 30 日では最初の条件が成り立ち、窓口の案内を返します。29 日では次の条件まで進み、返却のお願いを返します。 -->

---

# 順序を逆にすると案内が変わる

```ts
// 7 日以上を先に調べる
function earlyReminder(overdueDays: number): string {
  // 30 日もこの条件に当てはまる
  if (overdueDays >= 7) {
    return "返却のお願い";
  }
  // ここには 7 日未満の値だけが来る
  if (overdueDays >= 30) {
    return "窓口へ連絡";
  }
  // 7 日未満の案内を返す
  return "連絡なし";
}
// 30 日の案内を確かめる
console.log(earlyReminder(30));
// => 返却のお願い
```

参考資料は[サバイバルTypeScript: if-else文](https://typescriptbook.jp/reference/statements/if-else)です。説明とコード例は教材用に作成しています。

<!-- ノート: 30 日は最初の return で関数を終えます。30 日以上を調べる行には届かず、窓口への連絡を案内できません。 -->

---

<!-- _class: summary -->
# まとめ

延滞日数の条件が重なるときは、30 日以上のように範囲が狭い条件を先に調べます。

<!-- ノート: 延滞日数の条件が重なるときは、30 日以上のように範囲が狭い条件を先に調べます。 -->
