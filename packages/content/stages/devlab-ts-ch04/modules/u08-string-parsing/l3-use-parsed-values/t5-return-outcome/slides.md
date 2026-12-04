---
sourceRefs: [SRC-typescriptbook-statements-exception, SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-builtin-api-error, SRC-mdn-js-number-20261119, SRC-mdn-js-regexp-reference-20261204, SRC-mdn-js-regexp-input-boundary-20261204, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-mdn-js-rangeerror-20261204, SRC-mdn-js-instanceof-20261204, SRC-mdn-js-error-message-20261204, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-rangeerror-constructor-20261204]
id: 8-3-5
title: 解析と処理の失敗を同じ形で返す
takeaway: "読み取りと処理を一つの try に入れ、どちらの例外も catch で同じ形の結果にします。"
introduces: []
requires: ["try・catch", "instanceof・Error.message", "RangeError", "アンカー"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-3-5 解析と処理の失敗を同じ形で返す

<!-- ノート: 町の図書室の貸出延長を、入力欄から申し込めるようにします。 -->

---

# 延長できなかったときの案内を返す

貸出延長では日数を半角数字 1 桁で入力します。
入力が日数として読めない場合と、延長の上限を超える場合に、画面で理由を案内します。

<!-- ノート: 入力を日数にする段階と、延長を受け付ける段階で、違う理由の例外が出ます。 -->

---

# 覚えること

読み取りと処理を一つの try に入れ、どちらの例外も catch で同じ形の結果にします。

`done` で成功と失敗を区別し、失敗なら `{ done: false, notice }` を返します。

<!-- ノート: どちらの段階で例外が出ても、呼び出した側は同じプロパティから案内を取り出せます。 -->

---

# 読み取りから受付までを同じ try に入れる

```ts
type Renewal = { done: true; notice: string } | { done: false; notice: string };
function renew(text: string): Renewal {
  try {
    if (!/^[1-9]$/.test(text)) { throw new Error("日数を確認"); }
    const days = Number(text);
    if (days > 3) { throw new RangeError("上限です"); }
    return { done: true, notice: `延長${days}日` };
  } catch (error) {
    const notice = error instanceof Error ? error.message : "受付失敗";
    return { done: false, notice };
  }
}
console.log(renew("2").notice); // => 延長2日
console.log(renew("x").notice); // => 日数を確認
```

<!-- ノート: 数字にできない申込みは読み取りで断ります。数字にできても 3 日を超えれば受付で断ります。catch では Error かを調べてから、その message を案内に使います。 -->

---

# どの段階で止まったかを結果から知る

| 呼び出し | `done` | `notice` |
| --- | --- | --- |
| `renew("2")` | `true` | 延長2日 |
| `renew("x")` | `false` | 日数を確認 |
| `renew("5")` | `false` | 上限です |

この例では判定を一つの関数の中に書いています。読み取りと受付を別の関数にした場合も、呼び出しを同じ `try` の中に置けます。

参考資料は[サバイバルTypeScript の 例外処理 (exception)](https://typescriptbook.jp/reference/statements/exception)、[サバイバルTypeScript の 判別可能なユニオン型 (discriminated-union)](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)です。説明とコード例は教材用に作成しています。

<!-- ノート: 二つの失敗で done は同じ false です。案内にはそれぞれの段階で用意した理由が残ります。 -->

---

<!-- _class: summary -->
# まとめ

読み取りと処理を一つの try に入れ、どちらの例外も catch で同じ形の結果にします。

<!-- ノート: 読み取りと処理を一つの try に入れ、どちらの例外も catch で同じ形の結果にします。 -->
