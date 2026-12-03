---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-mdn-js-destructuring-20261203]
id: 7-1-3
title: 先頭と残りに分ける
takeaway: "分割代入の最後に ...変数 と書くと、残りの要素を配列で受け取れます。"
introduces: []
requires: ["分割代入", "要素", "読み取り専用の配列"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-3 先頭と残りに分ける

<!-- ノート: 町の図書室で、返却された本から、次に棚へ戻す一冊と残りの冊数を案内します。 -->

---

# 次の一冊と待っている本を分けたい

```ts
// 返却された順に、本の題名を並べる
const titles: readonly string[] = ["海の図鑑", "星の地図", "森の手紙"];
```

次に戻すのは、先頭の「海の図鑑」です。
その一冊と、残りの本を分けて受け取るにはどう書くでしょうか。

<!-- ノート: 返却された本の題名が、配列に並んでいます。先頭の題名を案内し、それ以外の本が何冊あるかも伝えたい場面です。 -->

---

# 覚えること

分割代入の最後に ...変数 と書くと、残りの要素を配列で受け取れます。

`const [first, ...rest] = titles;` と書きます。
`...rest` は、分割代入の最後に 1 つだけ書けます。

<!-- ノート: first に先頭の要素が入り、rest に残りの要素が配列で入ります。配列を作るときのスプレッドは、要素を広げて並べます。ここでは取り出す側に書き、残りをまとめて受け取っています。 -->

---

# 空の配列かどうかも確かめる

```ts
// 返却された本から、次の一冊と残りの冊数を案内する関数
function nextAndWaiting(titles: readonly string[]): string {
  // 先頭の題名と、残りの題名の配列に分ける
  const [first, ...rest] = titles;
  // 先頭の題名がない場合を確かめる
  if (first === undefined) {
    // 返却された本がないことを伝える
    return "返却された本はありません";
  }
  // 題名がある場合は、次の一冊と残りの冊数を伝える
  return `次は${first}、残りは${rest.length}冊です`;
}
```

この課題の設定では、`first` は `string | undefined`、`rest` は `string[]` です。

<!-- ノート: 配列は空かもしれないので、first には undefined の可能性があります。先にその場合の案内を返すと、最後の行では first を文字列として使えます。rest は、残りがなくても配列です。 -->

---

# 返却された本がある場合とない場合

```ts
// 3 冊が返却されたときの案内を表示する
console.log(nextAndWaiting(["海の図鑑", "星の地図", "森の手紙"]));
// => "次は海の図鑑、残りは2冊です"
// 返却された本がないときの案内を表示する
console.log(nextAndWaiting([]));
// => "返却された本はありません"
```

最初の呼び出しでは、`first` は `"海の図鑑"` です。
`rest` は `["星の地図", "森の手紙"]` なので、長さは `2` です。

参考資料は[サバイバルTypeScript: 配列の分割代入](https://typescriptbook.jp/reference/values-types-variables/array/destructuring-assignment-from-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 三冊の配列を渡すと、先頭の一冊を除いた二冊が rest に入ります。空の配列を渡すと first は undefined になり、本がない場合の案内を返します。 -->

---

<!-- _class: summary -->
# まとめ

分割代入の最後に ...変数 と書くと、残りの要素を配列で受け取れます。

<!-- ノート: 分割代入の最後に ...変数 と書くと、残りの要素を配列で受け取れます。 -->
