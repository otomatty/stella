---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object]
id: 8-2-5
title: あとで入れる変数に型を書く
takeaway: "あとで値を入れる変数は、let に型を書いて先に用意します。"
introduces: []
requires: ["Object.entries", "分割代入"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-5 あとで入れる変数に型を書く

<!-- ノート: 町の図書室で、在庫がいちばん少ない題名を探します。 -->

---

# 調べ終わるまで題名は決まらない

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
```

冊数を比べながら、少ないほうの題名を覚えておきます。
在庫が空なら、題名は一つも見つかりません。

<!-- ノート: 最初に海の図鑑を見て、次に星の地図を見ると、覚えておく題名が変わります。まだ一つも見ていないときや、在庫が空のときの値も考える必要があります。 -->

---

# 覚えること

あとで値を入れる変数は、let に型を書いて先に用意します。

<!-- ノート: let fewest の後ろに string と undefined のユニオン型を書き、初期値は書きません。最初の値は undefined です。冊数を比べる変数 least は Infinity で始めると、最初の本の冊数で必ず入れ替わります。 -->

---

# 少ない冊数を見つけたら入れ直す

```ts
// 在庫がいちばん少ない題名を返す関数
function fewestTitle(stock: { [title: string]: number }): string | undefined {
  // 題名が決まるまで undefined の変数を用意する
  let fewest: string | undefined;
  // どの冊数よりも大きい値から比較を始める
  let least = Infinity;
  // 題名と冊数を順に取り出す
  for (const [title, count] of Object.entries(stock)) {
    // これまでより少ない冊数かを調べる
    if (count < least) {
      // 少ないほうの題名を覚える
      fewest = title;
      // 比較に使う冊数も更新する
      least = count;
    }
  }
  // 見つかった題名、または undefined を返す
  return fewest;
}
// 先ほどの在庫で、いちばん少ない題名を表示する
console.log(fewestTitle(stock));
// => "星の地図"
// 空の在庫でも確かめる
console.log(fewestTitle({}));
// => undefined
```

<!-- ノート: 最初は 2 が Infinity より小さいので海の図鑑を覚えます。次の 0 は 2 より小さいので星の地図に替え、最後の 5 では替えません。空の在庫ではループが一度も回らず、undefined のまま返ります。 -->

---

# 題名を入れないまま終わる場合もある

先ほどの関数で、宣言を `let fewest: string;` に変えた場合です。
ループ内の代入はそのままでも、最後の行でエラーになります。

```ts
// 在庫がいちばん少ない題名を返す関数
function fewestTitle(stock: { [title: string]: number }): string | undefined {
  // undefined を型に含めず、初期値も書かずに用意する
  let fewest: string;
  // 比較を始める値を用意する
  let least = Infinity;
  // 題名と冊数を順に取り出す
  for (const [title, count] of Object.entries(stock)) {
    // 少ない冊数が見つかったか調べる
    if (count < least) {
      // 見つけた題名を入れる
      fewest = title;
      // 比較する冊数を更新する
      least = count;
    }
  }
  // 未代入の可能性がある変数を返そうとする
  return fewest;
  // エラー: Variable 'fewest' is used before being assigned.
}
```

参考資料は[サバイバルTypeScript: オブジェクトをループする方法](https://typescriptbook.jp/reference/values-types-variables/object/how-to-loop-an-object)です。説明とコード例は教材用に作成しています。

<!-- ノート: 空の在庫ではループが一度も回りません。string だけでは、値を入れないまま返す場合を表せません。undefined も型に含めます。いちばん大きいものを探すときは、どんな数よりも小さい -Infinity から始めます。 -->

---

<!-- _class: summary -->
# まとめ

あとで値を入れる変数は、let に型を書いて先に用意します。

<!-- ノート: あとで値を入れる変数は、let に型を書いて先に用意します。 -->
