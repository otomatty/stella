---
sourceRefs: [SRC-typescriptbook-functions-function-parameters, SRC-typescriptbook-functions-pass-by-value, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-mdn-js-subtraction-assignment-20261204]
id: 2-1-4
title: 渡されたオブジェクトの中身を更新する
takeaway: "受け取ったオブジェクトのプロパティに代入すると、呼び出し元からも更新した値を読めます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-4 渡されたオブジェクトの中身を更新する

<!-- ノート: 町の図書室で、貸出期限を延長できる回数を記録しています。 -->

---

# 延長した分だけ残り回数を減らす

ある本は貸出期限をあと 2 回延長できます。窓口で延長を 1 回受け付けました。
受付が同じ貸出記録を次に開いたとき、残りは何回でしょうか。

<!-- ノート: 延長を受け付ける処理では、貸出記録の中にある残り回数の欄を更新します。 -->

---

# 覚えること

受け取ったオブジェクトのプロパティに代入すると、呼び出し元からも更新した値を読めます。

<!-- ノート: オブジェクトを引数に渡すと、関数の中からも同じオブジェクトを参照します。renewalsLeft は、この貸出記録にある残り回数のプロパティです。 -->

---

# 残り回数の欄を 1 減らす

```ts
function useRenewal(loan: { renewalsLeft: number }): void {
  loan.renewalsLeft -= 1; // 今回使った 1 回を引く
}
const record = { renewalsLeft: 2 };
useRenewal(record);
console.log(record.renewalsLeft); // => 1
```

<!-- ノート: loan.renewalsLeft の元の値から 1 を引き、同じ欄に書き戻します。record も同じオブジェクトを指しているので、呼び出し元で読む値は 1 です。 -->

---

# 代入する場所で結果が変わる

| 関数内の操作 | 呼び出し後の `record.renewalsLeft` |
| --- | --- |
| `loan.renewalsLeft -= 1` で欄を更新する | 1 |
| `loan = { renewalsLeft: 1 }` で引数に再代入する | 2（lint エラー） |

参考資料はサバイバルTypeScriptの[「値渡しと参照渡し」](https://typescriptbook.jp/reference/functions/pass-by-value)と[「noUncheckedIndexedAccess」](https://typescriptbook.jp/reference/tsconfig/nouncheckedindexedaccess)です。説明とコード例は教材用に作成しています。

<!-- ノート: 受講環境では loan 自体への代入は no-param-reassign で止まります。添字や任意のキーを使った更新でも、代入先は配列やオブジェクトの中の欄です。受講環境では、存在が確かでない位置から値を読むと型に undefined が含まれます。例えば、値がないときは 0 と決めている数値の欄なら、読んだ値を ?? 0 で補ってから計算します。 -->

---

<!-- _class: summary -->
# まとめ

受け取ったオブジェクトのプロパティに代入すると、呼び出し元からも更新した値を読めます。

<!-- ノート: 受け取ったオブジェクトのプロパティに代入すると、呼び出し元からも更新した値を読めます。 -->
