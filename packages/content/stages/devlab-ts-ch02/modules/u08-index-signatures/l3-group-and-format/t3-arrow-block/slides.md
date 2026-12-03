---
sourceRefs: [SRC-typescriptbook-functions-arrow-functions, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-typescriptbook-tsconfig-strictnullchecks, SRC-mdn-js-if-else-20261119, SRC-mdn-js-return-20261119, SRC-typescript-compiler-diagnostics-6-0-2-20261203]
id: 8-3-3
title: アロー関数の中で場合を分ける
takeaway: "アロー関数の本体を波かっこで書くと、if と return で返す値を分けられます。"
introduces: []
requires: ["アロー関数", "map", "Object.entries"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-3-3 アロー関数の中で場合を分ける

<!-- ノート: 町の図書室で、在庫が 0 冊の本には「在庫なし」と表示します。 -->

---

# 0 冊のときは表示を変えたい

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
```

星の地図は「0冊」ではなく「在庫なし」と表示します。
返す文字列を、冊数に応じて分けたい場面です。

<!-- ノート: これまでは、すべての組で同じ形の文字列を作っていました。今度は、冊数を調べてから返す文を選びます。条件ごとの処理を文に分けて書きます。 -->

---

# 覚えること

アロー関数の本体を波かっこで書くと、if と return で返す値を分けられます。

<!-- ノート: 矢印の後ろを波かっこで囲むと、中に if などの文を書けます。その形では返す値に return が必要です。forEach に渡した関数は値を返しませんでしたが、map に渡す関数は要素ごとに値を返します。 -->

---

# どちらの場合も文字列を返す

```ts
// 冊数に応じた案内文を返す関数を変数に入れる
const describeCount = (count: number) => {
  // 0 冊なら在庫なしの文を返す
  if (count === 0) { return "在庫なし"; }
  // それ以外なら冊数の文を返す
  return `${count}冊`;
};
// 0 冊と 2 冊の場合の案内文を表示する
console.log(describeCount(0), describeCount(2));
// => "在庫なし" "2冊"
```

<!-- ノート: 0 を渡すと if の中で在庫なしを返し、2 を渡すと if の外で 2冊を返します。波かっこの中では、どちらの戻り値にも return を書きます。在庫全体を案内文にする関数は、まとめに載せています。 -->

---

# if の外の return を忘れると

次は、冊数を返す行を除いた失敗例です。

```ts
// 冊数に応じた案内文を返すつもりの関数を用意する
const describeCount = (count: number) => {
  // 0 冊の場合だけ文字列を返す
  if (count === 0) { return "在庫なし"; }
  // ここに必要な return を書き忘れている
};
// 2 冊の場合に返る値を表示する
console.log(describeCount(2));
// => undefined
```

参考資料は[サバイバルTypeScript: アロー関数](https://typescriptbook.jp/reference/functions/arrow-functions)です。説明とコード例は教材用に作成しています。

<!-- ノート: 2 を渡すと return を通らず、アロー関数の終わりまで来て undefined を返します。if の外にも return が必要です。文字列の配列を返す型と合わなくなる例は、まとめで確認できます。 -->

---

<!-- _class: summary -->
# まとめ

アロー関数の本体を波かっこで書くと、if と return で返す値を分けられます。

<!-- ノート: アロー関数の本体を波かっこで書くと、if と return で返す値を分けられます。 -->
