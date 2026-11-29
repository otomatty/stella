---
sourceRefs: [SRC-typescriptbook-functions-arrow-functions]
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
// 冊数に応じた案内文の配列を返す関数
function stockLines(stock: { [title: string]: number }): string[] {
  // 組を一つずつ案内文に変えた配列を返す
  return Object.entries(stock).map(([title, count]) => {
    // 在庫が 0 冊かを調べる
    if (count === 0) {
      // 0 冊なら在庫なしの文を返す
      return `${title}: 在庫なし`;
    }
    // それ以外なら冊数の文を返す
    return `${title}: ${count}冊`;
  });
}
// 先ほどの在庫の案内文を表示する
console.log(stockLines(stock));
// => ["海の図鑑: 2冊", "星の地図: 在庫なし", "森の手紙: 5冊"]
```

<!-- ノート: 星の地図では if の中の return が実行されます。海の図鑑と森の手紙では if の外の return が実行されます。ここで返すのは、それぞれの組に対応する一つの文字列です。 -->

---

# if の外の return を忘れると

次は `stockLines` から、冊数を返す行を除いた失敗例です。

```ts
// 案内文の配列を返すつもりの関数
function stockLines(stock: { [title: string]: number }): string[] {
  // 0 冊以外では undefined になる配列を返そうとする
  return Object.entries(stock).map(([title, count]) => {
    // 在庫が 0 冊かを調べる
    if (count === 0) {
      // 0 冊の場合だけ文字列を返す
      return `${title}: 在庫なし`;
    }
    // ここに必要な return を書き忘れている
  });
  // エラー: Type '(string | undefined)[]' is not assignable to type 'string[]'.
  // Type 'string | undefined' is not assignable to type 'string'.
  // Type 'undefined' is not assignable to type 'string'.
}
```

参考資料は[サバイバルTypeScript: アロー関数](https://typescriptbook.jp/reference/functions/arrow-functions)です。説明とコード例は教材用に作成しています。

<!-- ノート: 2 冊と 5 冊では return に進まず、アロー関数の終わりまで来て undefined を返します。要素が文字列だけの配列にはならないので、戻り値の型でエラーになります。if の外にも return を書きます。 -->

---

<!-- _class: summary -->
# まとめ

アロー関数の本体を波かっこで書くと、if と return で返す値を分けられます。

<!-- ノート: アロー関数の本体を波かっこで書くと、if と return で返す値を分けられます。 -->
