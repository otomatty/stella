---
sourceRefs: [SRC-typescriptbook-functions-function-is-a-value, SRC-typescriptbook-functions-function-type-declaration, SRC-mdn-js-return-20261119, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-values-types-variables-string, SRC-typescriptbook-functions-arrow-functions]
id: 8-1-1
title: 戻り値の型に関数を書く
takeaway: "関数を返すときは、外側の関数の戻り値に、返す関数の引数と戻り値の型を書きます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-1 戻り値の型に関数を書く

<!-- ノート: 町の図書室で、棚番号から棚札の表示を作る処理を用意します。 -->

---

# 表示を作る処理を先に用意する

受付端末を開く時点では、どの棚の札を印刷するかは決まっていません。
番号は印刷するときに入力します。

<!-- ノート: 端末を開くときと、番号を入力するときで、渡すものを分けて考えます。 -->

---

# 覚えること

関数を返すときは、外側の関数の戻り値に、返す関数の引数と戻り値の型を書きます。

`(): (shelfNo: number) => string` の最初の `()` は外側の引数です。
コロンのあとの `(shelfNo: number) => string` が、返す関数の型です。

<!-- ノート: 返す関数は、棚番号を数値で受け取り、文字列を返します。矢印はここでは型の一部です。 -->

---

# 棚札を作る関数を取り出す

```ts
function makeShelfStamp(): (shelfNo: number) => string {
  return (shelfNo) => `棚${shelfNo}`; // 関数を返す
}
const stamp = makeShelfStamp();
console.log(stamp(3)); // => 棚3
```

<!-- ノート: return のあとのアロー関数が戻り値です。引数の型は、外側で宣言した戻り値の型から分かります。 -->

---

# 二つの呼び出しを区別する

| 呼び出し | 戻り値 |
| --- | --- |
| `makeShelfStamp()` | 棚札を作る関数 |
| `stamp(3)` | 棚3 |

参考資料は[サバイバルTypeScript「関数は値」](https://typescriptbook.jp/reference/functions/function-is-a-value)、[サバイバルTypeScript「関数の型宣言」](https://typescriptbook.jp/reference/functions/function-type-declaration)です。説明とコード例は教材用に作成しています。

<!-- ノート: 最初の呼び出しで関数を stamp に入れます。棚番号の 3 を受け取って文字列を作るのは、stamp を呼んだ時点です。 -->

---

<!-- _class: summary -->
# まとめ

関数を返すときは、外側の関数の戻り値に、返す関数の引数と戻り値の型を書きます。

<!-- ノート: 関数を返すときは、外側の関数の戻り値に、返す関数の引数と戻り値の型を書きます。 -->
